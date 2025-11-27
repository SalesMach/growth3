import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, User, Clock, Search, Filter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">G360</span>
              </div>
              <span className="text-xl font-bold text-gray-900">Growth 360</span>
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
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <Badge className="bg-purple-100 text-purple-800 border-purple-300">
                <Search className="w-4 h-4 mr-2" />
                Blog Growth 360
              </Badge>
              <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                Insights e Tendências em
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {" "}
                  Transformação Digital
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                Conteúdos exclusivos sobre Bitrix24, automação, CRM, gestão empresarial e as últimas tendências em
                tecnologia para negócios.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar artigos..."
                  className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent w-80"
                />
              </div>
              <Button variant="outline" className="flex items-center bg-transparent">
                <Filter className="w-4 h-4 mr-2" />
                Filtros
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Badge className="bg-blue-100 text-blue-800 mb-4">Artigo em Destaque</Badge>
              <h2 className="text-3xl font-bold text-gray-900">Leitura Recomendada</h2>
            </div>

            <Card className="border-0 shadow-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=400&width=600"
                    alt="Artigo em Destaque"
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-purple-600 text-white">Tendências 2024</Badge>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-3xl font-bold text-gray-900 leading-tight">
                        IA Generativa no Bitrix24: Como Automatizar 80% dos Seus Processos
                      </h3>
                      <p className="text-lg text-gray-600">
                        Descubra como a inteligência artificial está revolucionando a gestão empresarial e como você
                        pode implementar automações inteligentes que transformam completamente a produtividade da sua
                        equipe.
                      </p>
                    </div>

                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>15 Jan 2024</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>Ana Costa</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>8 min leitura</span>
                      </div>
                    </div>

                    <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 w-fit">
                      Ler Artigo Completo
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Categorias</h2>
            <p className="text-xl text-gray-600">Explore conteúdos por área de interesse</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Automação</h3>
                <p className="text-gray-600 text-sm mb-4">Dicas e tutoriais sobre automação de processos</p>
                <Badge variant="outline">24 artigos</Badge>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">CRM & Vendas</h3>
                <p className="text-gray-600 text-sm mb-4">Estratégias para otimizar suas vendas</p>
                <Badge variant="outline">18 artigos</Badge>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔧</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Tutoriais</h3>
                <p className="text-gray-600 text-sm mb-4">Guias passo a passo do Bitrix24</p>
                <Badge variant="outline">32 artigos</Badge>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📈</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Tendências</h3>
                <p className="text-gray-600 text-sm mb-4">Novidades e tendências do mercado</p>
                <Badge variant="outline">15 artigos</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Articles */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Artigos Recentes</h2>
            <p className="text-xl text-gray-600">Nossos conteúdos mais recentes</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Artigo"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-blue-600 text-white">CRM</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold leading-tight">
                    10 Automações de CRM que Todo Vendedor Deveria Conhecer
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Descubra as automações mais eficazes para aumentar sua produtividade em vendas e nunca mais perder
                    um lead importante.
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span>12 Jan 2024</span>
                      <span>5 min</span>
                    </div>
                    <span>Carlos Silva</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Artigo"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-green-600 text-white">Tutorial</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold leading-tight">
                    Como Configurar Chatbots no Bitrix24 em 15 Minutos
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Tutorial completo para criar seu primeiro chatbot inteligente e automatizar o atendimento ao
                    cliente.
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span>10 Jan 2024</span>
                      <span>12 min</span>
                    </div>
                    <span>Marina Santos</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Artigo"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-purple-600 text-white">Estratégia</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold leading-tight">
                    ROI em Transformação Digital: Como Medir o Sucesso
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Métricas essenciais para avaliar o retorno do investimento em projetos de digitalização empresarial.
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span>08 Jan 2024</span>
                      <span>7 min</span>
                    </div>
                    <span>Roberto Lima</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Artigo"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-orange-600 text-white">Integração</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold leading-tight">
                    Integrando WhatsApp Business com Bitrix24: Guia Completo
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Passo a passo para conectar sua conta do WhatsApp Business ao CRM e centralizar todas as conversas.
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span>05 Jan 2024</span>
                      <span>10 min</span>
                    </div>
                    <span>Ana Costa</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Artigo"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-red-600 text-white">Caso de Uso</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold leading-tight">
                    Como uma Startup Aumentou 300% as Vendas com Bitrix24
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Case real de uma startup que transformou seus resultados implementando processos estruturados de
                    vendas.
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span>03 Jan 2024</span>
                      <span>6 min</span>
                    </div>
                    <span>Ricardo Silva</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Artigo"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-indigo-600 text-white">Produtividade</Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold leading-tight">
                    Gestão de Projetos Ágeis no Bitrix24: Metodologias que Funcionam
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Como implementar Scrum, Kanban e outras metodologias ágeis usando as ferramentas nativas da
                    plataforma.
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span>01 Jan 2024</span>
                      <span>9 min</span>
                    </div>
                    <span>Patricia Oliveira</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Carregar Mais Artigos
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white">Receba Conteúdos Exclusivos</h2>
            <p className="text-xl text-purple-100">
              Assine nossa newsletter e receba semanalmente dicas, tutoriais e novidades sobre Bitrix24 e transformação
              digital.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button size="lg" variant="secondary" className="px-8">
                Assinar Grátis
              </Button>
            </div>
            <p className="text-sm text-purple-200">
              Sem spam. Cancele quando quiser. Mais de 5.000 profissionais já assinam.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
