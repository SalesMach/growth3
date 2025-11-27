"use client"

import { useState, useEffect } from "react"
import { cmsStorage } from "@/lib/cms-storage"

export function useCMS() {
  const [content, setContent] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initialize defaults
    cmsStorage.initializeDefaults()

    // Get content
    const cmsContent = cmsStorage.getContent()
    setContent(cmsContent)
    setIsLoading(false)
  }, [])

  return {
    content,
    isLoading,
    getValue: (path: string) => cmsStorage.getValue(path),
    getSection: (section: string) => cmsStorage.getSection(section),
  }
}
