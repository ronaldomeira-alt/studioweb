import { SiteContent } from "./types";

export const defaultSiteContent: SiteContent = {
  hero: {
    badge: "StudioWeb • Design de Precisão",
    titleLine1: "O site que define",
    titleHighlight: "a sua marca.",
    titleLine2: "Rápido. Elegante. Impecável.",
    subtitle:
      "Criamos a presença digital da sua empresa com design sob medida, abertura imediata e um painel exclusivo que você domina em minutos.",
    ctaPrimaryText: "Falar no WhatsApp",
    ctaSecondaryText: "Explorar Modelos",
    heroMockupUrl:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    floatingCard1Metric: "0.5s",
    floatingCard1Label: "Abertura instantânea",
    floatingCard2Metric: "+140",
    floatingCard2Label: "Marcas transformadas",
  },
  contact: {
    whatsappNumber: "5583999520137",
    whatsappDisplay: "(83) 99952-0137",
    defaultMessage:
      "Olá! Gostaria de conversar sobre a criação de um site para a minha empresa com a StudioWeb.",
    email: "contato@studioweb.com.br",
    location: "João Pessoa, PB • Atendimento Nacional",
    workingHours: "Segunda a Sexta: 08:00 às 19:00 | Sábado: 09:00 às 14:00",
  },
  metrics: [
    {
      id: "metric-1",
      value: "140",
      label: "Empresas Atendidas",
      sublabel: "Em todo o Brasil",
      iconName: "CheckCircle",
    },
    {
      id: "metric-2",
      value: "0.5",
      label: "Segundos de Resposta",
      sublabel: "Abertura instantânea",
      iconName: "Zap",
    },
    {
      id: "metric-3",
      value: "100",
      label: "% de Autonomia",
      sublabel: "Painel próprio incluso",
      iconName: "ShieldCheck",
    },
    {
      id: "metric-4",
      value: "0",
      label: "Mensalidade de Plataforma",
      sublabel: "Pagamento único",
      iconName: "Smile",
    },
  ],
  services: [
    {
      id: "landing-page",
      title: "Landing Page",
      badge: "Conversão Direta",
      isPopular: true,
      tagline: "Uma página focada em transformar visitantes em clientes no WhatsApp",
      description:
        "Estrutura limpa e persuasiva para campanhas de anúncios e serviços especializados. Direta ao ponto, rápida e adaptada para celular.",
      price: "R$ 1.490",
      period: "pagamento único (ou até 12x)",
      deliveryTime: "Entrega em 5 a 7 dias úteis",
      idealFor: "Consultores, clínicas, advogados e serviços especializados",
      features: [
        "Design sob medida no padrão Apple",
        "Botão direto para o WhatsApp da sua equipe",
        "Abertura em menos de 1 segundo no celular",
        "Painel intuitivo para editar textos e fotos",
        "Configuração de domínio e hospedagem inclusas",
        "Suporte humano por 60 dias",
      ],
    },
    {
      id: "institucional",
      title: "Site Institucional",
      badge: "Autoridade Máxima",
      isPopular: false,
      tagline: "A casa oficial da sua empresa com todas as páginas necessárias",
      description:
        "Apresente sua história, diferenciais, equipe e projetos com elegância. O site que consolida a credibilidade da sua marca nas buscas do Google.",
      price: "R$ 2.890",
      period: "pagamento único (ou até 12x)",
      deliveryTime: "Entrega em 10 a 15 dias úteis",
      idealFor: "Empresas estabelecidas, escritórios, indústrias e construtoras",
      features: [
        "Até 6 páginas personalizadas (Quem Somos, Serviços, Contato, etc.)",
        "Painel administrativo próprio para novidades",
        "Área de blog e notícias para autoridade",
        "Otimização completa para o Google (SEO)",
        "Treinamento em vídeo para uso do painel",
        "Acompanhamento direto por 60 dias",
      ],
    },
    {
      id: "catalogo",
      title: "Catálogo Digital",
      badge: "Vitrine Visual",
      isPopular: false,
      tagline: "Vitrine elegante para apresentar produtos com fotos nítidas",
      description:
        "Seu cliente navega pelos seus produtos com prazer no celular e clica para pedir orçamento diretamente no WhatsApp da sua equipe.",
      price: "R$ 2.190",
      period: "pagamento único (ou até 12x)",
      deliveryTime: "Entrega em 7 a 12 dias úteis",
      idealFor: "Lojas de móveis, decoração, moda, distribuidores e joalherias",
      features: [
        "Galeria de fotos em alta definição",
        "Botão de pedido no WhatsApp em cada item",
        "Organização por categorias e filtros",
        "Painel simples para cadastrar novas peças",
        "Sem comissões sobre suas vendas",
        "Suporte e treinamento inclusos",
      ],
    },
  ],
  technicalFeatures: [
    {
      id: "feat-1",
      title: "Design de Precisão",
      description:
        "Cada espaçamento, cor e tipografia é desenhado com acabamento milimétrico. Sem exageros, sem poluição visual.",
      iconName: "Compass",
      tag: "Minimalismo",
    },
    {
      id: "feat-2",
      title: "Velocidade Extrema",
      description:
        "Construído com tecnologia de ponta para carregar instantaneamente, sem telas brancas ou engasgos.",
      iconName: "Zap",
      tag: "0.5s TTFB",
    },
    {
      id: "feat-3",
      title: "Autonomia Total",
      description:
        "Você mesmo altera frases, fotos e telefones quando quiser em seu próprio painel, em menos de 1 minuto.",
      iconName: "Key",
      tag: "Painel Próprio",
    },
    {
      id: "feat-4",
      title: "100% Celular",
      description:
        "Experiência tátil fluida projetada especialmente para o tamanho da tela do smartphone.",
      iconName: "Smartphone",
      tag: "Mobile First",
    },
    {
      id: "feat-5",
      title: "Zero Mensalidades",
      description:
        "Você investe uma única vez pelo desenvolvimento do seu site. Sem taxas de plataforma surpresa.",
      iconName: "CheckCircle",
      tag: "Pagamento Único",
    },
    {
      id: "feat-6",
      title: "Atendimento Humano",
      description:
        "Você fala direto com a gente pelo WhatsApp com paciência, atenção e agilidade.",
      iconName: "MessageCircle",
      tag: "Suporte VIP",
    },
  ],
  adminDemo: {
    badge: "Autonomia Real",
    title: "O seu painel. Simples como deve ser.",
    subtitle:
      "Altere textos, fotos e telefones quando quiser, do seu computador ou celular, sem precisar pedir ajuda a ninguém.",
    features: [
      {
        title: "Edição Instantânea",
        description: "Digite o novo texto, clique em salvar e o site atualiza na mesma hora.",
        iconName: "CheckCircle2",
      },
      {
        title: "Galeria de Fotos",
        description: "Atualize fotos de trabalhos e produtos com facilidade e pré-visualização.",
        iconName: "Image",
      },
      {
        title: "WhatsApp Sempre Ativo",
        description: "Mudou de atendente? Altere o número em segundos.",
        iconName: "Phone",
      },
      {
        title: "Segurança com Senha",
        description: "Apenas você e quem você autorizar tem a chave de acesso.",
        iconName: "Lock",
      },
    ],
  },
  cases: [
    {
      id: "case-1",
      title: "Nexus Engenharia",
      category: "Site Institucional",
      result: "Apresentação limpa de obras e empreendimentos",
      description: "Navegação fluida, fotos em alta resolução e canal direto de orçamento.",
      imageUrl:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "case-2",
      title: "Clínica Dra. Mariana",
      category: "Landing Page Médica",
      result: "Visual calmo que transmite segurança e acolhimento",
      description: "Projetada para agendamentos rápidos de consultas pelo WhatsApp.",
      imageUrl:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "case-3",
      title: "Lumina Móveis",
      category: "Catálogo Online",
      result: "Vitrine interativa de produtos para compras no celular",
      description: "Fotos nítidas de cada ambiente com botão de pedido direto.",
      imageUrl:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    },
  ],
  testimonials: [
    {
      id: "dep-1",
      name: "Rodrigo Mendonça",
      role: "Advogado",
      company: "Mendonça Advocacia",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      content:
        "O site ficou exatamente como imaginei: elegante, sóbrio e muito rápido. Nossos clientes elogiam a facilidade de encontrar tudo.",
      metricHighlight: "Elegância e pontualidade",
      visible: true,
    },
    {
      id: "dep-2",
      name: "Camila Guimarães",
      role: "Empresária",
      company: "Camila Semijoias",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      content:
        "O painel é muito fácil de usar. Eu mesma atualizo as peças novas da coleção em poucos minutos pelo meu celular.",
      metricHighlight: "Autonomia 100%",
      visible: true,
    },
    {
      id: "dep-3",
      name: "Lucas Alencar",
      role: "Diretor Comercial",
      company: "Solaris Energia",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      content:
        "Atendimento excelente e entrega antes do prazo. O site passa uma credibilidade gigante para quem pesquisa nossa empresa.",
      metricHighlight: "Credibilidade comprovada",
      visible: true,
    },
  ],
  faqs: [
    {
      id: "faq-1",
      question: "Preciso entender de tecnologia para ter meu site?",
      answer:
        "Não. Nós cuidamos de todo o processo técnico: registro de endereço, hospedagem de alta velocidade, design e adaptação para celular. Você só nos envia as informações e fotos da sua empresa.",
      category: "Dúvidas",
    },
    {
      id: "faq-2",
      question: "Como funciona para eu mesmo editar o site?",
      answer:
        "Entregamos seu site com um painel exclusivo (/admin). Basta acessar com sua senha e editar frases, telefones ou fotos com cliques simples, sem perigo de desconfigurar nada.",
      category: "Painel",
    },
    {
      id: "faq-3",
      question: "Em quanto tempo meu site fica pronto?",
      answer:
        "Landing Pages são entregues em 5 a 7 dias úteis. Sites institucionais completos entre 10 e 15 dias úteis.",
      category: "Prazos",
    },
    {
      id: "faq-4",
      question: "Terei que pagar mensalidade para a StudioWeb?",
      answer:
        "Não. O desenvolvimento é taxa única. O único custo anual externo padrão é o registro do seu domínio oficial (.com.br, cerca de R$ 40/ano no Registro.br).",
      category: "Custos",
    },
    {
      id: "faq-5",
      question: "Como funciona o suporte após a entrega?",
      answer:
        "Você terá 60 dias de acompanhamento direto pelo nosso WhatsApp oficial para tirar dúvidas, além de vídeos tutoriais mostrando como usar seu painel.",
      category: "Suporte",
    },
    {
      id: "faq-6",
      question: "Como começamos o projeto?",
      answer:
        "Basta nos chamar no WhatsApp. Conversamos sobre sua empresa, tiramos suas dúvidas e iniciamos o desenvolvimento com pagamento facilitado.",
      category: "Início",
    },
  ],
};
