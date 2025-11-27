"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cmsStorage } from "@/lib/cms-storage"
import { Upload, X, ImageIcon } from "lucide-react"
import Image from "next/image"

interface ImageUploadProps {
  path: string
  label: string
  onSave?: () => void
}

export function ImageUpload({ path, label, onSave }: ImageUploadProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [imageAlt, setImageAlt] = useState("")

  const currentImage = cmsStorage.getValue(path)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    try {
      // Read file as base64
      const reader = new FileReader()
      reader.onload = (event) => {
        const base64String = event.target?.result as string
        setPreview(base64String)
      }
      reader.readAsDataURL(file)

      // Wait for preview to load before updating CMS
      setTimeout(() => {
        const reader2 = new FileReader()
        reader2.onload = (event) => {
          const base64String = event.target?.result as string
          cmsStorage.updateValue(path, base64String)
          onSave?.()
        }
        reader2.readAsDataURL(file)
      }, 100)
    } finally {
      setIsLoading(false)
    }
  }

  const handleRemoveImage = () => {
    cmsStorage.updateValue(path, "")
    setPreview(null)
    setImageAlt("")
    onSave?.()
  }

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-700">{label}</label>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
        {currentImage || preview ? (
          <div className="space-y-3">
            <div className="relative w-full h-32 bg-gray-100 rounded-lg overflow-hidden">
              <Image src={preview || currentImage} alt={imageAlt} fill className="object-cover" />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 bg-transparent"
                onClick={() => document.getElementById(`upload-${path}`)?.click()}
                disabled={isLoading}
              >
                <Upload className="w-4 h-4 mr-2" />
                Alterar Imagem
              </Button>
              <Button variant="destructive" size="sm" onClick={handleRemoveImage}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            <Input
              type="text"
              placeholder="Digite o texto alternativo da imagem"
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
              className="mt-2"
            />
          </div>
        ) : (
          <div className="space-y-2">
            <ImageIcon className="w-12 h-12 text-gray-400 mx-auto" />
            <p className="text-gray-600">Clique para fazer upload ou arraste uma imagem</p>
            <p className="text-xs text-gray-500">PNG, JPG, GIF até 5MB</p>
          </div>
        )}
      </div>

      <input
        id={`upload-${path}`}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        disabled={isLoading}
        className="hidden"
      />
    </div>
  )
}
