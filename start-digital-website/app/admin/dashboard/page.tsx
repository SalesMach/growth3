"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cmsStorage, authStorage } from "@/lib/cms-storage"
import { ImageUpload } from "@/components/cms/image-upload"
import { AlertCircle, CheckCircle2, LogOut } from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("inicial")
  const [content, setContent] = useState<any>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!authStorage.isLoggedIn()) {
      router.push("/admin/login")
      return
    }

    // Initialize CMS
    cmsStorage.initializeDefaults()
    const cmsContent = cmsStorage.getContent()
    setContent(cmsContent)
    setIsLoading(false)
  }, [router])

  const handleSave = (path: string, value: any) => {
    setIsSaving(true)
    try {
      cmsStorage.updateValue(path, value)
      const updated = cmsStorage.getContent()
      setContent(updated)
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 2000)
    } finally {
      setIsSaving(false)
    }
  }

  const handleLogout = () => {
    authStorage.logout()
    router.push("/admin/login")
  }

  const EditField = ({ label, value, onChange, type = "text", rows = 3 }: any) => (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {type === "textarea" ? (
        <Textarea
          value={value}
          onChange={onChange}
          rows={rows}
          className="border-gray-300"
          onBlur={(e) => console.log("[v0] Field saved:", label)}
        />
      ) : (
        <Input
          type={type}
          value={value}
          onChange={onChange}
          className="border-gray-300"
          onBlur={(e) => console.log("[v0] Field saved:", label)}
        />
      )}
    </div>
  )

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Carregando CMS...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md border-red-300">
          <CardContent className="pt-6">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
              <div>
                <p className="font-medium text-red-900">Erro ao carregar CMS</p>
                <p className="text-sm text-red-700 mt-1">Tente fazer logout e entrar novamente.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">G360</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Growth 360 CMS</h1>
              <p className="text-sm text-gray-600">Gerenciamento de Conteúdo</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {saveSuccess && (
              <div className="flex items-center space-x-2 text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                <CheckCircle2 className="h-4 w-4" />
                <span className="text-sm font-medium">Salvo com sucesso</span>
              </div>
            )}
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-5 lg:grid-cols-13 gap-1 mb-6 bg-white p-2 rounded-lg border border-gray-200">
            <TabsTrigger value="inicial" className="text-xs sm:text-sm">
              Inicial
            </TabsTrigger>
            <TabsTrigger value="cards-svc" className="text-xs sm:text-sm">
              Cards Svc
            </TabsTrigger>
            <TabsTrigger value="licencas" className="text-xs sm:text-sm">
              Licenças
            </TabsTrigger>
            <TabsTrigger value="consultoria" className="text-xs sm:text-sm">
              Consultoria
            </TabsTrigger>
            <TabsTrigger value="consultores" className="text-xs sm:text-sm">
              Consultores
            </TabsTrigger>
            <TabsTrigger value="automacao" className="text-xs sm:text-sm">
              Automação
            </TabsTrigger>
            <TabsTrigger value="integracoes" className="text-xs sm:text-sm">
              Integrações
            </TabsTrigger>
            <TabsTrigger value="bitrix-features" className="text-xs sm:text-sm">
              Features Bitrix
            </TabsTrigger>
            <TabsTrigger value="planos-bitrix" className="text-xs sm:text-sm">
              Planos
            </TabsTrigger>
            <TabsTrigger value="cases" className="text-xs sm:text-sm">
              Cases
            </TabsTrigger>
            <TabsTrigger value="blog" className="text-xs sm:text-sm">
              Blog
            </TabsTrigger>
            <TabsTrigger value="sobre" className="text-xs sm:text-sm">
              Sobre
            </TabsTrigger>
            <TabsTrigger value="footer" className="text-xs sm:text-sm">
              Rodapé
            </TabsTrigger>
          </TabsList>

          {/* ABA INICIAL */}
          <TabsContent value="inicial" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Homepage - Hero Section</CardTitle>
                <CardDescription>Seção principal do site</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Badge"
                  value={content?.homepage?.hero?.badge || ""}
                  onChange={(e: any) => handleSave("homepage.hero.badge", e.target.value)}
                />
                <EditField
                  label="Título Principal"
                  value={content?.homepage?.hero?.title || ""}
                  onChange={(e: any) => handleSave("homepage.hero.title", e.target.value)}
                />
                <EditField
                  label="Descrição"
                  value={content?.homepage?.hero?.description || ""}
                  onChange={(e: any) => handleSave("homepage.hero.description", e.target.value)}
                  type="textarea"
                />
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Imagem Hero</label>
                  <ImageUpload
                    currentImage={content?.homepage?.hero?.image}
                    onImageChange={(image: string) => handleSave("homepage.hero.image", image)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Serviços - Seção</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Título da Seção"
                  value={content?.homepage?.services?.title || ""}
                  onChange={(e: any) => handleSave("homepage.services.title", e.target.value)}
                />
                <EditField
                  label="Descrição"
                  value={content?.homepage?.services?.description || ""}
                  onChange={(e: any) => handleSave("homepage.services.description", e.target.value)}
                  type="textarea"
                />
                <EditField
                  label="Texto do CTA"
                  value={content?.homepage?.services?.cta || ""}
                  onChange={(e: any) => handleSave("homepage.services.cta", e.target.value)}
                />
                <EditField
                  label="Link do CTA"
                  value={content?.homepage?.services?.ctaLink || ""}
                  onChange={(e: any) => handleSave("homepage.services.ctaLink", e.target.value)}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Bitrix24 - Seção</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Badge"
                  value={content?.homepage?.bitrix24?.badge || ""}
                  onChange={(e: any) => handleSave("homepage.bitrix24.badge", e.target.value)}
                />
                <EditField
                  label="Título"
                  value={content?.homepage?.bitrix24?.title || ""}
                  onChange={(e: any) => handleSave("homepage.bitrix24.title", e.target.value)}
                />
                <EditField
                  label="Descrição"
                  value={content?.homepage?.bitrix24?.description || ""}
                  onChange={(e: any) => handleSave("homepage.bitrix24.description", e.target.value)}
                  type="textarea"
                />
                <EditField
                  label="CTA Bitrix"
                  value={content?.homepage?.bitrix24?.cta || ""}
                  onChange={(e: any) => handleSave("homepage.bitrix24.cta", e.target.value)}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>CTA Final</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Título"
                  value={content?.homepage?.cta?.title || ""}
                  onChange={(e: any) => handleSave("homepage.cta.title", e.target.value)}
                />
                <EditField
                  label="Descrição"
                  value={content?.homepage?.cta?.description || ""}
                  onChange={(e: any) => handleSave("homepage.cta.description", e.target.value)}
                  type="textarea"
                />
                <EditField
                  label="Botão 1"
                  value={content?.homepage?.cta?.button1 || ""}
                  onChange={(e: any) => handleSave("homepage.cta.button1", e.target.value)}
                />
                <EditField
                  label="Link Botão 1"
                  value={content?.homepage?.cta?.button1Link || ""}
                  onChange={(e: any) => handleSave("homepage.cta.button1Link", e.target.value)}
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ABA CARDS DE SERVIÇOS */}
          <TabsContent value="cards-svc" className="space-y-6">
            {content?.homepage?.services?.items?.map((service: any, idx: number) => (
              <Card key={service.id}>
                <CardHeader>
                  <CardTitle>Serviço {idx + 1}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <EditField
                    label="Ícone"
                    value={service.icon || ""}
                    onChange={(e: any) => handleSave(`homepage.services.items.${idx}.icon`, e.target.value)}
                  />
                  <EditField
                    label="Título"
                    value={service.title || ""}
                    onChange={(e: any) => handleSave(`homepage.services.items.${idx}.title`, e.target.value)}
                  />
                  <EditField
                    label="Descrição"
                    value={service.description || ""}
                    onChange={(e: any) => handleSave(`homepage.services.items.${idx}.description`, e.target.value)}
                  />
                  {service.features?.map((feature: string, fIdx: number) => (
                    <EditField
                      key={fIdx}
                      label={`Feature ${fIdx + 1}`}
                      value={feature}
                      onChange={(e: any) =>
                        handleSave(`homepage.services.items.${idx}.features.${fIdx}`, e.target.value)
                      }
                    />
                  ))}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* ABA LICENÇAS */}
          <TabsContent value="licencas" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Página Licenças & Implementação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Badge"
                  value={content?.servicos?.["licencas-implementacao"]?.hero?.badge || ""}
                  onChange={(e: any) => handleSave("servicos.licencas-implementacao.hero.badge", e.target.value)}
                />
                <EditField
                  label="Título"
                  value={content?.servicos?.["licencas-implementacao"]?.hero?.title || ""}
                  onChange={(e: any) => handleSave("servicos.licencas-implementacao.hero.title", e.target.value)}
                />
                <EditField
                  label="Descrição"
                  value={content?.servicos?.["licencas-implementacao"]?.hero?.description || ""}
                  onChange={(e: any) => handleSave("servicos.licencas-implementacao.hero.description", e.target.value)}
                  type="textarea"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Planos Bitrix24</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {content?.servicos?.["licencas-implementacao"]?.planos?.map((plan: any, idx: number) => (
                  <div key={idx} className="border-t pt-4">
                    <h4 className="font-semibold mb-2">Plano {idx + 1}</h4>
                    <EditField
                      label="Nome"
                      value={plan.name || ""}
                      onChange={(e: any) =>
                        handleSave(`servicos.licencas-implementacao.planos.${idx}.name`, e.target.value)
                      }
                    />
                    <EditField
                      label="Preço"
                      value={plan.price || ""}
                      onChange={(e: any) =>
                        handleSave(`servicos.licencas-implementacao.planos.${idx}.price`, e.target.value)
                      }
                    />
                    <EditField
                      label="Período"
                      value={plan.period || ""}
                      onChange={(e: any) =>
                        handleSave(`servicos.licencas-implementacao.planos.${idx}.period`, e.target.value)
                      }
                    />
                    {plan.features?.map((feature: string, fIdx: number) => (
                      <EditField
                        key={fIdx}
                        label={`Feature ${fIdx + 1}`}
                        value={feature}
                        onChange={(e: any) =>
                          handleSave(`servicos.licencas-implementacao.planos.${idx}.features.${fIdx}`, e.target.value)
                        }
                      />
                    ))}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ABA CONSULTORIA */}
          <TabsContent value="consultoria" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Página Consultoria Dedicada</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Badge"
                  value={content?.servicos?.consultoria?.hero?.badge || ""}
                  onChange={(e: any) => handleSave("servicos.consultoria.hero.badge", e.target.value)}
                />
                <EditField
                  label="Título"
                  value={content?.servicos?.consultoria?.hero?.title || ""}
                  onChange={(e: any) => handleSave("servicos.consultoria.hero.title", e.target.value)}
                />
                <EditField
                  label="Descrição"
                  value={content?.servicos?.consultoria?.hero?.description || ""}
                  onChange={(e: any) => handleSave("servicos.consultoria.hero.description", e.target.value)}
                  type="textarea"
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ABA CONSULTORES */}
          <TabsContent value="consultores" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Time de Consultores</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {content?.consultores?.map((consultant: any, idx: number) => (
                  <div key={idx} className="border-t pt-4">
                    <h4 className="font-semibold mb-2">Consultor {idx + 1}</h4>
                    <EditField
                      label="Nome"
                      value={consultant.name || ""}
                      onChange={(e: any) => handleSave(`consultores.${idx}.name`, e.target.value)}
                    />
                    <EditField
                      label="Cargo"
                      value={consultant.role || ""}
                      onChange={(e: any) => handleSave(`consultores.${idx}.role`, e.target.value)}
                    />
                    <EditField
                      label="Especialidade"
                      value={consultant.specialty || ""}
                      onChange={(e: any) => handleSave(`consultores.${idx}.specialty`, e.target.value)}
                    />
                    <EditField
                      label="Badge"
                      value={consultant.badge || ""}
                      onChange={(e: any) => handleSave(`consultores.${idx}.badge`, e.target.value)}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ABA AUTOMAÇÃO */}
          <TabsContent value="automacao" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Página Automação & Chatbots IA</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Badge"
                  value={content?.servicos?.automacao?.hero?.badge || ""}
                  onChange={(e: any) => handleSave("servicos.automacao.hero.badge", e.target.value)}
                />
                <EditField
                  label="Título"
                  value={content?.servicos?.automacao?.hero?.title || ""}
                  onChange={(e: any) => handleSave("servicos.automacao.hero.title", e.target.value)}
                />
                <EditField
                  label="ROI Base (%)"
                  value={content?.servicos?.automacao?.roiCalculator?.baseROI || ""}
                  onChange={(e: any) => handleSave("servicos.automacao.roiCalculator.baseROI", e.target.value)}
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ABA INTEGRAÇÕES */}
          <TabsContent value="integracoes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Página Integrações</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Badge"
                  value={content?.servicos?.integracoes?.hero?.badge || ""}
                  onChange={(e: any) => handleSave("servicos.integracoes.hero.badge", e.target.value)}
                />
                <EditField
                  label="Título"
                  value={content?.servicos?.integracoes?.hero?.title || ""}
                  onChange={(e: any) => handleSave("servicos.integracoes.hero.title", e.target.value)}
                />
                <EditField
                  label="Descrição"
                  value={content?.servicos?.integracoes?.hero?.description || ""}
                  onChange={(e: any) => handleSave("servicos.integracoes.hero.description", e.target.value)}
                  type="textarea"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Categorias de Integração</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {content?.integracoes?.categories?.map((category: any, idx: number) => (
                  <div key={idx} className="border-t pt-4">
                    <h4 className="font-semibold mb-2">Categoria {idx + 1}</h4>
                    <EditField
                      label="Nome"
                      value={category.name || ""}
                      onChange={(e: any) => handleSave(`integracoes.categories.${idx}.name`, e.target.value)}
                    />
                    <EditField
                      label="Descrição"
                      value={category.description || ""}
                      onChange={(e: any) => handleSave(`integracoes.categories.${idx}.description`, e.target.value)}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ABA FEATURES BITRIX */}
          <TabsContent value="bitrix-features" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Features Principais do Bitrix24</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {content?.bitrix24?.features?.map((feature: any, idx: number) => (
                  <div key={idx} className="border-t pt-4">
                    <h4 className="font-semibold mb-2">Feature {idx + 1}</h4>
                    <EditField
                      label="Ícone"
                      value={feature.icon || ""}
                      onChange={(e: any) => handleSave(`bitrix24.features.${idx}.icon`, e.target.value)}
                    />
                    <EditField
                      label="Título"
                      value={feature.title || ""}
                      onChange={(e: any) => handleSave(`bitrix24.features.${idx}.title`, e.target.value)}
                    />
                    <EditField
                      label="Descrição"
                      value={feature.description || ""}
                      onChange={(e: any) => handleSave(`bitrix24.features.${idx}.description`, e.target.value)}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ABA PLANOS BITRIX */}
          <TabsContent value="planos-bitrix" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Planos Bitrix24</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {content?.bitrix24?.planos?.map((plan: any, idx: number) => (
                  <div key={idx} className="border-t pt-4">
                    <h4 className="font-semibold mb-2">Plano {idx + 1}</h4>
                    <EditField
                      label="Nome"
                      value={plan.name || ""}
                      onChange={(e: any) => handleSave(`bitrix24.planos.${idx}.name`, e.target.value)}
                    />
                    <EditField
                      label="Preço"
                      value={plan.price || ""}
                      onChange={(e: any) => handleSave(`bitrix24.planos.${idx}.price`, e.target.value)}
                    />
                    <EditField
                      label="Período"
                      value={plan.period || ""}
                      onChange={(e: any) => handleSave(`bitrix24.planos.${idx}.period`, e.target.value)}
                    />
                    {plan.features?.map((feature: string, fIdx: number) => (
                      <EditField
                        key={fIdx}
                        label={`Feature ${fIdx + 1}`}
                        value={feature}
                        onChange={(e: any) => handleSave(`bitrix24.planos.${idx}.features.${fIdx}`, e.target.value)}
                      />
                    ))}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* ABA CASES */}
          <TabsContent value="cases" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Case em Destaque</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Empresa"
                  value={content?.cases?.featured?.company || ""}
                  onChange={(e: any) => handleSave("cases.featured.company", e.target.value)}
                />
                <EditField
                  label="Desafio"
                  value={content?.cases?.featured?.challenge || ""}
                  onChange={(e: any) => handleSave("cases.featured.challenge", e.target.value)}
                  type="textarea"
                />
                <EditField
                  label="Solução"
                  value={content?.cases?.featured?.solution || ""}
                  onChange={(e: any) => handleSave("cases.featured.solution", e.target.value)}
                  type="textarea"
                />
                <EditField
                  label="Métrica 1"
                  value={content?.cases?.featured?.metrics?.[0] || ""}
                  onChange={(e: any) => handleSave("cases.featured.metrics.0", e.target.value)}
                />
                <EditField
                  label="Métrica 2"
                  value={content?.cases?.featured?.metrics?.[1] || ""}
                  onChange={(e: any) => handleSave("cases.featured.metrics.1", e.target.value)}
                />
              </CardContent>
            </Card>

            {content?.cases?.items?.map((caseItem: any, idx: number) => (
              <Card key={idx}>
                <CardHeader>
                  <CardTitle>Case {idx + 1}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <EditField
                    label="Empresa"
                    value={caseItem.company || ""}
                    onChange={(e: any) => handleSave(`cases.items.${idx}.company`, e.target.value)}
                  />
                  <EditField
                    label="Segmento"
                    value={caseItem.segment || ""}
                    onChange={(e: any) => handleSave(`cases.items.${idx}.segment`, e.target.value)}
                  />
                  <EditField
                    label="Funcionários"
                    value={caseItem.employees || ""}
                    onChange={(e: any) => handleSave(`cases.items.${idx}.employees`, e.target.value)}
                  />
                  <EditField
                    label="Desafio"
                    value={caseItem.challenge || ""}
                    onChange={(e: any) => handleSave(`cases.items.${idx}.challenge`, e.target.value)}
                    type="textarea"
                  />
                  <EditField
                    label="Solução"
                    value={caseItem.solution || ""}
                    onChange={(e: any) => handleSave(`cases.items.${idx}.solution`, e.target.value)}
                    type="textarea"
                  />
                  {caseItem.metrics?.map((metric: string, mIdx: number) => (
                    <EditField
                      key={mIdx}
                      label={`Métrica ${mIdx + 1}`}
                      value={metric}
                      onChange={(e: any) => handleSave(`cases.items.${idx}.metrics.${mIdx}`, e.target.value)}
                    />
                  ))}
                  <EditField
                    label="Quote/Depoimento"
                    value={caseItem.testimonial || ""}
                    onChange={(e: any) => handleSave(`cases.items.${idx}.testimonial`, e.target.value)}
                    type="textarea"
                  />
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* ABA BLOG */}
          <TabsContent value="blog" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Post em Destaque</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Título"
                  value={content?.blog?.featured?.title || ""}
                  onChange={(e: any) => handleSave("blog.featured.title", e.target.value)}
                />
                <EditField
                  label="Autor"
                  value={content?.blog?.featured?.author || ""}
                  onChange={(e: any) => handleSave("blog.featured.author", e.target.value)}
                />
                <EditField
                  label="Descrição"
                  value={content?.blog?.featured?.description || ""}
                  onChange={(e: any) => handleSave("blog.featured.description", e.target.value)}
                  type="textarea"
                />
                <EditField
                  label="Conteúdo"
                  value={content?.blog?.featured?.content || ""}
                  onChange={(e: any) => handleSave("blog.featured.content", e.target.value)}
                  type="textarea"
                  rows={5}
                />
                <EditField
                  label="Categoria"
                  value={content?.blog?.featured?.category || ""}
                  onChange={(e: any) => handleSave("blog.featured.category", e.target.value)}
                />
                <EditField
                  label="SEO - Meta Title"
                  value={content?.blog?.featured?.seo?.metaTitle || ""}
                  onChange={(e: any) => handleSave("blog.featured.seo.metaTitle", e.target.value)}
                />
                <EditField
                  label="SEO - Meta Description"
                  value={content?.blog?.featured?.seo?.metaDescription || ""}
                  onChange={(e: any) => handleSave("blog.featured.seo.metaDescription", e.target.value)}
                  type="textarea"
                  rows={2}
                />
              </CardContent>
            </Card>

            {content?.blog?.posts?.map((post: any, idx: number) => (
              <Card key={idx}>
                <CardHeader>
                  <CardTitle>Post {idx + 1}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <EditField
                    label="Título"
                    value={post.title || ""}
                    onChange={(e: any) => handleSave(`blog.posts.${idx}.title`, e.target.value)}
                  />
                  <EditField
                    label="Autor"
                    value={post.author || ""}
                    onChange={(e: any) => handleSave(`blog.posts.${idx}.author`, e.target.value)}
                  />
                  <EditField
                    label="Descrição"
                    value={post.description || ""}
                    onChange={(e: any) => handleSave(`blog.posts.${idx}.description`, e.target.value)}
                    type="textarea"
                  />
                  <EditField
                    label="Conteúdo"
                    value={post.content || ""}
                    onChange={(e: any) => handleSave(`blog.posts.${idx}.content`, e.target.value)}
                    type="textarea"
                    rows={5}
                  />
                  <EditField
                    label="Categoria"
                    value={post.category || ""}
                    onChange={(e: any) => handleSave(`blog.posts.${idx}.category`, e.target.value)}
                  />
                  <EditField
                    label="SEO - Meta Title"
                    value={post.seo?.metaTitle || ""}
                    onChange={(e: any) => handleSave(`blog.posts.${idx}.seo.metaTitle`, e.target.value)}
                  />
                  <EditField
                    label="SEO - Meta Description"
                    value={post.seo?.metaDescription || ""}
                    onChange={(e: any) => handleSave(`blog.posts.${idx}.seo.metaDescription`, e.target.value)}
                    type="textarea"
                    rows={2}
                  />
                  <EditField
                    label="Slug"
                    value={post.slug || ""}
                    onChange={(e: any) => handleSave(`blog.posts.${idx}.slug`, e.target.value)}
                  />
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* ABA SOBRE */}
          <TabsContent value="sobre" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Página Sobre</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Título da História"
                  value={content?.sobre?.story?.title || ""}
                  onChange={(e: any) => handleSave("sobre.story.title", e.target.value)}
                />
                <EditField
                  label="Descrição"
                  value={content?.sobre?.story?.description || ""}
                  onChange={(e: any) => handleSave("sobre.story.description", e.target.value)}
                  type="textarea"
                  rows={4}
                />
                <EditField
                  label="Missão"
                  value={content?.sobre?.values?.mission || ""}
                  onChange={(e: any) => handleSave("sobre.values.mission", e.target.value)}
                  type="textarea"
                />
                <EditField
                  label="Visão"
                  value={content?.sobre?.values?.vision || ""}
                  onChange={(e: any) => handleSave("sobre.values.vision", e.target.value)}
                  type="textarea"
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* ABA RODAPÉ */}
          <TabsContent value="footer" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Informações do Rodapé</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <EditField
                  label="Descrição da Empresa"
                  value={content?.footer?.companyDescription || ""}
                  onChange={(e: any) => handleSave("footer.companyDescription", e.target.value)}
                  type="textarea"
                />
                <EditField
                  label="Telefone"
                  value={content?.footer?.phone || ""}
                  onChange={(e: any) => handleSave("footer.phone", e.target.value)}
                />
                <EditField
                  label="Email"
                  value={content?.footer?.email || ""}
                  onChange={(e: any) => handleSave("footer.email", e.target.value)}
                />
                <EditField
                  label="Endereço"
                  value={content?.footer?.address || ""}
                  onChange={(e: any) => handleSave("footer.address", e.target.value)}
                />
                <EditField
                  label="Copyright"
                  value={content?.footer?.copyright || ""}
                  onChange={(e: any) => handleSave("footer.copyright", e.target.value)}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
