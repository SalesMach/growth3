import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, Zap, Bot, Workflow, MessageSquare, BarChart3, Clock, Target, Cpu } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AutomacaoPage() {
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
      <section className="bg-gradient-to-br from-green-50 via-white to-blue-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-green-100 text-green-800 border-green-300">
                  <Zap className="w-4 h-4 mr-2" />
                  Automação & IA
                </Badge>
                <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                  Crie Chatbots Robustos com
                  <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    {" "}
                    IA Poderosa
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Você irá criar chatbots robustos a partir de uma interface intuitiva e IA poderosa. Automatize
                  processos internos e elimine tarefas repetitivas com nossa tecnologia avançada.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-green-600">80%</div>
                  <div className="text-sm text-gray-600">Redução Tempo</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-blue-600">24/7</div>
                  <div className="text-sm text-gray-600">Disponibilidade</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-green-600 to-blue-600 text-lg px-8">
                  Ver Demonstração
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                  Criar Meu Chatbot
                </Button>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Interface de Criação de Chatbots com IA"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-lg p-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <Bot className="w-6 h-6 text-green-600" />
                  <div>
                    <div className="text-lg font-bold text-green-600">IA</div>
                    <div className="text-sm text-gray-600">Powered</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Recursos Avançados de Automação</h2>
            <p className="text-xl text-gray-600">Tecnologia de ponta para automatizar todos os seus processos</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Bot className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle>Chatbots Inteligentes</CardTitle>
                <CardDescription>IA conversacional avançada com processamento de linguagem natural</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Processamento de linguagem natural
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Aprendizado contínuo
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Integração multicanal
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Workflow className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle>Fluxos de Trabalho</CardTitle>
                <CardDescription>Automações complexas com lógica condicional e triggers inteligentes</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Designer visual drag & drop
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Lógica condicional avançada
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Triggers automáticos
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Cpu className="w-8 h-8 text-purple-600" />
                </div>
                <CardTitle>IA Preditiva</CardTitle>
                <CardDescription>Análise preditiva e insights automáticos para tomada de decisão</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Análise preditiva de vendas
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Insights automáticos
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Recomendações inteligentes
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Casos de Uso da Automação</h2>
            <p className="text-xl text-gray-600">
              Veja como a automação pode transformar diferentes áreas do seu negócio
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg">Atendimento ao Cliente</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Chatbot 24/7 para suporte</li>
                  <li>• Triagem automática de tickets</li>
                  <li>• Respostas instantâneas FAQ</li>
                  <li>• Escalação inteligente</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-lg">Vendas & Marketing</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Qualificação automática de leads</li>
                  <li>• Follow-up personalizado</li>
                  <li>• Campanhas automatizadas</li>
                  <li>• Scoring de oportunidades</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg">Relatórios & BI</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Relatórios automáticos</li>
                  <li>• Dashboards em tempo real</li>
                  <li>• Alertas de performance</li>
                  <li>• Análise preditiva</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle className="text-lg">Processos Internos</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Aprovações automáticas</li>
                  <li>• Gestão de documentos</li>
                  <li>• Onboarding de funcionários</li>
                  <li>• Controle de ponto</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Calculadora de ROI da Automação</h2>
              <p className="text-xl text-gray-600">Veja quanto sua empresa pode economizar com automação</p>
            </div>

            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold text-gray-900">Cenário Típico</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="font-medium">Funcionários que fazem tarefas repetitivas</span>
                        <span className="text-xl font-bold text-blue-600">10</span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="font-medium">Horas gastas por dia em tarefas manuais</span>
                        <span className="text-xl font-bold text-blue-600">3h</span>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                        <span className="font-medium">Custo médio por hora</span>
                        <span className="text-xl font-bold text-blue-600">R$ 25</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold text-gray-900">Economia com Automação</h3>
                    <div className="space-y-4">
                      <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                        <div className="text-center">
                          <div className="text-4xl font-bold text-green-600 mb-2">R$ 18.750</div>
                          <div className="text-gray-600">Economia mensal</div>
                        </div>
                      </div>
                      <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                        <div className="text-center">
                          <div className="text-4xl font-bold text-blue-600 mb-2">R$ 225.000</div>
                          <div className="text-gray-600">Economia anual</div>
                        </div>
                      </div>
                      <div className="text-center">
                        <Badge className="bg-green-100 text-green-800 text-lg px-4 py-2">
                          ROI de 400% no primeiro ano
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white">Pronto para Automatizar Seus Processos?</h2>
            <p className="text-xl text-green-100">
              Agende uma demonstração e veja como nossos chatbots e automações podem transformar sua operação.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Ver Demonstração ao Vivo
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 text-white border-white hover:bg-white hover:text-green-600 bg-transparent"
              >
                Criar Meu Primeiro Bot
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
