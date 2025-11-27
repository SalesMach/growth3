import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  CheckCircle,
  Award,
  BookOpen,
  Users,
  Clock,
  Star,
  Play,
  Briefcase as Certificate,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function AcademiaPage() {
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
      <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-indigo-100 text-indigo-800 border-indigo-300">
                  <Award className="w-4 h-4 mr-2" />
                  Growth 360 Academy
                </Badge>
                <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                  Cursos Oficiais para
                  <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {" "}
                    Dominar o Bitrix24
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Os cursos da Growth 360 Academy foram desenvolvidos para ajudar usuários a aproveitarem todo o
                  potencial da plataforma Bitrix24 com certificações oficiais.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-600">500+</div>
                  <div className="text-sm text-gray-600">Alunos Certificados</div>
                </div>
                <div className="text-3xl font-bold text-purple-600">98%</div>
                <div className="text-sm text-gray-600">Satisfação</div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">24h</div>
                  <div className="text-sm text-gray-600">Suporte</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-lg px-8">
                  Explorar Cursos
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                  Aula Gratuita
                  <Play className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Growth 360 Academy"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-lg p-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <Certificate className="w-6 h-6 text-indigo-600" />
                  <div>
                    <div className="text-lg font-bold text-indigo-600">Oficial</div>
                    <div className="text-sm text-gray-600">Certificado</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Trilhas de Aprendizado</h2>
            <p className="text-xl text-gray-600">Cursos estruturados para diferentes níveis e necessidades</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle>Iniciante</CardTitle>
                <CardDescription>Para quem está começando com o Bitrix24</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Fundamentos do Bitrix24
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Configuração inicial
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    CRM básico
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Gestão de tarefas
                  </li>
                </ul>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>Duração:</span>
                    <span className="font-semibold">20 horas</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Modalidade:</span>
                    <span className="font-semibold">Online</span>
                  </div>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700">Começar Agora</Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-indigo-500 shadow-lg hover:shadow-xl transition-shadow relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-indigo-600 text-white">Mais Popular</Badge>
              </div>
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-indigo-600" />
                </div>
                <CardTitle>Intermediário</CardTitle>
                <CardDescription>Para usuários com conhecimento básico</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    CRM avançado
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Automações básicas
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Relatórios e dashboards
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Gestão de projetos
                  </li>
                </ul>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>Duração:</span>
                    <span className="font-semibold">40 horas</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Modalidade:</span>
                    <span className="font-semibold">Híbrido</span>
                  </div>
                </div>
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700">Inscrever-se</Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-purple-600" />
                </div>
                <CardTitle>Avançado</CardTitle>
                <CardDescription>Para especialistas e administradores</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Automações complexas
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    APIs e integrações
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Customizações avançadas
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Administração completa
                  </li>
                </ul>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>Duração:</span>
                    <span className="font-semibold">60 horas</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Modalidade:</span>
                    <span className="font-semibold">Presencial</span>
                  </div>
                </div>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">Solicitar Info</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Cursos em Destaque</h2>
            <p className="text-xl text-gray-600">Os cursos mais procurados pelos nossos alunos</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-0">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Curso CRM Master"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-blue-100 text-blue-800">CRM</Badge>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                      <span className="text-sm text-gray-600 ml-2">(4.9)</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">CRM Master - Vendas Avançadas</h3>
                  <p className="text-gray-600 mb-4">
                    Domine todas as funcionalidades do CRM Bitrix24 e transforme sua gestão de vendas.
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        25h
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        156 alunos
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">R$ 497</div>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">Inscrever-se Agora</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-0">
                <Image
                  src="/placeholder.svg?height=200&width=400"
                  alt="Curso Automação Pro"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-green-100 text-green-800">Automação</Badge>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                      <span className="text-sm text-gray-600 ml-2">(4.8)</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Automação Pro - Fluxos Inteligentes</h3>
                  <p className="text-gray-600 mb-4">
                    Crie automações complexas e chatbots inteligentes para otimizar seus processos.
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        30h
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        89 alunos
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-green-600">R$ 697</div>
                  </div>
                  <Button className="w-full bg-green-600 hover:bg-green-700">Inscrever-se Agora</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Instructors */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nossos Instrutores</h2>
            <p className="text-xl text-gray-600">Especialistas certificados com experiência comprovada</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Image
                  src="/placeholder.svg?height=120&width=120"
                  alt="Instrutor"
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Dr. Carlos Mendes</h3>
                <p className="text-gray-600 mb-4">Especialista em CRM e Vendas</p>
                <div className="space-y-2 text-sm mb-4">
                  <Badge variant="secondary">Certificado Gold</Badge>
                  <Badge variant="secondary">10+ Anos Exp.</Badge>
                </div>
                <p className="text-sm text-gray-600">
                  "Mais de 1000 profissionais treinados em CRM avançado e estratégias de vendas."
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Image
                  src="/placeholder.svg?height=120&width=120"
                  alt="Instrutora"
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Ana Paula Silva</h3>
                <p className="text-gray-600 mb-4">Expert em Automação e IA</p>
                <div className="space-y-2 text-sm mb-4">
                  <Badge variant="secondary">IA Specialist</Badge>
                  <Badge variant="secondary">8+ Anos Exp.</Badge>
                </div>
                <p className="text-sm text-gray-600">"Pioneira em automações inteligentes e chatbots no Brasil."</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Image
                  src="/placeholder.svg?height=120&width=120"
                  alt="Instrutor"
                  width={120}
                  height={120}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">Roberto Costa</h3>
                <p className="text-gray-600 mb-4">Especialista em Integrações</p>
                <div className="space-y-2 text-sm mb-4">
                  <Badge variant="secondary">API Master</Badge>
                  <Badge variant="secondary">12+ Anos Exp.</Badge>
                </div>
                <p className="text-sm text-gray-600">"Responsável por mais de 500 integrações complexas realizadas."</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white">Comece Sua Jornada de Aprendizado</h2>
            <p className="text-xl text-indigo-100">
              Junte-se a centenas de profissionais que já transformaram suas carreiras com nossos cursos oficiais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                <Play className="w-5 h-5 mr-2" />
                Aula Gratuita
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 text-white border-white hover:bg-white hover:text-indigo-600 bg-transparent"
              >
                Ver Todos os Cursos
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
