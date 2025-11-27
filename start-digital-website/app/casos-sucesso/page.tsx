import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, TrendingUp, Users, DollarSign, Clock, Star, Quote } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function CasosSucessoPage() {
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
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <Badge className="bg-green-100 text-green-800 border-green-300">
                <TrendingUp className="w-4 h-4 mr-2" />
                Casos de Sucesso
              </Badge>
              <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                Resultados Reais de
                <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  {" "}
                  Empresas Transformadas
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                Descubra como empresas de diferentes segmentos alcançaram resultados extraordinários com nossas soluções
                Bitrix24 e consultoria especializada.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">800+</div>
                <div className="text-sm text-gray-600">Empresas Atendidas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">300%</div>
                <div className="text-sm text-gray-600">ROI Médio</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">60%</div>
                <div className="text-sm text-gray-600">Aumento Produtividade</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">99%</div>
                <div className="text-sm text-gray-600">Satisfação</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Case Study */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Card className="border-0 shadow-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="p-8 lg:p-12 space-y-6">
                  <div className="space-y-4">
                    <Badge className="bg-blue-100 text-blue-800">Caso em Destaque</Badge>
                    <h2 className="text-3xl font-bold text-gray-900">TechCorp Solutions</h2>
                    <p className="text-gray-600">Empresa de tecnologia com 150 funcionários</p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900">O Desafio</h3>
                    <p className="text-gray-600">
                      A TechCorp enfrentava sérios problemas de comunicação interna, perda de leads por falta de
                      acompanhamento adequado e projetos atrasados devido à falta de visibilidade dos processos.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900">A Solução</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Implementação completa do Bitrix24 com CRM avançado
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Automação de processos de vendas e marketing
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Unificação da comunicação interna
                      </li>
                      <li className="flex items-start">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        Gestão de projetos com metodologia ágil
                      </li>
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">40%</div>
                      <div className="text-sm text-gray-600">Aumento Produtividade</div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">250%</div>
                      <div className="text-sm text-gray-600">ROI em 12 meses</div>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=600&width=500"
                    alt="TechCorp Solutions"
                    width={500}
                    height={600}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-6 left-6 bg-white rounded-lg p-4 shadow-lg">
                    <div className="flex items-center space-x-3">
                      <Image
                        src="/placeholder.svg?height=50&width=50"
                        alt="CEO TechCorp"
                        width={50}
                        height={50}
                        className="rounded-full"
                      />
                      <div>
                        <div className="font-semibold">Carlos Silva</div>
                        <div className="text-sm text-gray-600">CEO, TechCorp</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Mais Casos de Sucesso</h2>
            <p className="text-xl text-gray-600">Empresas de diferentes segmentos, resultados consistentes</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <Image
                    src="/placeholder.svg?height=60&width=60"
                    alt="Indústria Moderna"
                    width={60}
                    height={60}
                    className="rounded-lg"
                  />
                  <div>
                    <div className="font-semibold text-lg">Indústria Moderna</div>
                    <div className="text-sm text-gray-600">Manufatura • 300 funcionários</div>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">ROI em 12 meses</span>
                    <span className="font-bold text-green-600">300%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Redução de custos</span>
                    <span className="font-bold text-blue-600">45%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Aumento vendas</span>
                    <span className="font-bold text-purple-600">80%</span>
                  </div>
                </div>

                <blockquote className="text-gray-700 mb-6 italic">
                  <Quote className="w-4 h-4 text-gray-400 mb-2" />
                  "A automação de processos revolucionou nossa operação e trouxe segurança total aos nossos dados."
                </blockquote>

                <div className="flex items-center space-x-2">
                  <Image
                    src="/placeholder.svg?height=40&width=40"
                    alt="Ana Costa"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div>
                    <div className="font-semibold text-sm">Ana Costa</div>
                    <div className="text-xs text-gray-600">Diretora de Operações</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <Image
                    src="/placeholder.svg?height=60&width=60"
                    alt="Varejo Plus"
                    width={60}
                    height={60}
                    className="rounded-lg"
                  />
                  <div>
                    <div className="font-semibold text-lg">Varejo Plus</div>
                    <div className="text-sm text-gray-600">Varejo • 50 funcionários</div>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Controle de estoque</span>
                    <span className="font-bold text-green-600">95%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Satisfação cliente</span>
                    <span className="font-bold text-blue-600">98%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Tempo resposta</span>
                    <span className="font-bold text-purple-600">-70%</span>
                  </div>
                </div>

                <blockquote className="text-gray-700 mb-6 italic">
                  <Quote className="w-4 h-4 text-gray-400 mb-2" />
                  "Unificamos todas as nossas lojas em uma única plataforma. O controle nunca foi tão eficiente."
                </blockquote>

                <div className="flex items-center space-x-2">
                  <Image
                    src="/placeholder.svg?height=40&width=40"
                    alt="Roberto Lima"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div>
                    <div className="font-semibold text-sm">Roberto Lima</div>
                    <div className="text-xs text-gray-600">Gerente Geral</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <Image
                    src="/placeholder.svg?height=60&width=60"
                    alt="Consultoria Pro"
                    width={60}
                    height={60}
                    className="rounded-lg"
                  />
                  <div>
                    <div className="font-semibold text-lg">Consultoria Pro</div>
                    <div className="text-sm text-gray-600">Serviços • 25 funcionários</div>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Conversão leads</span>
                    <span className="font-bold text-green-600">120%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Produtividade</span>
                    <span className="font-bold text-blue-600">65%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Receita anual</span>
                    <span className="font-bold text-purple-600">+150%</span>
                  </div>
                </div>

                <blockquote className="text-gray-700 mb-6 italic">
                  <Quote className="w-4 h-4 text-gray-400 mb-2" />
                  "O CRM transformou nossa gestão comercial. Nunca perdemos mais um lead importante."
                </blockquote>

                <div className="flex items-center space-x-2">
                  <Image
                    src="/placeholder.svg?height=40&width=40"
                    alt="Mariana Santos"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div>
                    <div className="font-semibold text-sm">Mariana Santos</div>
                    <div className="text-xs text-gray-600">Sócia-Diretora</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Results Summary */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Resultados Consolidados</h2>
              <p className="text-xl text-gray-600">Métricas de sucesso dos nossos clientes</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-3xl font-bold text-green-600 mb-2">300%</div>
                  <div className="text-sm text-gray-600">ROI Médio em 12 meses</div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">60%</div>
                  <div className="text-sm text-gray-600">Aumento Produtividade</div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold text-purple-600 mb-2">45%</div>
                  <div className="text-sm text-gray-600">Redução de Custos</div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-orange-600" />
                  </div>
                  <div className="text-3xl font-bold text-orange-600 mb-2">6</div>
                  <div className="text-sm text-gray-600">Meses para ROI</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">O que Nossos Clientes Dizem</h2>
            <p className="text-xl text-gray-600">Depoimentos reais de empresas transformadas</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center space-x-1 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg text-gray-700 mb-6">
                  "A Start Digital não apenas implementou o Bitrix24, mas transformou completamente nossa cultura
                  organizacional. Hoje somos uma empresa 100% digital e muito mais eficiente."
                </blockquote>
                <div className="flex items-center space-x-4">
                  <Image
                    src="/placeholder.svg?height=60&width=60"
                    alt="Cliente"
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                  <div>
                    <div className="font-semibold">Eduardo Ferreira</div>
                    <div className="text-sm text-gray-600">CEO, Digital Innovations</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center space-x-1 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-lg text-gray-700 mb-6">
                  "O suporte da Start Digital é excepcional. Sempre que precisamos, eles estão lá. É uma verdadeira
                  parceria que vai muito além da tecnologia."
                </blockquote>
                <div className="flex items-center space-x-4">
                  <Image
                    src="/placeholder.svg?height=60&width=60"
                    alt="Cliente"
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                  <div>
                    <div className="font-semibold">Patricia Oliveira</div>
                    <div className="text-sm text-gray-600">Diretora, Grupo Empresarial</div>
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
            <h2 className="text-4xl font-bold text-white">Sua Empresa Pode Ser o Próximo Caso de Sucesso</h2>
            <p className="text-xl text-green-100">
              Agende uma consultoria gratuita e descubra como podemos transformar seus resultados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Agendar Consultoria Gratuita
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 text-white border-white hover:bg-white hover:text-green-600 bg-transparent"
              >
                Ver Mais Casos
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
