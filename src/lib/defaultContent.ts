import { SiteContent } from "./types";

export const defaultSiteContent: SiteContent = {
  hero: {
    badge: "✨ Sites de Alta Performance com Painel Próprio",
    titleLine1: "Criamos sites que",
    titleHighlight: "convertem visitantes",
    titleLine2: "em clientes reais e fiéis.",
    subtitle:
      "Desenvolvemos plataformas web de alto padrão com design futurista, carregamento ultrarrápido em menos de 1 segundo e um painel de controle exclusivo para você atualizar fotos e textos sem depender de ninguém.",
    ctaPrimaryText: "Falar no WhatsApp",
    ctaSecondaryText: "Conhecer Nossos Planos",
    heroMockupUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    floatingCard1Metric: "+99.8%",
    floatingCard1Label: "Score Lighthouse & Google SEO",
    floatingCard2Metric: "0.4s",
    floatingCard2Label: "Tempo de Resposta Ultrarrápido",
  },
  contact: {
    whatsappNumber: "5583999520137",
    whatsappDisplay: "(83) 99952-0137",
    defaultMessage:
      "Olá! Gostaria de solicitar um orçamento para meu site com a StudioWeb.",
    email: "contato@studioweb.com.br",
    location: "João Pessoa, PB • Atendimento Nacional e Internacional",
    workingHours: "Segunda a Sexta: 08:00 às 19:00 | Sábado: 09:00 às 14:00",
  },
  metrics: [
    {
      id: "metric-1",
      value: "99.8%",
      label: "Performance Google PageSpeed",
      sublabel: "Carregamento instantâneo que rankeia no topo",
      iconName: "Zap",
    },
    {
      id: "metric-2",
      value: "+140",
      label: "Sites e LPs Entregues",
      sublabel: "Com taxa de aprovação máxima de clientes",
      iconName: "Globe",
    },
    {
      id: "metric-3",
      value: "<0.6s",
      label: "Tempo Médio de Carregamento",
      sublabel: "Mais rápido que 98% dos concorrentes",
      iconName: "Gauge",
    },
    {
      id: "metric-4",
      value: "100%",
      label: "Autonomia do Cliente",
      sublabel: "Painel próprio sem cobrança de mensalidade surpresa",
      iconName: "ShieldCheck",
    },
  ],
  services: [
    {
      id: "landing-page",
      title: "Landing Page de Alta Conversão",
      badge: "Mais Procurado",
      isPopular: true,
      tagline: "Desenvolvida exclusivamente para campanhas no Google Ads e Meta Ads",
      description:
        "Estruturada estrategicamente com gatilhos mentais, design magnético e carregamento sub-segundo para transformar cada clique em contato direto no seu WhatsApp.",
      price: "R$ 1.490",
      period: "pagamento único (ou até 12x)",
      deliveryTime: "Entrega em 5 a 7 dias úteis",
      idealFor: "Lançamentos, prestadores de serviços, clínicas, advogados e infoprodutos",
      features: [
        "Copywriting persuasivo e estrutura de alta conversão",
        "Integração direta com WhatsApp e Pixel de Rastreamento (Google/Meta)",
        "Design 100% responsivo otimizado para celulares",
        "Velocidade máxima pontuação 95-100 no Lighthouse",
        "Formulário com envio de leads para e-mail/CRM",
        "Configuração de domínio e hospedagem de alta velocidade",
        "Painel administrativo para editar textos e fotos",
        "Certificado de segurança SSL gratuito vitalício",
      ],
    },
    {
      id: "institucional",
      title: "Site Institucional com Painel",
      badge: "Mais Completo",
      isPopular: false,
      tagline: "Autoridade inabalável para empresas que desejam liderar seu mercado",
      description:
        "O ecossistema completo para a sua marca: múltiplas páginas (Quem Somos, Serviços, Diferenciais, Blog/Notícias e Contato) com um painel exclusivo para você ter controle total.",
      price: "R$ 2.890",
      period: "pagamento único (ou até 12x)",
      deliveryTime: "Entrega em 10 a 15 dias úteis",
      idealFor: "Empresas consolidadas, indústrias, construtoras, escritórios e agências",
      features: [
        "Até 6 páginas personalizadas e exclusivas",
        "Painel de controle interno (/admin) sob medida",
        "Autonomia para trocar fotos, textos e novidades",
        "SEO On-Page avançado para indexação nas buscas do Google",
        "Estrutura com Blog ou Área de Artigos",
        "Design com Dark Mode e efeitos visuais premium",
        "Treinamento em vídeo para uso do painel",
        "Suporte prioritário via WhatsApp durante 60 dias",
      ],
    },
    {
      id: "catalogo",
      title: "Catálogo Online & Portfólio",
      badge: "Alta Demanda",
      isPopular: false,
      tagline: "Apresente seus produtos e trabalhos como em uma galeria internacional",
      description:
        "A vitrine digital ideal para exibir seus produtos com fotos em alta resolução, descrições detalhadas e botão direto de 'Pedir Orçamento no WhatsApp' para cada item.",
      price: "R$ 2.190",
      period: "pagamento único (ou até 12x)",
      deliveryTime: "Entrega em 7 a 12 dias úteis",
      idealFor: "Lojas de móveis, distribuidoras, decoradores, fotógrafos e fabricantes",
      features: [
        "Organização por categorias e filtros inteligentes",
        "Botão 'Orçar este item no WhatsApp' em cada produto",
        "Galeria de fotos em alta definição com zoom",
        "Painel intuitivo para cadastrar novos produtos e preços",
        "Sem taxas por transação nem porcentagem sobre vendas",
        "Design imersivo focado na estética do produto",
        "Otimizado para compartilhamento nas redes sociais",
        "Indexação automática de itens no Google Imagens",
      ],
    },
  ],
  technicalFeatures: [
    {
      id: "tech-1",
      title: "Next.js & React Moderno",
      description:
        "Diferente do WordPress que carrega dezenas de plugins pesados e lentos, nós codificamos sob medida com a tecnologia utilizada por gigantes como Nike, Netflix e TikTok.",
      iconName: "Cpu",
      tag: "Tecnologia de Ponta",
    },
    {
      id: "tech-2",
      title: "SEO Técnico Nativo",
      description:
        "Tags semânticas, dados estruturados (Schema.org), Open Graph para redes sociais e sitemap automático para o seu site nascer amigável aos algoritmos do Google.",
      iconName: "Search",
      tag: "Google Rank #1",
    },
    {
      id: "tech-3",
      title: "Painel Próprio Sem Complicação",
      description:
        "Nada de telas cheias de opções complexas que quebram o layout. O seu painel é limpo, direto ao ponto e permite alterar banners, textos e telefones em 2 cliques.",
      iconName: "Sliders",
      tag: "Autonomia 100%",
    },
    {
      id: "tech-4",
      title: "Infraestrutura Global Serverless",
      description:
        "Hospedagem em rede CDN distribuída mundialmente com proteção DDoS, 99.99% de uptime e custo zero de servidores compartilhados instáveis.",
      iconName: "CloudLightning",
      tag: "Uptime 99.99%",
    },
    {
      id: "tech-5",
      title: "Design Responsivo Fluido",
      description:
        "Cada pixel é adaptado milimetricamente para iPhone, Android, tablets e desktops de 4K, garantindo experiência de usuário sem engasgos.",
      iconName: "Smartphone",
      tag: "Mobile-First",
    },
    {
      id: "tech-6",
      title: "Segurança de Nível Bancário",
      description:
        "Sem vulnerabilidades clássicas de plugins desatualizados. Código estático protegido contra injeções e invasões com certificado SSL ativo.",
      iconName: "Lock",
      tag: "Zero Vulnerabilidade",
    },
  ],
  adminDemo: {
    badge: "Controle Total nas Suas Mãos",
    title: "Esqueça a dependência de desenvolvedores para trocar uma frase ou telefone.",
    subtitle:
      "Com a StudioWeb, você recebe o acesso ao seu próprio painel administrativo. Uma interface limpa onde você digita o que quer mudar, clica em Salvar e o site atualiza na mesma hora.",
    features: [
      {
        title: "Edição Instantânea de Textos",
        description: "Atualize slogans, promoções, preços e descrições quando quiser.",
        iconName: "FileEdit",
      },
      {
        title: "Gerenciamento de Fotos e Banners",
        description: "Substitua fotos de projetos e banners com pré-visualização imediata.",
        iconName: "Image",
      },
      {
        title: "Atualização de WhatsApp e Telefones",
        description: "Mudou de número ou de atendente? Atualize o botão do WhatsApp em 10 segundos.",
        iconName: "MessageCircle",
      },
      {
        title: "Segurança com Login e Senha",
        description: "Apenas você e sua equipe autorizada têm acesso à área de controle restrita.",
        iconName: "Key",
      },
    ],
  },
  cases: [
    {
      id: "case-1",
      title: "Nexus Engenharia & Obras",
      category: "Site Institucional Corporativo",
      result: "+210% em pedidos de orçamento",
      description:
        "Plataforma completa com catálogo de empreendimentos, carregamento em 0.5s e painel para cadastro de novas obras.",
      imageUrl:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "case-2",
      title: "Dra. Mariana Vasconcelos",
      category: "Landing Page Odontologia & Estética",
      result: "Taxa de conversão de 14.8% no Google Ads",
      description:
        "Design ultra elegante, integração com agendamento via WhatsApp e prova social com fotos antes/depois de pacientes.",
      imageUrl:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "case-3",
      title: "Lumina Móveis & Interiores",
      category: "Catálogo Digital com WhatsApp",
      result: "+R$ 180k em vendas geradas via catálogo",
      description:
        "Vitrine digital com filtros inteligentes de ambiente e botão direto de orçamento para a equipe de vendas.",
      imageUrl:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
    },
  ],
  testimonials: [
    {
      id: "dep-1",
      name: "Rodrigo Mendonça",
      role: "Diretor Comercial",
      company: "Mendonça & Associados Advocacia",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      content:
        "O site antigo da nossa firma demorava quase 8 segundos para abrir e perdíamos clientes toda semana. A StudioWeb refez tudo em Next.js com um design surreal de bonito. Nossa taxa de conversão mais que dobrou no primeiro mês!",
      metricHighlight: "Conversão dobrou no 1º mês",
      visible: true,
    },
    {
      id: "dep-2",
      name: "Camila Guimarães",
      role: "Fundadora",
      company: "Camila Jóias e Acessórios",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      content:
        "O melhor de tudo é o painel administrativo. Não preciso mandar mensagem para ninguém quando quero trocar um banner ou cadastrar uma peça nova no catálogo. É muito rápido e fácil de mexer. Recomendo de olhos fechados!",
      metricHighlight: "Autonomia 100% no dia a dia",
      visible: true,
    },
    {
      id: "dep-3",
      name: "Lucas Alencar",
      role: "Head de Marketing",
      company: "Solaris Energia Solar",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      content:
        "Excelente atendimento e pontualidade na entrega. A Landing Page alcançou nota 100 no Google PageSpeed e nossos custos por lead no Google Ads caíram quase pela metade graças à velocidade do site.",
      metricHighlight: "Custo por lead caiu 42%",
      visible: true,
    },
  ],
  faqs: [
    {
      id: "faq-1",
      question: "Quanto tempo leva para meu site ficar pronto?",
      answer:
        "O prazo médio para uma Landing Page de Alta Conversão é de 5 a 7 dias úteis. Para sites institucionais completos ou catálogos online, o prazo varia entre 10 e 15 dias úteis. Trabalhamos com cronograma rigoroso e atualizações frequentes durante o processo.",
      category: "Prazos",
    },
    {
      id: "faq-2",
      question: "Terei que pagar mensalidade para manter o site no ar?",
      answer:
        "Não! O desenvolvimento do site é taxa única. A infraestrutura moderna que utilizamos (Next.js em servidores CDN globais) possui planos gratuitos generosos que atendem com excelência a grande maioria dos sites de empresas. O único custo anual recorrente que você terá é o seu domínio (ex: seunome.com.br, cerca de R$ 40/ano no Registro.br).",
      category: "Custos",
    },
    {
      id: "faq-3",
      question: "Eu mesmo consigo trocar fotos, textos e o número do WhatsApp?",
      answer:
        "Sim! Essa é uma das principais marcas registradas da StudioWeb. Entregamos seu site com um painel administrativo exclusivo (/admin), simples e protegido por senha. Você altera títulos, frases, telefones e imagens em instantes sem risco de desconfigurar o design.",
      category: "Painel & Autonomia",
    },
    {
      id: "faq-4",
      question: "O site já vem adaptado para celulares e otimizado para o Google (SEO)?",
      answer:
        "Com certeza! Desenvolvemos com metodologia Mobile-First, garantindo fluidez e encaixe perfeito em qualquer tamanho de tela. Além disso, aplicamos todas as boas práticas de SEO técnico (meta tags, carregamento ultrarrápido, compressão de imagens de última geração e dados estruturados) para que seu site tenha vantagem competitiva nas buscas.",
      category: "Tecnologia",
    },
    {
      id: "faq-5",
      question: "Como funciona o suporte após a entrega do site?",
      answer:
        "Você terá acompanhamento direto pelo nosso WhatsApp oficial durante 60 dias para tirar quaisquer dúvidas, além de vídeos tutoriais gravados sob medida mostrando como gerenciar seu painel. E mesmo após esse período, continuamos à disposição para consultorias e novos desenvolvimentos.",
      category: "Suporte",
    },
    {
      id: "faq-6",
      question: "Quais são as formas de pagamento disponíveis?",
      answer:
        "Facilitamos o pagamento em até 12x no cartão de crédito ou com desconto especial à vista via PIX (sendo 50% de entrada no início do projeto e 50% após aprovação final e publicação oficial). Emitimos nota fiscal para todos os serviços.",
      category: "Pagamento",
    },
  ],
};
