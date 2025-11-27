import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Clock, MessageSquare, Calendar, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ContatoPage() {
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
      <section className="bg-gradient-to-br from-blue-50 via-white to-green-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <Badge className="bg-blue-100 text-blue-800 border-blue-300">
                <MessageSquare className="w-4 h-4 mr-2" />
                Fale Conosco
              </Badge>
              <h1 className="text-5xl font-bold text-gray-900 leading-tight">
                Vamos Transformar Sua
                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  {" "}
                  Empresa Juntos
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                Entre em contato conosco e descubra como podemos ajudar sua empresa a alcançar resultados
                extraordinários com o Bitrix24.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">24h</div>
                <div className="text-sm text-gray-600">Tempo Resposta</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">800+</div>
                <div className="text-sm text-gray-600">Clientes Atendidos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">99%</div>
                <div className="text-sm text-gray-600">Satisfação</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600">5+</div>
                <div className="text-sm text-gray-600">Anos Experiência</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Como Prefere Falar Conosco?</h2>
            <p className="text-xl text-gray-600">Escolha o canal mais conveniente para você</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageSquare className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-lg mb-4">WhatsApp</h3>
                <p className="text-gray-600 text-sm mb-6">Atendimento rápido e direto pelo WhatsApp</p>
                <Button className="w-full bg-green-600 hover:bg-green-700">Chamar no WhatsApp</Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-lg mb-4">Telefone</h3>
                <p className="text-gray-600 text-sm mb-6">Ligue diretamente para nossa equipe</p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">(11) 9999-9999</Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-lg mb-4">E-mail</h3>
                <p className="text-gray-600 text-sm mb-6">Envie sua mensagem por e-mail</p>
                <Button className="w-full bg-purple-600 hover:bg-purple-700">Enviar E-mail</Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="font-semibold text-lg mb-4">Agendar Reunião</h3>
                <p className="text-gray-600 text-sm mb-6">Marque uma conversa com especialista</p>
                <Button className="w-full bg-orange-600 hover:bg-orange-700">Agendar Horário</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Envie Sua Mensagem</h2>
              <p className="text-xl text-gray-600">Preencha o formulário e entraremos em contato em até 24 horas</p>
            </div>

            <Card className="border-0 shadow-xl">
              <CardContent className="p-8 lg:p-12">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        id="nome"
                        name="nome"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Seu nome completo"
                      />
                    </div>
                    <div>
                      <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-2">
                        Empresa *
                      </label>
                      <input
                        type="text"
                        id="empresa"
                        name="empresa"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Nome da sua empresa"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="seu@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-2">
                        Telefone *
                      </label>
                      <input
                        type="tel"
                        id="telefone"
                        name="telefone"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="(11) 99999-9999"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="interesse" className="block text-sm font-medium text-gray-700 mb-2">
                      Interesse Principal
                    </label>
                    <select
                      id="interesse"
                      name="interesse"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Selecione uma opção</option>
                      <option value="licencas">Licenças Bitrix24</option>
                      <option value="consultoria">Consultoria Especializada</option>
                      <option value="automacao">Automação e Chatbots</option>
                      <option value="integracoes">Integrações</option>
                      <option value="treinamento">Treinamentos</option>
                      <option value="suporte">Suporte Técnico</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="funcionarios" className="block text-sm font-medium text-gray-700 mb-2">
                      Número de Funcionários
                    </label>
                    <select
                      id="funcionarios"
                      name="funcionarios"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Selecione</option>
                      <option value="1-10">1 a 10 funcionários</option>
                      <option value="11-50">11 a 50 funcionários</option>
                      <option value="51-100">51 a 100 funcionários</option>
                      <option value="101-500">101 a 500 funcionários</option>
                      <option value="500+">Mais de 500 funcionários</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-2">
                      Mensagem
                    </label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Conte-nos mais sobre suas necessidades..."
                    ></textarea>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="aceito"
                      name="aceito"
                      required
                      className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="aceito" className="text-sm text-gray-600">
                      Aceito receber comunicações da Start Digital e concordo com a{" "}
                      <Link href="#" className="text-blue-600 hover:underline">
                        Política de Privacidade
                      </Link>
                      .
                    </label>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-lg py-4"
                  >
                    Enviar Mensagem
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-bold text-gray-900">Informações de Contato</h2>
                  <p className="text-lg text-gray-600">
                    Estamos sempre disponíveis para ajudar você a transformar sua empresa. Entre em contato pelos canais
                    abaixo.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Telefone</h3>
                      <p className="text-gray-600">(11) 9999-9999</p>
                      <p className="text-sm text-gray-500">Segunda a Sexta, 8h às 18h</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">WhatsApp</h3>
                      <p className="text-gray-600">(11) 99999-9999</p>
                      <p className="text-sm text-gray-500">Atendimento rápido e direto</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">E-mail</h3>
                      <p className="text-gray-600">contato@startdigital.com.br</p>
                      <p className="text-sm text-gray-500">Resposta em até 24 horas</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Endereço</h3>
                      <p className="text-gray-600">
                        Av. Paulista, 1000 - Sala 1001
                        <br />
                        Bela Vista, São Paulo - SP
                        <br />
                        CEP: 01310-100
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Horário de Funcionamento</h3>
                      <p className="text-gray-600">
                        Segunda a Sexta: 8h às 18h
                        <br />
                        Sábado: 9h às 13h
                        <br />
                        Domingo: Fechado
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <Image
                  src="/placeholder.svg?height=500&width=600"
                  alt="Escritório Start Digital"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-lg p-4 shadow-lg">
                  <div className="text-2xl font-bold text-blue-600">SP</div>
                  <div className="text-sm text-gray-600">São Paulo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Perguntas Frequentes</h2>
            <p className="text-xl text-gray-600">Respostas para as dúvidas mais comuns</p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">Quanto tempo leva para implementar o Bitrix24?</h3>
                <p className="text-gray-600">
                  O tempo de implementação varia de acordo com a complexidade do projeto, mas geralmente leva entre 2 a
                  8 semanas. Projetos simples podem ser concluídos em 2 semanas, enquanto implementações mais complexas
                  com múltiplas integrações podem levar até 8 semanas.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">Vocês oferecem suporte após a implementação?</h3>
                <p className="text-gray-600">
                  Sim! Oferecemos suporte contínuo através de diferentes canais: chat prioritário, consultoria mensal,
                  treinamentos adicionais e suporte técnico especializado. Nosso objetivo é garantir o sucesso contínuo
                  da sua operação.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">É possível migrar dados de outros sistemas?</h3>
                <p className="text-gray-600">
                  Absolutamente! Temos experiência em migração de dados de diversos sistemas como Salesforce, HubSpot,
                  Pipedrive, planilhas Excel e ERPs. Nosso processo garante a integridade e segurança dos seus dados
                  durante toda a migração.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">Quais são os benefícios de ser Parceiro Gold?</h3>
                <p className="text-gray-600">
                  Como Parceiro Gold, oferecemos descontos exclusivos em licenças, suporte prioritário, acesso a
                  funcionalidades beta, treinamentos especializados e uma comunidade exclusiva de clientes. Além disso,
                  temos acesso direto ao time de desenvolvimento da Bitrix24.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl font-bold text-white">Pronto para Começar?</h2>
            <p className="text-xl text-blue-100">
              Entre em contato agora e descubra como podemos transformar sua empresa em até 30 dias.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                <MessageSquare className="w-5 h-5 mr-2" />
                WhatsApp Agora
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Agendar Reunião
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
