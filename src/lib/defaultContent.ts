import { SiteContent } from "./types";

export const defaultSiteContent: SiteContent = {
  hero: {
    badge: "✨ Criação de Sites Simples, Lindos e Sem Estresse",
    titleLine1: "O site que você sempre quis",
    titleHighlight: "para a sua empresa.",
    titleLine2: "Rápido, elegante e com suporte de verdade.",
    subtitle:
      "Sem termos difíceis, sem pegadinhas e sem mensalidades abusivas. Cuidamos de todo o design e da tecnologia para você ter orgulho da sua presença digital e atender novos clientes todos os dias no WhatsApp.",
    ctaPrimaryText: "Falar com a Gente no WhatsApp",
    ctaSecondaryText: "Ver Modelos e Preços",
    heroMockupUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    floatingCard1Metric: "+140",
    floatingCard1Label: "Clientes felizes e satisfeitos",
    floatingCard2Metric: "5 Dias",
    floatingCard2Label: "Prazo médio para o site no ar",
  },
  contact: {
    whatsappNumber: "5583999520137",
    whatsappDisplay: "(83) 99952-0137",
    defaultMessage:
      "Olá! Gostaria de tirar umas dúvidas e saber mais sobre a criação do meu site.",
    email: "contato@studioweb.com.br",
    location: "João Pessoa, PB • Atendimento para Todo o Brasil",
    workingHours: "Segunda a Sexta: 08:00 às 19:00 | Sábado: 09:00 às 14:00",
  },
  metrics: [
    {
      id: "metric-1",
      value: "140",
      label: "Empresas Atendidas",
      sublabel: "Com avaliações 5 estrelas e suporte próximo",
      iconName: "Smile",
    },
    {
      id: "metric-2",
      value: "5",
      label: "Dias Úteis",
      sublabel: "Prazo rápido para você começar a divulgar",
      iconName: "Clock",
    },
    {
      id: "metric-3",
      value: "100",
      label: "% de Liberdade",
      sublabel: "Você mesmo altera fotos e textos sem pagar a mais",
      iconName: "ShieldCheck",
    },
    {
      id: "metric-4",
      value: "0",
      label: "Mensalidades Ocultas",
      sublabel: "Você paga apenas uma vez pelo desenvolvimento",
      iconName: "CheckCircle",
    },
  ],
  services: [
    {
      id: "landing-page",
      title: "Landing Page Rápida",
      badge: "Mais Procurada",
      isPopular: true,
      tagline: "Uma página focada em transformar visitantes em mensagens no WhatsApp",
      description:
        "Ideal para quem quer divulgar serviços, clínicas ou produtos no Google e nas redes sociais. Tudo direto ao ponto, com fotos bonitas e botão de contato em destaque.",
      price: "R$ 1.490",
      period: "pagamento único (ou até 12x)",
      deliveryTime: "Pronta em 5 a 7 dias úteis",
      idealFor: "Médicos, advogados, consultores, prestadores de serviços e lançamentos",
      features: [
        "Visual leve, moderno e adaptado para celular",
        "Botão direto para o seu WhatsApp pessoal ou comercial",
        "Carregamento imediato sem travamentos",
        "Painel fácil para você mesmo trocar textos e fotos",
        "Formulário de contato seguro por e-mail",
        "Configuração completa de domínio e hospedagem inclusa",
        "Suporte carinhoso por 60 dias para tirar dúvidas",
      ],
    },
    {
      id: "institucional",
      title: "Site Completo da Empresa",
      badge: "Mais Tradicional",
      isPopular: false,
      tagline: "A casa oficial da sua marca na internet com todas as páginas necessárias",
      description:
        "Apresente a história da sua empresa, sua equipe, serviços prestados, galeria de trabalhos e depoimentos. Um site que passa segurança para quem pesquisa seu nome no Google.",
      price: "R$ 2.890",
      period: "pagamento único (ou até 12x)",
      deliveryTime: "Pronto em 10 a 15 dias úteis",
      idealFor: "Empresas em crescimento, escritórios, construtoras e indústrias",
      features: [
        "Até 6 páginas organizadas (Quem Somos, Serviços, Contato, etc.)",
        "Painel administrativo próprio para editar novidades",
        "Páginas de artigos e blog para você compartilhar dicas",
        "Visual limpo e agradável que gera confiança instantânea",
        "Otimizado para aparecer bem posicionado nas buscas do Google",
        "Vídeo tutorial gravado sob medida para o seu painel",
        "Acompanhamento direto no WhatsApp por 60 dias",
      ],
    },
    {
      id: "catalogo",
      title: "Catálogo Online de Produtos",
      badge: "Para Vendas",
      isPopular: false,
      tagline: "Uma vitrine charmosa para mostrar seus produtos com fotos nítidas",
      description:
        "Seus clientes folheiam seus produtos com prazer no celular. Cada item tem sua foto, descrição, preço sugerido e um botão para encomendar direto com você no WhatsApp.",
      price: "R$ 2.190",
      period: "pagamento único (ou até 12x)",
      deliveryTime: "Pronto em 7 a 12 dias úteis",
      idealFor: "Lojas de móveis, decoração, moda, distribuidoras e artesanato",
      features: [
        "Organização simples por categorias e filtros",
        "Botão 'Pedir no WhatsApp' em cada produto",
        "Galeria de fotos com boa iluminação e nitidez",
        "Painel prático para você adicionar novas peças e preços",
        "Sem cobrança de porcentagem sobre o que você vende",
        "Super fácil de mandar o link das peças para clientes",
        "Suporte completo e treinamento simples de uso",
      ],
    },
  ],
  technicalFeatures: [
    {
      id: "feat-1",
      title: "Simples de Navegar",
      description:
        "Sem telas confusas ou botões escondidos. Seu cliente encontra o que precisa em poucos segundos e já clica para falar com você.",
      iconName: "Compass",
      tag: "Fácil de Usar",
    },
    {
      id: "feat-2",
      title: "Lindo no Celular",
      description:
        "Mais de 90% dos seus clientes vão abrir o site no smartphone. Garantimos que tudo fique perfeitamente encaixado e gostoso de rolar.",
      iconName: "Smartphone",
      tag: "100% Celular",
    },
    {
      id: "feat-3",
      title: "Você Tem o Controle",
      description:
        "Mudou de telefone ou de endereço? Entre no seu painel pelo celular ou computador e atualize em 1 minuto sem precisar pedir favor.",
      iconName: "Key",
      tag: "Autonomia",
    },
    {
      id: "feat-4",
      title: "Abre num Piscar de Olhos",
      description:
        "Ninguém gosta de site lerdo que fica girando a tela. Nossas páginas abrem com suavidade instantânea para ninguém desistir.",
      iconName: "Zap",
      tag: "Rápido",
    },
    {
      id: "feat-5",
      title: "Garantia de Satisfação",
      description:
        "Você acompanha e aprova o design antes do lançamento. O site só vai para o ar quando você estiver realmente satisfeito e feliz.",
      iconName: "Heart",
      tag: "Sem Risco",
    },
    {
      id: "feat-6",
      title: "Suporte Humano e Amigável",
      description:
        "Nada de robôs chatos. Você conversa com a gente pelo WhatsApp com paciência e atenção sempre que precisar de uma mãozinha.",
      iconName: "MessageCircle",
      tag: "Gente de Verdade",
    },
  ],
  adminDemo: {
    badge: "Fácil como Enviar uma Foto",
    title: "O seu próprio painel, simples e sem complicações.",
    subtitle:
      "Esqueça aqueles sistemas cheios de botões estranhos que dão medo de mexer. Fizemos uma tela limpa e intuitiva onde qualquer pessoa consegue atualizar o site com tranquilidade.",
    features: [
      {
        title: "Edite Frases em Segundos",
        description: "Altere avisos, horários de atendimento e títulos sempre que quiser.",
        iconName: "CheckCircle2",
      },
      {
        title: "Adicione Novas Fotos",
        description: "Envie fotos de trabalhos recentes para manter seu portfólio sempre atualizado.",
        iconName: "Image",
      },
      {
        title: "Atualize Telefones",
        description: "Troque o número do WhatsApp com apenas um clique e nunca perca um contato.",
        iconName: "Phone",
      },
      {
        title: "Segurança Total",
        description: "Apenas você e quem você autorizar tem a senha de acesso.",
        iconName: "Lock",
      },
    ],
  },
  cases: [
    {
      id: "case-1",
      title: "Nexus Engenharia",
      category: "Site Institucional",
      result: "Clientes elogiam a clareza e facilidade de contato",
      description:
        "Apresentação limpa de obras e projetos, com navegação intuitiva e botão de orçamento sempre acessível.",
      imageUrl:
        "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "case-2",
      title: "Clínica Dra. Mariana",
      category: "Landing Page Médica",
      result: "Pacientes chegam direto no WhatsApp para agendar",
      description:
        "Visual acolhedor com cores calmas, transmitindo aconchego, profissionalismo e segurança aos pacientes.",
      imageUrl:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "case-3",
      title: "Lumina Decorações",
      category: "Catálogo Online",
      result: "Facilidade para o cliente escolher pelo celular",
      description:
        "Fotos nítidas dos produtos organizadas por ambiente, facilitando a decisão de compra de quem está escolhendo.",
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
        "O atendimento foi impecável do início ao fim. Explicaram tudo sem termos complicados e entregaram o site exatamente como combinamos. Nossos clientes elogiam muito a facilidade de achar as informações.",
      metricHighlight: "Entrega pontual e atendimento atencioso",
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
        "Eu tinha muito receio de contratar e não conseguir mexer depois. Mas o painel é tão fácil que eu mesma coloco as fotos novas em minutos pelo celular. Foi o melhor investimento que fiz.",
      metricHighlight: "Super fácil de atualizar",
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
        "Site bonito, rápido e sem frescura. O pessoal da StudioWeb sempre responde rápido e resolve qualquer dúvida no WhatsApp. Recomendo para qualquer empresário que queira tranquilidade.",
      metricHighlight: "Suporte nota 10 no WhatsApp",
      visible: true,
    },
  ],
  faqs: [
    {
      id: "faq-1",
      question: "Preciso entender de internet ou informática para ter um site?",
      answer:
        "Não se preocupe com nada disso! Nós cuidamos de toda a parte chata: registro de endereço, configuração de servidores, design e adaptação para celular. Você só precisa nos contar sobre o seu negócio e enviar suas fotos.",
      category: "Dúvidas",
    },
    {
      id: "faq-2",
      question: "Como funciona para eu mesmo trocar fotos e textos depois?",
      answer:
        "Você recebe um endereço simples e uma senha de acesso. Lá dentro tem campos claros como 'Título', 'Telefone' e 'Fotos'. Você digita o que quer mudar, clica em Salvar e o site atualiza na mesma hora.",
      category: "Painel",
    },
    {
      id: "faq-3",
      question: "Em quanto tempo meu site fica pronto para uso?",
      answer:
        "Landing Pages rápidas ficam prontas em 5 a 7 dias úteis. Sites institucionais completos entre 10 e 15 dias úteis. Mantemos contato com você durante todo o processo.",
      category: "Prazos",
    },
    {
      id: "faq-4",
      question: "Terei que pagar alguma mensalidade para vocês?",
      answer:
        "Não! O valor do desenvolvimento do site é pago apenas uma vez. O único custo anual externo que você terá é o seu domínio (ex: suaempresa.com.br, que custa cerca de R$ 40 por ano no Registro.br).",
      category: "Preços",
    },
    {
      id: "faq-5",
      question: "Vocês me ajudam se eu tiver dúvidas depois que o site estiver no ar?",
      answer:
        "Com certeza! Você tem 60 dias de suporte direto com a nossa equipe no WhatsApp para tirar dúvidas, além de vídeos gravados mostrando o passo a passo de como usar seu painel.",
      category: "Suporte",
    },
    {
      id: "faq-6",
      question: "Como fazemos para começar o projeto?",
      answer:
        "Basta nos mandar uma mensagem no WhatsApp. Vamos bater um papo amigável sobre sua empresa, tirar suas dúvidas e escolher juntos o formato ideal.",
      category: "Início",
    },
  ],
};
