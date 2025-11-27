import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Award, Users, Target, Heart, Zap, Shield, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function SobrePage() {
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
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                <Award className="w-4 h-4 mr-2" />
                Nossa História
              </Badge>
              <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                Transformando Empresas há
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {" "}
                  Mais de 5 Anos
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                Somos especialistas em digitalização empresarial e parceiros Gold da Bitrix24, ajudando empresas a
                transformar seus processos e alcançar resultados extraordinários.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-gray-900">Nossa Jornada</h2>
                <p className="text-lg text-gray-600">
                  A Growth 360 nasceu da visão de democratizar o acesso a tecnologias empresariais avançadas,
                  especialmente para pequenas e médias empresas que buscavam competir em igualdade com grandes
                  corporações.
                </p>
                <p className="text-lg text-gray-600">
                  Desde 2019, nos especializamos na plataforma Bitrix24, tornando-nos um dos primeiros Parceiros Gold no
                  Brasil. Nossa missão é clara: transformar a gestão empresarial através da tecnologia, oferecendo
                  soluções que realmente fazem a diferença.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-blue-600">800+</div>
                  <div className="text-sm text-gray-600">Empresas Transformadas</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-purple-600">5000+</div>
                  <div className="text-sm text-gray-600">Usuários Treinados</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-green-600">99%</div>
                  <div className="text-sm text-gray-600">Satisfação Cliente</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-orange-600">24/7</div>
                  <div className="text-sm text-gray-600">Suporte Dedicado</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Equipe Growth 360"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-lg p-4 shadow-lg">
                <div className="text-2xl font-bold text-blue-600">2019</div>
                <div className="text-sm text-gray-600">Fundação</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nossos Valores</h2>
            <p className="text-xl text-gray-600">Os princípios que guiam nossa atuação</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle>Missão</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Democratizar o acesso a tecnologias empresariais avançadas, capacitando empresas de todos os tamanhos
                  a competir e prosperar no mercado digital.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-purple-600" />
                </div>
                <CardTitle>Visão</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Ser a referência em transformação digital empresarial no Brasil, reconhecida pela excelência em
                  consultoria e implementação de soluções Bitrix24.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle>Valores</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-gray-600 space-y-2 text-left">
                  <li>• Excelência em atendimento</li>
                  <li>• Transparência total</li>
                  <li>• Inovação constante</li>
                  <li>• Resultados mensuráveis</li>
                  <li>• Parceria verdadeira</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nossa Equipe</h2>
            <p className="text-xl text-gray-600">Especialistas certificados e apaixonados por tecnologia</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <Image
                  src="/placeholder.svg?height=120&width=120"
                  alt="CEO"
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">Ricardo Silva</h3>
                <p className="text-gray-600 text-sm mb-4">CEO & Fundador</p>
                <div className="space-y-2 text-xs">
                  <Badge variant="secondary">Certificado Gold</Badge>
                  <Badge variant="secondary">15+ Anos Exp.</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <Image
                  src="/placeholder.svg?height=120&width=120"
                  alt="CTO"
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">Ana Costa</h3>
                <p className="text-gray-600 text-sm mb-4">CTO</p>
                <div className="space-y-2 text-xs">
                  <Badge variant="secondary">Tech Lead</Badge>
                  <Badge variant="secondary">12+ Anos Exp.</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <Image
                  src="/placeholder.svg?height=120&width=120"
                  alt="Diretor Comercial"
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">Carlos Mendes</h3>
                <p className="text-gray-600 text-sm mb-4">Diretor Comercial</p>
                <div className="space-y-2 text-xs">
                  <Badge variant="secondary">Sales Expert</Badge>
                  <Badge variant="secondary">10+ Anos Exp.</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <Image
                  src="/placeholder.svg?height=120&width=120"
                  alt="Diretora de Sucesso"
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="font-semibold text-lg mb-2">Marina Santos</h3>
                <p className="text-gray-600 text-sm mb-4">Diretora de Sucesso</p>
                <div className="space-y-2 text-xs">
                  <Badge variant="secondary">CS Expert</Badge>
                  <Badge variant="secondary">8+ Anos Exp.</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Certificações e Reconhecimentos</h2>
            <p className="text-xl text-gray-600">Nosso compromisso com a excelência é reconhecido</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="font-semibold mb-2">Parceiro Gold</h3>
                <p className="text-sm text-gray-600">Bitrix24 Gold Partner desde 2020</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">ISO 27001</h3>
                <p className="text-sm text-gray-600">Certificação em Segurança da Informação</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Top Partner</h3>
                <p className="text-sm text-gray-600">Melhor Parceiro Brasil 2023</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Great Place</h3>
                <p className="text-sm text-gray-600">Great Place to Work 2024</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white">Faça Parte da Nossa História</h2>
            <p className="text-xl text-blue-100">
              Junte-se a centenas de empresas que já transformaram seus negócios conosco.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Falar com Nossa Equipe
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                Ver Casos de Sucesso
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
