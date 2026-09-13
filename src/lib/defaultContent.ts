import { SiteContent } from "./types";

export const defaultSiteContent: SiteContent = {
  hero: {
    badge: "💎 A Arte de Fazer Sua Marca Ser Admirada e Desejada",
    titleLine1: "O seu negócio é extraordinário.",
    titleHighlight: "Seu site precisa fazer o cliente sentir isso",
    titleLine2: "no primeiro segundo em que bate os olhos.",
    subtitle:
      "Quantas vendas você já perdeu para concorrentes inferiores só porque o site deles parecia mais moderno? Criamos experiências digitais hipnotizantes que transmitem prestígio instantâneo, geram desejo incontrolável e colocam clientes qualificados no seu WhatsApp todos os dias.",
    ctaPrimaryText: "Quero um Site que Impressiona",
    ctaSecondaryText: "Ver a Transformação dos Clientes",
    heroMockupUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    floatingCard1Metric: "3 Segundos",
    floatingCard1Label: "Para o cliente decidir se confia ou vai embora",
    floatingCard2Metric: "+320%",
    floatingCard2Label: "Mais valor percebido antes de você falar o preço",
  },
  contact: {
    whatsappNumber: "5583999520137",
    whatsappDisplay: "(83) 99952-0137",
    defaultMessage:
      "Olá StudioWeb! Quero elevar o nível da minha marca e ter um site de alto padrão que gere orgulho e vendas.",
    email: "contato@studioweb.com.br",
    location: "João Pessoa, PB • Atendimento VIP em Todo o Brasil",
    workingHours: "Segunda a Sexta: 08:00 às 19:00 | Sábado: 09:00 às 14:00",
  },
  metrics: [
    {
      id: "metric-1",
      value: "3s",
      label: "O Julgamento Subconsciente",
      sublabel: "Se o design não for impecável, o cliente sai e vai para o concorrente",
      iconName: "Timer",
    },
    {
      id: "metric-2",
      value: "+140",
      label: "Empresários Transformados",
      sublabel: "Que recuperaram o orgulho e o prazer de divulgar sua empresa",
      iconName: "HeartHandshake",
    },
    {
      id: "metric-3",
      value: "100%",
      label: "Prestígio & Respeito",
      sublabel: "Sua marca passa a ser vista como líder incontestável do seu mercado",
      iconName: "Crown",
    },
    {
      id: "metric-4",
      value: "Paz Real",
      label: "Liberdade & Autonomia",
      sublabel: "Nunca mais fique refém de terceiros para trocar uma foto ou frase",
      iconName: "Sparkles",
    },
  ],
  services: [
    {
      id: "landing-page",
      title: "A Máquina de Vendas Imediatas",
      badge: "Mais Desejado",
      isPopular: true,
      tagline: "Landing Page Magnética para transformar cliques de anúncios em dinheiro no caixa",
      description:
        "Feita para quem está cansado de ver o orçamento de anúncios escorrer pelo ralo. Estrutura psicológica pensada para prender a atenção, criar urgência emocional e fazer o cliente clicar no botão de compra sem hesitar.",
      price: "R$ 1.490",
      period: "investimento único (ou até 12x)",
      deliveryTime: "Pronta para vender em 5 a 7 dias úteis",
      idealFor: "Profissionais liberais, clínicas, lançamentos e quem investe em tráfego pago",
      features: [
        "Copywriting envolvente que toca nas dores reais do seu cliente",
        "Design hipnótico que gera a sensação imediata de 'preciso disso'",
        "Carregamento relâmpago: zero tempo de espera para o visitante esfriar",
        "Botões magnéticos que conduzem a conversa direto para o seu WhatsApp",
        "Painel exclusivo para você alterar ofertas e textos quando quiser",
        "Certificado de segurança SSL para blindar a confiança do seu cliente",
        "Configuração completa de ponta a ponta sem dor de cabeça técnica",
        "Garantia de encantamento: você só aprova quando estiver deslumbrado",
      ],
    },
    {
      id: "institucional",
      title: "O Palácio Digital da Sua Marca",
      badge: "Autoridade Máxima",
      isPopular: false,
      tagline: "Site Institucional de Alto Prestígio para empresas que exigem respeito",
      description:
        "Você construiu uma empresa séria e competente. Não permita que um site ultrapassado faça você parecer amador. Dê à sua marca a grandiosidade de uma multinacional, com páginas que transmitem imponência e credibilidade inabalável.",
      price: "R$ 2.890",
      period: "investimento único (ou até 12x)",
      deliveryTime: "Lançamento em 10 a 15 dias úteis",
      idealFor: "Empresas consolidadas, escritórios de advocacia, construtoras e indústrias",
      features: [
        "Arquitetura digital imponente com até 6 páginas sofisticadas",
        "Painel administrativo interno (/admin) para você ser o dono do seu destino",
        "Liberdade para adicionar fotos de projetos, novos serviços e notícias",
        "Design Dark Mode aveludado que transmite sofisticação e solidez",
        "SEO de autoridade para o seu nome ser o primeiro a aparecer no Google",
        "Área de Blog e Artigos para consolidar você como referência no nicho",
        "Suporte VIP próximo e humanizado direto no WhatsApp por 60 dias",
        "Treinamento carinhoso em vídeo mostrando como cuidar do seu painel",
      ],
    },
    {
      id: "catalogo",
      title: "A Vitrine de Alto Padrão",
      badge: "Sedução Visual",
      isPopular: false,
      tagline: "Catálogo Online que faz o cliente se apaixonar pelos seus produtos",
      description:
        "Uma experiência visual onde cada produto parece uma obra de arte. Seu cliente navega com prazer, contempla os detalhes com fotos em alta definição e com um simples toque já chama a sua equipe no WhatsApp pronto para fechar pedido.",
      price: "R$ 2.190",
      period: "investimento único (ou até 12x)",
      deliveryTime: "Lançamento em 7 a 12 dias úteis",
      idealFor: "Lojas de móveis, decoradores, joalherias, estilistas e fabricantes",
      features: [
        "Apresentação cinematográfica com foco na estética e no desejo",
        "Botão 'Quero este item agora' em cada foto levando direto ao WhatsApp",
        "Filtros fluidos para o cliente encontrar exatamente o que sonha",
        "Painel simples para cadastrar novas coleções e fotos sem complicação",
        "Zero comissões sobre suas vendas: o lucro de cada peça é 100% seu",
        "Visual leve e ultra rápido mesmo com dezenas de fotos em alta resolução",
        "Facilidade para compartilhar links de produtos específicos nos Stories",
        "Experiência de compra sem atritos que encanta o cliente mais exigente",
      ],
    },
  ],
  technicalFeatures: [
    {
      id: "tech-1",
      title: "O Fim da Vergonha do Seu Site",
      description:
        "Sabe aquele aperto no peito quando alguém pede seu link e você prefere mandar só o Instagram? Com a StudioWeb você terá orgulho genuíno de apresentar sua empresa para qualquer grande cliente.",
      iconName: "Sparkles",
      tag: "Autoestima Empresarial",
    },
    {
      id: "tech-2",
      title: "O Cliente Não Pede Desconto",
      description:
        "Quando sua embalagem digital tem padrão de luxo, o cliente entende subconscientemente que seu trabalho tem alto valor. O debate sobre preço acaba antes mesmo de começar.",
      iconName: "ShieldCheck",
      tag: "Percepção de Valor",
    },
    {
      id: "tech-3",
      title: "Liberdade e Fim da Dependência",
      description:
        "Chega de esperar semanas ou implorar para um programador atualizar um número ou foto. Com seu painel exclusivo, você altera o que quiser em 30 segundos, tomando café.",
      iconName: "Key",
      tag: "Poder nas Suas Mãos",
    },
    {
      id: "tech-4",
      title: "Seu Melhor Vendedor Trabalhando 24h",
      description:
        "Enquanto você dorme, viaja ou atende outros compromissos, seu site acolhe visitantes, apresenta sua melhor versão e entrega clientes prontos no seu WhatsApp.",
      iconName: "Flame",
      tag: "Conversão Contínua",
    },
    {
      id: "tech-5",
      title: "Rapidez que Acalma a Mente",
      description:
        "Na era da ansiedade, se seu site demorar 4 segundos para abrir, a pessoa fecha e compra de outro. Nossos sites abrem num piscar de olhos, garantindo que ninguém escape.",
      iconName: "Zap",
      tag: "Velocidade Instantânea",
    },
    {
      id: "tech-6",
      title: "Tranquilidade e Blindagem Total",
      description:
        "Esqueça o pesadelo de sites fora do ar, invasões de vírus ou telas de erro. Construímos sobre tecnologia blindada que nunca te deixa na mão na hora mais importante.",
      iconName: "Shield",
      tag: "Paz de Espírito",
    },
  ],
  adminDemo: {
    badge: "O Fim da Frustração com Programadores",
    title: "A sensação indescritível de ter o controle total da sua marca.",
    subtitle:
      "Você não precisa entender de códigos, comandos ou termos difíceis. Desenvolvemos um painel tão simples e acolhedor que qualquer pessoa da sua equipe consegue atualizar textos, fotos e números com a maior tranquilidade.",
    features: [
      {
        title: "Atualize em 30 Segundos",
        description: "Teve uma ideia de promoção ou mudou o preço? Entre, digite e salve. O site muda na hora.",
        iconName: "CheckCircle2",
      },
      {
        title: "Troque Fotos com Facilidade",
        description: "Adicione fotos de novos trabalhos e projetos sem medo de quebrar o alinhamento visual.",
        iconName: "Image",
      },
      {
        title: "Seu WhatsApp Sempre Certo",
        description: "Novo atendente na equipe? Altere o número do botão com um clique e nunca perca um lead.",
        iconName: "MessageCircle",
      },
      {
        title: "Acesso Seguro e Protegido",
        description: "Apenas você e quem você autorizar tem a chave mestre do painel.",
        iconName: "Lock",
      },
    ],
  },
  cases: [
    {
      id: "case-1",
      title: "Nexus Engenharia & Obras",
      category: "Antes: Site lento e confuso • Depois: Autoridade de Luxo",
      result: "Fechou contrato de R$ 420 mil no 1º mês",
      description:
        "'Antes os clientes desconfiavam do porte da nossa construtora. Com a nova plataforma StudioWeb, entramos na mesa de negociação com moral de grandes players nacionais.'",
      imageUrl:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "case-2",
      title: "Dra. Mariana Vasconcelos",
      category: "Antes: Perdia leads nos anúncios • Depois: Agenda Lotada",
      result: "Dobrou os agendamentos particulares",
      description:
        "'Eu gastava muito em anúncios no Google e quase ninguém me chamava. O novo design magnético mudou o jogo. Meus pacientes chegam dizendo que o site me transmitiu muita confiança.'",
      imageUrl:
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: "case-3",
      title: "Lumina Móveis & Interiores",
      category: "Antes: Catálogo em PDF pesado • Depois: Vitrine dos Sonhos",
      result: "+R$ 180k em pedidos pelo WhatsApp",
      description:
        "'Os clientes ficavam com preguiça de baixar PDF no celular. O catálogo digital da StudioWeb fez as pessoas passarem minutos admirando cada móvel e comprando direto no zap.'",
      imageUrl:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
    },
  ],
  testimonials: [
    {
      id: "dep-1",
      name: "Rodrigo Mendonça",
      role: "Sócio Fundador",
      company: "Mendonça & Associados Advocacia",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      content:
        "Eu sentia vergonha de mandar o link do nosso escritório para grandes clientes. Era pesado, parecia antigo. A StudioWeb transformou nossa presença num nível que eu só via em bancas americanas de Nova York. A postura dos clientes mudou da água para o vinho!",
      metricHighlight: "Respeito imediato dos clientes",
      visible: true,
    },
    {
      id: "dep-2",
      name: "Camila Guimarães",
      role: "Diretora Criativa",
      company: "Camila Jóias e Acessórios",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      content:
        "A sensação de olhar para o próprio site e falar 'Uau, essa é a minha empresa!' não tem preço no mundo. E o painel é tão fácil que até no intervalo de um almoço eu consigo colocar uma coleção nova no ar sem depender de ninguém. Valeu cada centavo investido!",
      metricHighlight: "Orgulho e autonomia total",
      visible: true,
    },
    {
      id: "dep-3",
      name: "Lucas Alencar",
      role: "Empresário & Investidor",
      company: "Solaris Energia Solar",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      rating: 5,
      content:
        "Não adianta você ser bom se você não parecer bom no primeiro olhar. Esse site nos colocou em outro patamar competitivo. Nossos prospectos já chegam no WhatsApp dizendo que nossa estrutura é diferenciada. A taxa de fechamento disparou.",
      metricHighlight: "Taxa de fechamento disparou",
      visible: true,
    },
  ],
  faqs: [
    {
      id: "faq-1",
      question: "Por que investir em um site profissional em vez de usar só o Instagram?",
      answer:
        "O Instagram é um terreno alugado onde o algoritmo decide quem vê sua marca. O seu site é a sede própria e o castelo da sua empresa. Clientes de alto valor não fecham contratos grandes sem antes pesquisar seu site no Google para ter certeza de que você é uma empresa sólida, confiável e estabelecida.",
      category: "Autoridade",
    },
    {
      id: "faq-2",
      question: "Tenho medo de comprar e depois não conseguir mexer no site. Como funciona?",
      answer:
        "Esse é o medo de 9 em cada 10 empresários por causa de experiências ruins com WordPress no passado. Por isso desenvolvemos um painel próprio (/admin) pensado para seres humanos reais, não programadores. Você digita, clica em salvar e pronto. Além disso, gravamos tutoriais personalizados para você e damos 60 dias de acompanhamento no WhatsApp para você nunca se sentir sozinho.",
      category: "Segurança",
    },
    {
      id: "faq-3",
      question: "Em quanto tempo meu site estará no ar gerando resultados?",
      answer:
        "Trabalhamos com agilidade e compromisso rigoroso: Landing Pages de Alta Conversão ficam prontas em 5 a 7 dias úteis. Sites institucionais completos entre 10 e 15 dias úteis. Você acompanha cada etapa do processo com clareza e transparência.",
      category: "Prazos",
    },
    {
      id: "faq-4",
      question: "Terei que pagar mensalidades surpresa para manter o site funcionando?",
      answer:
        "Não! Você paga apenas o valor único de criação do projeto. A tecnologia que usamos não cobra taxas ocultas nem exige hospedagens caras cheias de plugins problemáticos. A única taxa externa anual padrão que existe é o registro do seu domínio (cerca de R$ 40/ano no Registro.br diretamente no seu CPF/CNPJ).",
      category: "Transparência",
    },
    {
      id: "faq-5",
      question: "E se eu não gostar do design?",
      answer:
        "Isso não acontece porque fazemos um alinhamento estético antes de começar e você participa da aprovação. O projeto só é considerado concluído e publicado quando você estiver 100% apaixonado pelo resultado visual e pronto para exibi-lo com orgulho.",
      category: "Garantia",
    },
    {
      id: "faq-6",
      question: "Como dou o primeiro passo para começar?",
      answer:
        "É só clicar no botão do WhatsApp e mandar uma mensagem. Conversaremos diretamente com você, entenderemos seus objetivos e formataremos a solução perfeita para alavancar suas vendas com condições facilitadas de pagamento.",
      category: "Começar",
    },
  ],
};
