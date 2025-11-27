// CMS Storage System com localStorage - Versão 2.0 Massiva
interface CMSContent {
  [key: string]: any
}

const CMS_KEY = "growth360_cms_content"
const ADMIN_KEY = "growth360_admin_session"
const ADMIN_EMAIL = "gustavo@ansuzdigital.com.br"
const ADMIN_PASSWORD = "guiguli007"

export const cmsStorage = {
  initializeDefaults: () => {
    if (!cmsStorage.getContent()) {
      const defaultContent: CMSContent = {
        // HOMEPAGE
        homepage: {
          hero: {
            badge: "Parceiro Gold Bitrix24",
            title: "Sua Gestão no Controle Total",
            description: "Transforme sua empresa com a plataforma que unifica CRM, projetos, comunicação e automação.",
            image: "/dashboard-crm-gestao.jpg",
            stats: [
              { value: "800+", label: "Empresas Atendidas" },
              { value: "99%", label: "Satisfação" },
              { value: "5 Anos", label: "Experiência" },
            ],
            cta1: "Agende uma Demonstração",
            cta1Link: "/contato",
            cta2: "Teste Grátis por 30 Dias",
            cta2Link: "/contato",
          },
          services: {
            title: "Soluções Completas para Sua Empresa",
            description: "Da implementação à automação avançada, oferecemos tudo que sua empresa precisa.",
            cta: "Conheça Todas as Soluções",
            ctaLink: "/servicos/licencas-implementacao",
            items: [
              {
                id: "service-1",
                icon: "cog",
                title: "Licenças & Implementação",
                description: "Orientação na escolha do plano ideal",
                features: ["Descontos em apps premium", "Suporte chat prioritário", "Acesso à comunidade exclusiva"],
              },
              {
                id: "service-2",
                icon: "users",
                title: "Consultoria Dedicada",
                description: "Consultor de conta exclusivo",
                features: ["Revisão periódica de processos", "Orientações estratégicas", "Garantia de adoção total"],
              },
              {
                id: "service-3",
                icon: "zap",
                title: "Automação & Chatbots IA",
                description: "Crie chatbots robustos",
                features: ["Automações internas avançadas", "Chatbots com IA", "Fluxos otimizados"],
              },
              {
                id: "service-4",
                icon: "message-square",
                title: "Integrações de Comunicação",
                description: "WhatsApp Business, VoIP",
                features: ["API WhatsApp Business", "Telefonia VoIP", "Call center"],
              },
              {
                id: "service-5",
                icon: "bar-chart-3",
                title: "Integrações Corporativas",
                description: "Conectamos ERP, e-commerce",
                features: ["ERP TOTVS, SAP", "E-commerce", "Assinatura eletrônica"],
              },
              {
                id: "service-6",
                icon: "award",
                title: "Growth 360 Academy",
                description: "Cursos e certificações",
                features: ["Aulas ao vivo", "Certificações oficiais", "Materiais exclusivos"],
              },
            ],
          },
          bitrix24: {
            badge: "Plataforma Completa",
            title: "Bitrix24: O Sistema que Unifica Sua Empresa",
            description: "Mais que um CRM, é uma plataforma completa de gestão empresarial.",
            image: "/bitrix24-platform.jpg",
            stats: [
              { value: "15M+", label: "Empresas no Mundo" },
              { value: "35+", label: "Ferramentas Integradas" },
            ],
            features: [
              { icon: "crm", title: "CRM Avançado", description: "Gestão completa de leads" },
              { icon: "projects", title: "Gestão de Projetos", description: "Kanban e Gantt" },
              { icon: "chat", title: "Comunicação Unificada", description: "Chat integrado" },
              { icon: "automation", title: "Automações Inteligentes", description: "Fluxos customizados" },
            ],
            cta: "Conheça a Plataforma",
            ctaLink: "/bitrix24",
          },
          testimonials: {
            title: "Empresas que Confiam em Nós",
            subtitle: "Empresas transformadas",
            items: [
              {
                text: "Aumentamos produtividade em 40%",
                author: "Carlos Silva",
                role: "CEO - TechCorp Brasil",
                rating: 5,
              },
              {
                text: "Equipe altamente qualificada",
                author: "Ana Santos",
                role: "Diretora - Varejo Plus",
                rating: 5,
              },
              {
                text: "Suporte 24/7 impecável",
                author: "Roberto Costa",
                role: "Sócio - Consultoria XYZ",
                rating: 5,
              },
            ],
          },
          cta: {
            title: "Comece sua Transformação Digital Hoje",
            description: "Junte-se a centenas de empresas",
            button1: "Fale com um Especialista",
            button1Link: "/contato",
            button2: "Agende uma Demonstração",
            button2Link: "/contato",
          },
        },

        // SERVIÇOS COMPLETO
        servicos: {
          "licencas-implementacao": {
            hero: {
              badge: "Licenças & Implementação",
              title: "Licenças Bitrix24 com Benefícios Exclusivos",
              description: "Orientação especializada na escolha do plano ideal",
              image: "/dashboard-crm-gestao.jpg",
              cta1: "Solicitar Proposta",
              cta1Link: "/contato",
              cta2: "Ver Planos Disponíveis",
              cta2Link: "/bitrix24",
            },
            benefits: {
              title: "Benefícios Exclusivos Parceiro Gold",
              subtitle: "Vantagens que só um Parceiro Gold pode oferecer",
              items: [
                {
                  icon: "award",
                  title: "Descontos Exclusivos",
                  description: "Até 30% de desconto",
                  features: ["Apps premium", "Integrações avançadas", "Funcionalidades exclusivas"],
                },
                {
                  icon: "headphones",
                  title: "Suporte Prioritário",
                  description: "Chat dedicado",
                  features: ["24/7 português", "Consultor dedicado", "Resolução prioritária"],
                },
                {
                  icon: "users",
                  title: "Comunidade Exclusiva",
                  description: "Networking e conteúdo premium",
                  features: ["Webinars exclusivos", "Networking", "Materiais premium"],
                },
              ],
            },
            plans: {
              title: "Planos Bitrix24",
              subtitle: "Escolha o plano ideal",
              items: [
                {
                  id: "plan-free",
                  name: "Gratuito",
                  price: "R$ 0",
                  period: "Para começar",
                  users: "Até 5 usuários",
                  storage: "5GB",
                  features: ["CRM básico", "Tarefas", "Projetos simples"],
                  popular: false,
                  buttonText: "Começar Grátis",
                  buttonLink: "/contato",
                },
                {
                  id: "plan-basic",
                  name: "Básico",
                  price: "R$ 49",
                  period: "Por usuário/mês",
                  users: "Usuários ilimitados",
                  storage: "24GB",
                  features: ["CRM completo", "E-mail marketing", "Automações básicas"],
                  popular: false,
                  buttonText: "Escolher Plano",
                  buttonLink: "/contato",
                },
                {
                  id: "plan-standard",
                  name: "Standard",
                  price: "R$ 99",
                  period: "Por usuário/mês",
                  users: "Usuários ilimitados",
                  storage: "100GB",
                  features: ["Automações avançadas", "Relatórios premium", "Integrações"],
                  popular: true,
                  buttonText: "Escolher Plano",
                  buttonLink: "/contato",
                },
                {
                  id: "plan-professional",
                  name: "Professional",
                  price: "R$ 199",
                  period: "Por usuário/mês",
                  users: "Usuários ilimitados",
                  storage: "1TB",
                  features: ["Tudo premium", "Suporte prioritário", "Recursos exclusivos"],
                  popular: false,
                  buttonText: "Escolher Plano",
                  buttonLink: "/contato",
                },
              ],
            },
            process: {
              title: "Processo de Implementação",
              subtitle: "Metodologia comprovada para garantir sucesso",
              steps: [
                {
                  number: 1,
                  title: "Análise & Planejamento",
                  description: "Mapeamento dos processos atuais",
                },
                {
                  number: 2,
                  title: "Configuração",
                  description: "Setup personalizado do Bitrix24",
                },
                {
                  number: 3,
                  title: "Treinamento",
                  description: "Capacitação completa da equipe",
                },
                {
                  number: 4,
                  title: "Go-Live & Suporte",
                  description: "Acompanhamento em produção",
                },
              ],
            },
            cta: {
              title: "Pronto para Começar?",
              description: "Solicite uma proposta personalizada",
              button1: "Solicitar Proposta",
              button1Link: "/contato",
              button2: "Falar com Especialista",
              button2Link: "/contato",
            },
          },

          consultoria: {
            hero: {
              badge: "Consultoria Especializada",
              title: "Consultoria Dedicada para Máximo Resultado",
              description: "Cada cliente conta com um consultor dedicado",
              image: "/placeholder.svg?height=500&width=600",
              stats: [
                { value: "95%", label: "Taxa de Adoção" },
                { value: "40%", label: "Aumento Produtividade" },
              ],
              cta1: "Agendar Consultoria",
              cta1Link: "/contato",
              cta2: "Conhecer Metodologia",
              cta2Link: "#metodologia",
            },
            team: {
              title: "Seu Consultor Dedicado",
              subtitle: "Profissionais certificados",
              members: [
                {
                  id: "consultant-1",
                  name: "Ana Silva",
                  role: "Consultora Sênior Bitrix24",
                  badge1: "Certificada Gold",
                  badge2: "5+ Anos Exp.",
                  image: "/placeholder.svg?height=120&width=120",
                },
                {
                  id: "consultant-2",
                  name: "Carlos Santos",
                  role: "Especialista em Automação",
                  badge1: "Expert IA",
                  badge2: "7+ Anos Exp.",
                  image: "/placeholder.svg?height=120&width=120",
                },
                {
                  id: "consultant-3",
                  name: "Marina Costa",
                  role: "Consultora CRM & Vendas",
                  badge1: "CRM Expert",
                  badge2: "6+ Anos Exp.",
                  image: "/placeholder.svg?height=120&width=120",
                },
                {
                  id: "consultant-4",
                  name: "Roberto Lima",
                  role: "Especialista Integrações",
                  badge1: "API Master",
                  badge2: "8+ Anos Exp.",
                  image: "/placeholder.svg?height=120&width=120",
                },
              ],
            },
            cta: {
              title: "Transforme Sua Gestão",
              description: "Agende uma consultoria gratuita",
              button1: "Agendar Consultoria Gratuita",
              button1Link: "/contato",
              button2: "Conhecer Metodologia",
              button2Link: "#metodologia",
            },
          },

          automacao: {
            hero: {
              badge: "Automação & IA",
              title: "Crie Chatbots Robustos com IA Poderosa",
              description: "Automatize processos internos",
              image: "/placeholder.svg?height=500&width=600",
              stats: [
                { value: "80%", label: "Redução Tempo" },
                { value: "24/7", label: "Disponibilidade" },
              ],
              cta1: "Ver Demonstração",
              cta1Link: "/contato",
              cta2: "Criar Meu Chatbot",
              cta2Link: "/contato",
            },
            roiCalculator: {
              title: "Calculadora de ROI",
              subtitle: "Quanto sua empresa pode economizar",
              scenario: {
                employees: 10,
                hoursPerDay: 3,
                costPerHour: 25,
                monthlySavings: 18750,
                yearlySavings: 225000,
                roi: "400%",
              },
            },
            cta: {
              title: "Automatize Seus Processos",
              description: "Agende uma demonstração",
              button1: "Ver Demonstração",
              button1Link: "/contato",
              button2: "Criar Meu Bot",
              button2Link: "/contato",
            },
          },

          integracoes: {
            hero: {
              badge: "Integrações Avançadas",
              title: "Integramos Todos os Seus Sistemas",
              description: "Conectamos ERP, e-commerce, WhatsApp",
              image: "/placeholder.svg?height=500&width=600",
              stats: [
                { value: "200+", label: "Integrações" },
                { value: "100%", label: "Sincronização" },
              ],
              cta1: "Ver Integrações",
              cta1Link: "/contato",
              cta2: "Solicitar Integração",
              cta2Link: "/contato",
            },
            categories: {
              title: "Categorias de Integração",
              subtitle: "Conecte seus sistemas favoritos",
              items: [
                {
                  id: "cat-1",
                  icon: "message-square",
                  title: "Comunicação",
                  description: "WhatsApp, telefonia, e-mail",
                  items: ["WhatsApp Business", "Telefonia VoIP", "E-mail marketing", "Chat ao vivo"],
                },
                {
                  id: "cat-2",
                  icon: "shopping-cart",
                  title: "E-commerce",
                  description: "Lojas e marketplaces",
                  items: ["WooCommerce", "Shopify", "Mercado Livre", "Magento"],
                },
                {
                  id: "cat-3",
                  icon: "database",
                  title: "ERP & Gestão",
                  description: "Sistemas empresariais",
                  items: ["TOTVS Protheus", "SAP", "Omie", "Bling"],
                },
                {
                  id: "cat-4",
                  icon: "credit-card",
                  title: "Pagamentos",
                  description: "Gateways de pagamento",
                  items: ["PagSeguro", "Asaas", "Stripe", "PayPal"],
                },
                {
                  id: "cat-5",
                  icon: "file-text",
                  title: "Documentos",
                  description: "Assinatura eletrônica",
                  items: ["Clicksign", "ZapSign", "DocuSign", "Adobe Sign"],
                },
                {
                  id: "cat-6",
                  icon: "zap",
                  title: "Marketing",
                  description: "Automação marketing",
                  items: ["RD Station", "HubSpot", "Mailchimp", "Google Analytics"],
                },
              ],
            },
            cta: {
              title: "Conecte Todos os Sistemas",
              description: "Solicite uma análise gratuita",
              button1: "Análise Gratuita",
              button1Link: "/contato",
              button2: "Ver Integrações",
              button2Link: "/contato",
            },
          },
        },

        // BITRIX24 PAGE
        bitrix24: {
          hero: {
            badge: "Plataforma Completa",
            title: "Bitrix24: Mais que um CRM",
            description: "Plataforma completa de gestão empresarial",
            image: "/placeholder.svg?height=500&width=600",
            stats: [
              { value: "15M+", label: "Empresas no Mundo" },
              { value: "35+", label: "Ferramentas" },
            ],
            cta1: "Teste Grátis",
            cta1Link: "/contato",
            cta2: "Ver Demonstração",
            cta2Link: "/contato",
          },
          mainFeatures: {
            title: "Tudo que Sua Empresa Precisa",
            subtitle: "Uma plataforma, infinitas possibilidades",
            items: [
              {
                id: "feat-1",
                icon: "users",
                title: "CRM Avançado",
                description: "Gestão completa de clientes",
                features: ["Pipeline visual", "Automação marketing", "Relatórios", "Telefonia"],
              },
              {
                id: "feat-2",
                icon: "bar-chart-3",
                title: "Gestão de Projetos",
                description: "Kanban e Gantt",
                features: ["Quadros Kanban", "Gráficos Gantt", "Tempo", "Produtividade"],
              },
              {
                id: "feat-3",
                icon: "message-square",
                title: "Comunicação Unificada",
                description: "Chat e videoconferência",
                features: ["Chat", "Vídeo HD", "VoIP", "Calendário"],
              },
              {
                id: "feat-4",
                icon: "file-text",
                title: "Intranet Social",
                description: "Colaboração e documentos",
                features: ["Feed", "Grupos", "Documentos", "Wiki"],
              },
              {
                id: "feat-5",
                icon: "globe",
                title: "Sites & E-commerce",
                description: "Criador de sites",
                features: ["Drag & drop", "Loja online", "Landing pages", "SEO"],
              },
              {
                id: "feat-6",
                icon: "zap",
                title: "Automação & IA",
                description: "Fluxos e chatbots",
                features: ["Designer", "Chatbots", "Triggers", "Preditiva"],
              },
            ],
          },
          benefits: {
            title: "Por que Escolher Bitrix24?",
            subtitle: "Vantagens que fazem diferença",
            items: [
              {
                id: "ben-1",
                icon: "cloud",
                title: "100% na Nuvem",
                description: "Acesse de qualquer lugar, segurança e backup",
              },
              {
                id: "ben-2",
                icon: "smartphone",
                title: "Apps Mobile",
                description: "iOS e Android com todas as funcionalidades",
              },
              {
                id: "ben-3",
                icon: "shield",
                title: "Segurança Total",
                description: "Criptografia e conformidade LGPD",
              },
              {
                id: "ben-4",
                icon: "users",
                title: "Usuários Ilimitados",
                description: "Sem custos adicionais nos planos pagos",
              },
            ],
          },
          plans: {
            title: "Planos para Todos",
            subtitle: "Escolha o ideal",
            items: [
              {
                id: "bplan-1",
                name: "Gratuito",
                price: "R$ 0",
                period: "Para sempre",
                features: ["5 usuários", "5GB storage", "CRM básico", "Tarefas"],
                popular: false,
                buttonText: "Começar",
                buttonLink: "/contato",
              },
              {
                id: "bplan-2",
                name: "Básico",
                price: "R$ 49",
                period: "Por usuário/mês",
                features: ["Ilimitados", "24GB storage", "CRM completo", "E-mail"],
                popular: false,
                buttonText: "Escolher",
                buttonLink: "/contato",
              },
              {
                id: "bplan-3",
                name: "Standard",
                price: "R$ 99",
                period: "Por usuário/mês",
                features: ["Tudo Básico", "100GB", "Automações avançadas", "Relatórios"],
                popular: true,
                buttonText: "Escolher",
                buttonLink: "/contato",
              },
              {
                id: "bplan-4",
                name: "Professional",
                price: "R$ 199",
                period: "Por usuário/mês",
                features: ["Tudo Standard", "1TB", "Premium", "Suporte VIP"],
                popular: false,
                buttonText: "Escolher",
                buttonLink: "/contato",
              },
            ],
          },
          cta: {
            title: "Comece Sua Transformação",
            description: "Teste 30 dias gratuitamente",
            button1: "Teste Grátis",
            button1Link: "/contato",
            button2: "Agendar Demo",
            button2Link: "/contato",
          },
        },

        "casos-sucesso": {
          hero: {
            badge: "Casos de Sucesso",
            title: "Resultados Reais de Empresas",
            description: "Empresas que alcançaram resultados extraordinários",
            stats: [
              { value: "800+", label: "Empresas Atendidas" },
              { value: "300%", label: "ROI Médio" },
              { value: "60%", label: "Produtividade" },
              { value: "99%", label: "Satisfação" },
            ],
          },
          featured: {
            id: "case-featured",
            title: "Caso em Destaque",
            company: "TechCorp Solutions",
            segment: "Empresa de tecnologia • 150 funcionários",
            challenge: "Problemas de comunicação, perda de leads, projetos atrasados",
            solution: [
              "CRM avançado completo",
              "Automação de vendas",
              "Comunicação unificada",
              "Gestão ágil de projetos",
            ],
            metrics: [
              { value: "40%", label: "Aumento Produtividade" },
              { value: "250%", label: "ROI em 12 meses" },
            ],
            cta: "Ver Todos os Cases",
            ctaLink: "/casos-sucesso",
          },
          cases: {
            title: "Mais Casos de Sucesso",
            subtitle: "Empresas diferentes, resultados consistentes",
            items: [
              {
                id: "case-1",
                company: "Indústria Moderna",
                segment: "Manufatura • 300 funcionários",
                challenge: "Falta de integração entre sistemas, controle de estoque inadequado",
                solution: "Implementação completa com ERP integrado ao Bitrix24",
                metrics: [
                  { label: "ROI em 12 meses", value: "300%" },
                  { label: "Redução de custos", value: "45%" },
                  { label: "Aumento vendas", value: "80%" },
                ],
                quote: "Automação revolucionou nossa operação",
                author: "Ana Costa",
                role: "Diretora de Operações",
              },
              {
                id: "case-2",
                company: "Varejo Plus",
                segment: "Varejo • 50 funcionários",
                challenge: "Lojas desconectadas, controle inadequado",
                solution: "Centralização em Bitrix24 com sincronização em tempo real",
                metrics: [
                  { label: "Controle estoque", value: "95%" },
                  { label: "Satisfação cliente", value: "98%" },
                  { label: "Tempo resposta", value: "-70%" },
                ],
                quote: "Todas as lojas em uma única plataforma",
                author: "Roberto Lima",
                role: "Gerente Geral",
              },
              {
                id: "case-3",
                company: "Consultoria Pro",
                segment: "Serviços • 25 funcionários",
                challenge: "Gestão comercial fraca, leads perdidos",
                solution: "CRM customizado com automação de follow-up",
                metrics: [
                  { label: "Conversão leads", value: "120%" },
                  { label: "Produtividade", value: "65%" },
                  { label: "Receita anual", value: "+150%" },
                ],
                quote: "Nunca mais perdemos um lead importante",
                author: "Mariana Santos",
                role: "Sócia-Diretora",
              },
            ],
          },
          summary: {
            title: "Resultados Consolidados",
            subtitle: "Métricas de sucesso dos clientes",
            metrics: [
              { icon: "trending-up", value: "300%", label: "ROI Médio" },
              { icon: "users", value: "60%", label: "Produtividade" },
              { icon: "dollar-sign", value: "45%", label: "Redução Custos" },
              { icon: "clock", value: "6", label: "Meses p/ ROI" },
            ],
          },
        },

        blog: {
          featured: {
            id: "post-featured",
            title: "IA Generativa no Bitrix24",
            slug: "ia-generativa-bitrix24",
            author: "Ana Costa",
            date: "15 Jan 2024",
            readTime: "8 min",
            category: "Automação",
            description: "Como implementar automações inteligentes",
            image: "/placeholder.svg?height=400&width=600",
            content: "Conteúdo do artigo em destaque...",
            metaTitle: "IA Generativa no Bitrix24",
            metaDescription: "Saiba como usar IA para automatizar 80% dos processos",
            metaKeywords: "IA, automação, Bitrix24",
          },
          posts: [
            {
              id: "post-1",
              title: "10 Automações de CRM",
              slug: "10-automacoes-crm",
              author: "Carlos Silva",
              date: "12 Jan 2024",
              readTime: "5 min",
              category: "CRM",
              description: "Automações essenciais para vendedores",
              image: "/placeholder.svg?height=200&width=400",
              content: "Conteúdo do post...",
              metaTitle: "10 Automações de CRM para Vendedores",
              metaDescription: "Descubra as automações mais eficazes",
              metaKeywords: "CRM, automações, vendas",
            },
            {
              id: "post-2",
              title: "Configurar Chatbots",
              slug: "configurar-chatbots-bitrix24",
              author: "Marina Santos",
              date: "10 Jan 2024",
              readTime: "12 min",
              category: "Tutorial",
              description: "Tutorial completo para criar chatbots",
              image: "/placeholder.svg?height=200&width=400",
              content: "Passo a passo para criar seu primeiro chatbot...",
              metaTitle: "Como Configurar Chatbots no Bitrix24",
              metaDescription: "Tutorial passo a passo",
              metaKeywords: "chatbot, tutorial, Bitrix24",
            },
            {
              id: "post-3",
              title: "ROI em Transformação Digital",
              slug: "roi-transformacao-digital",
              author: "Roberto Lima",
              date: "08 Jan 2024",
              readTime: "7 min",
              category: "Estratégia",
              description: "Métricas essenciais",
              image: "/placeholder.svg?height=200&width=400",
              content: "Como medir o ROI de projetos digitais...",
              metaTitle: "ROI em Transformação Digital",
              metaDescription: "Métricas essenciais para avaliar",
              metaKeywords: "ROI, transformação digital, métricas",
            },
            {
              id: "post-4",
              title: "WhatsApp com Bitrix24",
              slug: "whatsapp-bitrix24-guia",
              author: "Ana Costa",
              date: "05 Jan 2024",
              readTime: "10 min",
              category: "Integração",
              description: "Guia completo de integração",
              image: "/placeholder.svg?height=200&width=400",
              content: "Passo a passo para integrar WhatsApp...",
              metaTitle: "Integrando WhatsApp com Bitrix24",
              metaDescription: "Guia completo de integração",
              metaKeywords: "WhatsApp, integração, Bitrix24",
            },
            {
              id: "post-5",
              title: "Startup 300% em Vendas",
              slug: "startup-300-percent-vendas",
              author: "Ricardo Silva",
              date: "03 Jan 2024",
              readTime: "6 min",
              category: "Caso de Uso",
              description: "Case real de startup",
              image: "/placeholder.svg?height=200&width=400",
              content: "Como uma startup aumentou 300%...",
              metaTitle: "Startup Aumentou 300% em Vendas",
              metaDescription: "Case real de sucesso",
              metaKeywords: "startup, case, vendas",
            },
          ],
        },

        // SOBRE
        sobre: {
          hero: {
            badge: "Nossa História",
            title: "Transformando Empresas há Mais de 5 Anos",
            description: "Especialistas em digitalização empresarial",
          },
          story: {
            title: "Nossa Jornada",
            description1: "Visão de democratizar acesso a tecnologias",
            description2: "Parceiros Gold Bitrix24 desde 2019",
            founding: "2019",
            stats: [
              { value: "800+", label: "Empresas Transformadas" },
              { value: "5000+", label: "Usuários Treinados" },
              { value: "99%", label: "Satisfação Cliente" },
              { value: "24/7", label: "Suporte" },
            ],
          },
          values: {
            title: "Nossos Valores",
            subtitle: "Princípios que guiam nossa atuação",
            items: [
              {
                icon: "target",
                title: "Missão",
                description: "Democratizar acesso a tecnologias avançadas",
              },
              {
                icon: "zap",
                title: "Visão",
                description: "Referência em transformação digital",
              },
              {
                icon: "heart",
                title: "Valores",
                description: "Excelência, Transparência, Inovação",
              },
            ],
          },
          cta: {
            title: "Faça Parte da Nossa História",
            description: "Junte-se a centenas de empresas",
            button1: "Falar com Nossa Equipe",
            button1Link: "/contato",
            button2: "Ver Casos de Sucesso",
            button2Link: "/casos-sucesso",
          },
        },

        // FOOTER
        footer: {
          companyDescription: "Transformando empresas com Bitrix24",
          phone: "(11) 9999-9999",
          email: "contato@growth360.com.br",
          address: "São Paulo, SP",
          copyright: "© 2025 Growth 360. Todos os direitos reservados.",
        },
      }
      cmsStorage.setContent(defaultContent)
    }
  },

  // ... existing methods unchanged ...
  getContent: (): CMSContent | null => {
    if (typeof window === "undefined") return null
    const data = localStorage.getItem(CMS_KEY)
    return data ? JSON.parse(data) : null
  },

  setContent: (content: CMSContent) => {
    if (typeof window === "undefined") return
    localStorage.setItem(CMS_KEY, JSON.stringify(content))
  },

  getSection: (section: string): any => {
    const content = cmsStorage.getContent()
    return content?.[section] || null
  },

  updateSection: (section: string, data: any) => {
    const content = cmsStorage.getContent() || {}
    content[section] = data
    cmsStorage.setContent(content)
  },

  updateValue: (path: string, value: any) => {
    const content = cmsStorage.getContent() || {}
    const keys = path.split(".")
    let current = content

    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) current[keys[i]] = {}
      current = current[keys[i]]
    }

    current[keys[keys.length - 1]] = value
    cmsStorage.setContent(content)
  },

  getValue: (path: string): any => {
    const content = cmsStorage.getContent()
    const keys = path.split(".")
    let current = content

    for (const key of keys) {
      if (current?.[key]) {
        current = current[key]
      } else {
        return null
      }
    }

    return current
  },
}

export const authStorage = {
  login: (email: string, password: string): boolean => {
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      if (typeof window === "undefined") return false
      localStorage.setItem(
        ADMIN_KEY,
        JSON.stringify({
          email,
          loginTime: new Date().toISOString(),
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        }),
      )
      return true
    }
    return false
  },

  isLoggedIn: (): boolean => {
    if (typeof window === "undefined") return false
    const session = localStorage.getItem(ADMIN_KEY)
    if (!session) return false

    try {
      const data = JSON.parse(session)
      const expiresAt = new Date(data.expiresAt)
      if (expiresAt < new Date()) {
        localStorage.removeItem(ADMIN_KEY)
        return false
      }
      return true
    } catch {
      return false
    }
  },

  logout: () => {
    if (typeof window === "undefined") return
    localStorage.removeItem(ADMIN_KEY)
  },

  getEmail: (): string | null => {
    if (typeof window === "undefined") return null
    const session = localStorage.getItem(ADMIN_KEY)
    if (!session) return null

    try {
      const data = JSON.parse(session)
      return data.email
    } catch {
      return null
    }
  },
}
