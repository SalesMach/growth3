import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, Users, Target, TrendingUp, Award } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ConsultoriaPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">SD</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Start Digital</span>
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-300">
                Gold Partner
              </Badge>
            </Link>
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
      <section className="bg-gradient-to-br from-purple-50 via-white to-blue-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-purple-100 text-purple-800 border-purple-300">
                  <Users className="w-4 h-4 mr-2" />
                  Consultoria Especializada
                </Badge>
                <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                  Consultoria Dedicada para
                  <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    {" "}
                    Máximo Resultado
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Cada cliente conta com um consultor de conta dedicado para revisão periódica dos processos,
                  orientações estratégicas e garantia de adoção total da plataforma.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-purple-600">95%</div>
                  <div className="text-sm text-gray-600">Taxa de Adoção</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-blue-600">40%</div>
                  <div className="text-sm text-gray-600">Aumento Produtividade</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 text-lg px-8">
                  Agendar Consultoria
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                  Conhecer Metodologia
                </Button>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Consultoria Especializada"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-lg p-4 shadow-lg">
                <div className="text-2xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-gray-600">Suporte Dedicado</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nossa Metodologia Consultiva</h2>
            <p className="text-xl text-gray-600">Acompanhamento personalizado em cada etapa da sua jornada</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-purple-600" />
                </div>
                <CardTitle>Diagnóstico Estratégico</CardTitle>
                <CardDescription>
                  Análise profunda dos processos atuais e identificação de oportunidades
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Mapeamento de processos
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Análise de gargalos
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Definição de KPIs
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle>Otimização Contínua</CardTitle>
                <CardDescription>Monitoramento e ajustes constantes para máxima eficiência</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Revisões mensais
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Relatórios de performance
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Ajustes estratégicos
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle>Garantia de Sucesso</CardTitle>
                <CardDescription>Compromisso com resultados mensuráveis e ROI comprovado</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Metas definidas
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Acompanhamento de ROI
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Garantia de resultados
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Consultant Profile */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Seu Consultor Dedicado</h2>
            <p className="text-xl text-gray-600">Profissionais certificados com experiência comprovada</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <Image
                  src="/placeholder.svg?height=120&width=120"
                  alt="Consultor"
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">Ana Silva</h3>
                <p className="text-gray-600 text-sm mb-4">Consultora Sênior Bitrix24</p>
                <div className="space-y-2 text-xs">
                  <Badge variant="secondary">Certificada Gold</Badge>
                  <Badge variant="secondary">5+ Anos Exp.</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <Image
                  src="/placeholder.svg?height=120&width=120"
                  alt="Consultor"
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">Carlos Santos</h3>
                <p className="text-gray-600 text-sm mb-4">Especialista em Automação</p>
                <div className="space-y-2 text-xs">
                  <Badge variant="secondary">Expert IA</Badge>
                  <Badge variant="secondary">7+ Anos Exp.</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <Image
                  src="/placeholder.svg?height=120&width=120"
                  alt="Consultor"
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">Marina Costa</h3>
                <p className="text-gray-600 text-sm mb-4">Consultora CRM & Vendas</p>
                <div className="space-y-2 text-xs">
                  <Badge variant="secondary">CRM Expert</Badge>
                  <Badge variant="secondary">6+ Anos Exp.</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <Image
                  src="/placeholder.svg?height=120&width=120"
                  alt="Consultor"
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">Roberto Lima</h3>
                <p className="text-gray-600 text-sm mb-4">Especialista Integrações</p>
                <div className="space-y-2 text-xs">
                  <Badge variant="secondary">API Master</Badge>
                  <Badge variant="secondary">8+ Anos Exp.</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Processo de Consultoria</h2>
            <p className="text-xl text-gray-600">Metodologia estruturada para garantir o sucesso</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-purple-600">1</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Kickoff & Diagnóstico (Semana 1)</h3>
                  <p className="text-gray-600 mb-4">
                    Reunião inicial para entendimento do negócio, mapeamento de processos e definição de objetivos.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Análise de Processos</Badge>
                    <Badge variant="outline">Definição de KPIs</Badge>
                    <Badge variant="outline">Roadmap Estratégico</Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-blue-600">2</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Implementação Guiada (Semanas 2-4)</h3>
                  <p className="text-gray-600 mb-4">
                    Configuração personalizada do Bitrix24 com acompanhamento semanal e ajustes em tempo real.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Setup Personalizado</Badge>
                    <Badge variant="outline">Treinamento Equipe</Badge>
                    <Badge variant="outline">Testes & Validação</Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-green-600">3</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Go-Live & Otimização (Mês 2)</h3>
                  <p className="text-gray-600 mb-4">
                    Entrada em produção com suporte intensivo e otimizações baseadas no uso real.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Suporte 24/7</Badge>
                    <Badge variant="outline">Monitoramento</Badge>
                    <Badge variant="outline">Ajustes Finos</Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-orange-600">4</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Acompanhamento Contínuo (Ongoing)</h3>
                  <p className="text-gray-600 mb-4">
                    Revisões mensais, relatórios de performance e evolução constante da plataforma.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Revisões Mensais</Badge>
                    <Badge variant="outline">Relatórios ROI</Badge>
                    <Badge variant="outline">Evolução Contínua</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white">Transforme Sua Gestão com Consultoria Especializada</h2>
            <p className="text-xl text-purple-100">
              Agende uma consultoria gratuita e descubra como podemos otimizar seus processos empresariais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Agendar Consultoria Gratuita
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 text-white border-white hover:bg-white hover:text-purple-600 bg-transparent"
              >
                Conhecer Metodologia
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
