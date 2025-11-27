"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Shield,
  Zap,
  Users,
  BarChart3,
  MessageSquare,
  Cog,
  Award,
  CheckCircle,
  Star,
  Play,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import { cmsStorage } from "@/lib/cms-storage"

export default function Home() {
  const [content, setContent] = useState<any>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      cmsStorage.initializeDefaults()
      const cmsContent = cmsStorage.getContent()
      setContent(cmsContent)
    }
  }, [])

  if (!content) return null

  const homeData = content?.homepage || {}
  const heroData = homeData.hero || {}
  const servicesData = homeData.services || {}
  const bitrix24Data = homeData.bitrix24 || {}
  const testimonialsData = homeData.testimonials || {}
  const ctaData = homeData.cta || {}

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G360</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Growth 360</span>
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-300">
                Gold Partner
              </Badge>
            </div>
            <nav className="hidden lg:flex items-center space-x-8">
              <div className="relative group">
                <button className="text-gray-600 hover:text-blue-600 transition-colors flex items-center">
                  Serviços
                  <ChevronDown className="w-4 h-4 ml-1" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-6">
                    <div className="grid grid-cols-1 gap-4">
                      <Link
                        href="/servicos/licencas-implementacao"
                        className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Cog className="w-5 h-5 text-blue-600 mt-1" />
                        <div>
                          <div className="font-semibold text-gray-900">Licenças & Implementação</div>
                          <div className="text-sm text-gray-600">Planos ideais e implementação completa</div>
                        </div>
                      </Link>
                      <Link
                        href="/servicos/consultoria"
                        className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Users className="w-5 h-5 text-purple-600 mt-1" />
                        <div>
                          <div className="font-semibold text-gray-900">Consultoria Dedicada</div>
                          <div className="text-sm text-gray-600">Acompanhamento consultivo contínuo</div>
                        </div>
                      </Link>
                      <Link
                        href="/servicos/automacao"
                        className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Zap className="w-5 h-5 text-green-600 mt-1" />
                        <div>
                          <div className="font-semibold text-gray-900">Automação & Chatbots</div>
                          <div className="text-sm text-gray-600">IA avançada e automações</div>
                        </div>
                      </Link>
                      <Link
                        href="/servicos/integracoes"
                        className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <MessageSquare className="w-5 h-5 text-orange-600 mt-1" />
                        <div>
                          <div className="font-semibold text-gray-900">Integrações</div>
                          <div className="text-sm text-gray-600">WhatsApp, ERP, e-commerce</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <Link href="/bitrix24" className="text-gray-600 hover:text-blue-600 transition-colors">
                Bitrix24
              </Link>
              <Link href="/academia" className="text-gray-600 hover:text-blue-600 transition-colors">
                Academia
              </Link>
              <Link href="/casos-sucesso" className="text-gray-600 hover:text-blue-600 transition-colors">
                Casos
              </Link>
              <Link href="/blog" className="text-gray-600 hover:text-blue-600 transition-colors">
                Blog
              </Link>
              <Link href="/sobre" className="text-gray-600 hover:text-blue-600 transition-colors">
                Sobre
              </Link>
              <Link href="/contato" className="text-gray-600 hover:text-blue-600 transition-colors">
                Contato
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                Área do Cliente
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600">
                Fale com Especialista
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                {heroData.badge || "Parceiro Gold Bitrix24"}
              </Badge>
              <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                {heroData.title || "Sua Gestão no Controle Total"}
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                {heroData.description || "Transforme sua empresa com Bitrix24"}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 text-lg px-8">
                {heroData.cta1 || "Agende uma Demonstração"}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                {heroData.cta2 || "Teste Grátis"}
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8">
              {heroData.stats?.map((stat: any, idx: number) => (
                <div key={idx} className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{servicesData.title || "Soluções Completas"}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {servicesData.description || "Soluções para sua empresa"}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.items?.map((service: any, idx: number) => (
              <Card key={idx} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    {/* Icon mapping would go here */}
                    {service.icon === "Shield" && <Shield className="w-6 h-6 text-blue-600" />}
                    {service.icon === "BarChart3" && <BarChart3 className="w-6 h-6 text-blue-600" />}
                    {service.icon === "Award" && <Award className="w-6 h-6 text-blue-600" />}
                    {service.icon === "Play" && <Play className="w-6 h-6 text-blue-600" />}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {service.features?.map((feature: string, fIdx: number) => (
                      <li key={fIdx} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bitrix24 Platform Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-purple-100 text-purple-800 border-purple-300 w-fit">
                {bitrix24Data.badge || "Plataforma Completa"}
              </Badge>
              <h2 className="text-4xl font-bold text-gray-900">{bitrix24Data.title || "Bitrix24: O Sistema"}</h2>
              <p className="text-lg text-gray-600">{bitrix24Data.description || "Descrição da plataforma"}</p>

              <div className="grid grid-cols-2 gap-4">
                {bitrix24Data.features?.map((feature: any, idx: number) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>

              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                {bitrix24Data.cta || "Conheça a Plataforma"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div>
              <Image
                src={bitrix24Data.image || "/bitrix24-platform.jpg"}
                alt="Bitrix24"
                width={600}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">{testimonialsData.title || "Empresas que Confiam"}</h2>
            <p className="text-xl text-blue-100">{testimonialsData.subtitle || "Depoimentos de clientes"}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonialsData.items?.map((testimonial: any, idx: number) => (
              <Card key={idx} className="bg-white border-0">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white">{ctaData.title || "Comece Hoje"}</h2>
            <p className="text-xl text-blue-100">{ctaData.description || "Junte-se a empresas"}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                {ctaData.button1 || "Fale com Especialista"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                {ctaData.button2 || "Agende Demo"}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">G360</span>
                </div>
                <span className="font-bold">Growth 360</span>
              </div>
              <p className="text-gray-400">
                {content.footer.companyDescription || "Transformando empresas com Bitrix24"}
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Empresa</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/sobre" className="hover:text-white transition">
                    Sobre
                  </Link>
                </li>
                <li>
                  <Link href="/casos-sucesso" className="hover:text-white transition">
                    Casos de Sucesso
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white transition">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Soluções</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/bitrix24" className="hover:text-white transition">
                    Bitrix24
                  </Link>
                </li>
                <li>
                  <Link href="/academia" className="hover:text-white transition">
                    Academia
                  </Link>
                </li>
                <li>
                  <Link href="/contato" className="hover:text-white transition">
                    Contato
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Contato</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  {content.footer.phone || "(11) 9999-9999"}
                </li>
                <li className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  {content.footer.email || "contato@growth360.com.br"}
                </li>
                <li className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {content.footer.address || "São Paulo, SP"}
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">
              {content.footer.copyright || "© 2025 Growth 360. Todos os direitos reservados. Parceiro Gold Bitrix24."}
            </p>
            <Link href="/admin/login" className="text-gray-400 hover:text-blue-400 transition text-sm mt-4 md:mt-0">
              Área Administrativa
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
