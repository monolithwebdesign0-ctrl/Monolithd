import type { Language } from "@/utils/contactValidation";

export const DEFAULT_LANGUAGE: Language = "pt";

export interface HeadlineSegment {
  text: string;
  highlight?: boolean;
}

export interface LocalizedContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    ariaPrimary: string;
    ariaMobile: string;
    home: string;
    projects: string;
    services: string;
    about: string;
    blog: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    logoAlt: string;
  };
  hero: {
    eyebrow: string;
    headlineSegments: HeadlineSegment[];
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    showcasePrevious: string;
    showcaseNext: string;
    showcasePause: string;
    showcasePlay: string;
    showcaseTapHint: string;
  };
  proofStrip: string[];
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    clientBadge: string;
    includedLabel: string;
    visitLive: string;
    wantSimilar: string;
    clickToEnlarge: string;
    screenshotsHeading: string;
    closePreview: string;
    visitLiveShort: string;
    orderSimilar: string;
    items: Record<
      string,
      {
        category: string;
        summary: string;
        dynamicTags: string[];
        highlights: string[];
        screenshots: { label: string; alt: string }[];
      }
    >;
  };
  services: {
    eyebrow: string;
    heading: string;
    conversionLine: string;
    cardCta: string;
    items: {
      index: string;
      id: "sites" | "social" | "maintenance" | "domain" | "art";
      title: string;
      description: string;
      whatsappTopic: string;
    }[];
  };
  persuasion: {
    eyebrow: string;
    headingSegments: HeadlineSegment[];
    lead: string;
    statements: {
      index: string;
      title: string;
      description: string;
    }[];
    closingCtaText: string;
    closingCtaButton: string;
  };
  process: {
    eyebrow: string;
    heading: string;
    conversionLine: string;
    routeHint: string;
    steps: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    intro: string;
    priceRuleBadge: string;
    priceRuleText: string;
    ctaButton: string;
    whatsappDirectButton: string;
    items: {
      id: string;
      title: string;
      detail: string;
      impact: string;
    }[];
  };
  domain: {
    eyebrow: string;
    heading: string;
    body: string;
    bullets: string[];
    browserLabel: string;
    internationalText: string;
    regions: string[];
  };
  about: {
    eyebrow: string;
    heading: string;
    p1: string;
    p2: string;
    behindTitle: string;
    behindBody: string;
    logoAlt: string;
    cta: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    conversionLine: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    searchCaption: string;
    primaryButton: string;
    secondaryLink: string;
    whatsappPrefill: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    whatsappLabel: string;
    whatsappTag: string;
    messageWhatsApp: string;
    directEmailLabel: string;
    instagramLabel: string;
    messageInstagram: string;
    stepLabels: [string, string, string, string];
    nextStep: string;
    prevStep: string;
    finishOnWhatsApp: string;
    sendByEmailOption: string;
    readySummaryTitle: string;
    readySummarySubtitle: string;
    deliveredBadge: string;
    deliveredTitle: string;
    deliveredBodyBefore: string;
    deliveredBodyAfter: string;
    sendAnother: string;
    mailtoBadge: string;
    mailtoTitle: string;
    mailtoBodyBefore: string;
    openEmailApp: string;
    copiedBrief: string;
    copyBrief: string;
    editForm: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phoneOptional: string;
    phonePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    websiteTypeLabel: string;
    websiteTypePlaceholder: string;
    hasWebsiteLabel: string;
    hasWebsitePlaceholder: string;
    hasWebsiteOptions: { value: string; label: string }[];
    countryLabel: string;
    countryPlaceholder: string;
    budgetLabel: string;
    budgetOptional: string;
    budgetPlaceholder: string;
    selectedFeaturesLabel: string;
    descriptionLabel: string;
    descriptionPlaceholder: string;
    submitting: string;
    submit: string;
    requestsGoTo: string;
    attachmentNote: string;
  };
  footer: {
    logoAlt: string;
    tagline: string;
    description: string;
    navTitle: string;
    contactTitle: string;
    serviceArea: string;
    rightsReserved: string;
    discipline: string;
  };
  floatingWhatsApp: {
    ariaLabel: string;
    tooltip: string;
    prefill: string;
  };
}

export const TRANSLATIONS: Record<Language, LocalizedContent> = {
  pt: {
    meta: {
      title: "Monolith Design | Sites Profissionais para Pequenos Negócios",
      description:
        "Criamos sites profissionais com domínio próprio para pequenos negócios no Brasil, Portugal, EUA, Canadá e exterior. Projetos sob orçamento a partir de $ 250.",
    },
    nav: {
      ariaPrimary: "Navegação principal",
      ariaMobile: "Navegação mobile",
      home: "Início",
      projects: "Sites feitos",
      services: "Serviços",
      about: "Quem Somos",
      blog: "Blog",
      contact: "Contato",
      openMenu: "Abrir menu de navegação",
      closeMenu: "Fechar menu de navegação",
      logoAlt: "Logo da Monolith Design",
    },
    hero: {
      eyebrow: "Web design & desenvolvimento sob medida",
      headlineSegments: [
        { text: "Seu cliente ", highlight: true },
        { text: "te procurou " },
        { text: "no Google. ", highlight: true },
        { text: "Ele achou " },
        { text: "outra empresa.", highlight: true },
      ],
      subtitle:
        "Criamos sites profissionais para pequenos negócios que hoje dependem só de Instagram e WhatsApp, para quem busca o seu serviço encontrar você primeiro, confiar na hora e pedir orçamento em poucos cliques.",
      primaryCta: "Quero meu site",
      secondaryCta: "Ver projetos",
      showcasePrevious: "Mostrar site anterior",
      showcaseNext: "Mostrar próximo site",
      showcasePause: "Pausar troca de telas",
      showcasePlay: "Retomar troca de telas",
      showcaseTapHint: "Site real no computador e no celular",
    },
    proofStrip: [
      "Site feito sob medida para o seu negócio",
      "Domínio próprio incluído",
      "Pensado primeiro para celular",
      "Atendimento direto com quem cria",
      "Brasil · Portugal · EUA · Canadá",
    ],
    projects: {
      eyebrow: "Sites que já fizemos",
      heading: "Projetos reais no ar",
      subtitle:
        "Veja os sites que já construímos para empresas reais, com o que foi estruturado em cada projeto, capturas reais e link direto no ar.",
      clientBadge: "Projeto real de cliente",
      includedLabel: "O que esse site entrega",
      visitLive: "Visitar site no ar",
      wantSimilar: "Quero um site assim",
      clickToEnlarge: "Ampliar captura",
      screenshotsHeading: "Telas do projeto",
      closePreview: "Fechar visualização",
      visitLiveShort: "Visitar site",
      orderSimilar: "Quero um site assim",
      items: {
        "toronto-pizza": {
          category: "Pizzaria · Pedidos diretos",
          summary:
            "Site para pizzaria artesanal criado para apresentar o cardápio, contar a história e curiosidades da casa e levar o cliente direto ao pedido no WhatsApp sem taxas de aplicativos.",
          dynamicTags: [
            "Cardápio digital",
            "Montador interativo",
            "Pedidos no WhatsApp",
            "Curiosidades da casa",
            "Sem taxas de app",
          ],
          highlights: [
            "Fluxo de pedido direto no WhatsApp",
            "Montador interativo de tamanhos, sabores e bordas",
            "História da casa, curiosidades e cardápio organizado",
          ],
          screenshots: [
            {
              label: "Oferta principal",
              alt: "Tela inicial da Toronto Pizza com destaque para pizza artesanal e pedido direto",
            },
            {
              label: "Cardápio",
              alt: "Grade do cardápio da Toronto Pizza com sabores clássicos e especiais",
            },
            {
              label: "Montador de pedido",
              alt: "Montador interativo de pedido da Toronto Pizza com envio para o WhatsApp",
            },
            {
              label: "Pedidos WhatsApp",
              alt: "Seção de vantagens para pedidos diretos via WhatsApp na Toronto Pizza",
            },
            {
              label: "História & curiosidades",
              alt: "Seção institucional da Toronto Pizza com fotografia de forno a lenha",
            },
          ],
        },
        "essencia-nutri": {
          category: "Saúde · Consultório de nutrição",
          summary:
            "Site leve e acolhedor para consultório de nutrição, reunindo conteúdo por aplicação, fotografia natural e agendamento online direto de consultas.",
          dynamicTags: [
            "Agendamento online",
            "Conteúdo por aplicação",
            "Confirmação por e-mail",
            "Visual para celular",
            "Contato em 1 clique",
          ],
          highlights: [
            "Agendamento online integrado de consultas",
            "Conteúdo organizado por especialidade e aplicação",
            "Leitura rápida no celular e confirmação por e-mail",
          ],
          screenshots: [
            {
              label: "Apresentação",
              alt: "Tela inicial da Essência Nutri com fotografia e botão de agendamento",
            },
            {
              label: "Conteúdo por aplicação",
              alt: "Seção visual de alimentação saudável da Essência Nutri",
            },
            {
              label: "Agendamento online",
              alt: "Formulário online de agendamento de consulta da Essência Nutri",
            },
          ],
        },
      },
    },
    services: {
      eyebrow: "Serviços",
      heading: "O que fazemos pelo seu negócio",
      conversionLine: "O Instagram é vitrine. O site é a loja aberta 24 horas.",
      cardCta: "Pedir orçamento",
      items: [
        {
          index: "01",
          id: "sites",
          title: "Sites profissionais e institucionais",
          description:
            "Da página única ao site completo com várias páginas, portfólio, agendamento online, formulário de orçamento e integração com WhatsApp.",
          whatsappTopic: "Sites profissionais e institucionais",
        },
        {
          index: "02",
          id: "social",
          title: "Gerenciamento de redes sociais",
          description:
            "Criação e organização de posts para feed, reels e stories. Cobrança por postagem ou pacote mensal com os materiais que você enviar, sem tráfego pago.",
          whatsappTopic: "Gerenciamento de redes sociais",
        },
        {
          index: "03",
          id: "maintenance",
          title: "Manutenção de sites",
          description:
            "Atualização de textos e fotos, ajustes de layout, correções técnicas e suporte contínuo após a entrega para o site estar sempre em dia.",
          whatsappTopic: "Manutenção de sites",
        },
        {
          index: "04",
          id: "domain",
          title: "Domínio e publicação",
          description:
            "Compramos e registramos o domínio no seu nome e dados da sua empresa, configuramos toda a parte técnica e colocamos o site no ar funcionando.",
          whatsappTopic: "Domínio e publicação",
        },
        {
          index: "05",
          id: "art",
          title: "Design de artes e criativos",
          description:
            "Artes profissionais para divulgação, redes sociais, cardápios e peças visuais alinhadas com a identidade do seu site e da sua marca.",
          whatsappTopic: "Design de artes e criativos",
        },
      ],
    },
    persuasion: {
      eyebrow: "Presença que converte",
      headingSegments: [
        { text: "Quem tem site aparece, " },
        { text: "passa confiança ", highlight: true },
        { text: "e fecha mais clientes." },
      ],
      lead: "Depender só do algoritmo das redes sociais limita quem descobre o seu negócio. Um site bem construído trabalha por você todos os dias.",
      statements: [
        {
          index: "01",
          title: "Alcance quem já está procurando o seu serviço",
          description:
            "No Google, o cliente não está só rolando o feed, ele já decidiu contratar. Um site estruturado coloca sua empresa na frente dele nessa hora.",
        },
        {
          index: "02",
          title: "Autoridade imediata antes mesmo da primeira mensagem",
          description:
            "Endereço próprio, serviços claros, fotos reais e avaliações do Google fazem o cliente confiar no seu trabalho antes de perguntar o preço.",
        },
        {
          index: "03",
          title: "Orçamentos organizados no WhatsApp, sem perda de tempo",
          description:
            "Seu site responde às dúvidas básicas 24 horas por dia e encaminha o cliente pronto para conversar com você.",
        },
      ],
      closingCtaText: "Coloque seu negócio na frente de quem está pesquisando agora.",
      closingCtaButton: "Quero meu site",
    },
    process: {
      eyebrow: "Como funciona",
      heading: "Simples do primeiro contato à publicação",
      conversionLine: "Você acompanha cada etapa do mapa até o site entrar no ar.",
      routeHint: "Clique em uma etapa para explorar o caminho",
      steps: [
        {
          index: "01",
          title: "Conversa inicial",
          description:
            "Você conta o que faz, quem atende e tira todas as dúvidas. Sem formulários intermináveis nem termos complicados.",
        },
        {
          index: "02",
          title: "Proposta e orçamento",
          description:
            "Definimos a estrutura ideal com base no serviço que você precisa e enviamos o orçamento e prazo combinados antes de fechar.",
        },
        {
          index: "03",
          title: "Criação e ajustes",
          description:
            "Desenhamos e construímos o site sob medida para celular e computador, ajustando cada detalhe com você.",
        },
        {
          index: "04",
          title: "Domínio e entrega no ar",
          description:
            "Compramos e registramos o domínio com suas informações, publicamos o site completo e entregamos pronto para receber clientes.",
        },
      ],
    },
    capabilities: {
      eyebrow: "O que o seu site pode ter",
      heading: "Tudo o que o seu site pode incluir",
      intro:
        "Cada projeto é planejado sob medida para o momento da sua empresa, veja os recursos que podemos estruturar no seu site.",
      priceRuleBadge: "Sob orçamento · A partir de $ 250",
      priceRuleText:
        "Trabalhamos 100% sob orçamento conforme o tamanho e os recursos necessários, com projetos a partir de $ 250. Você recebe a proposta antes de decidir.",
      ctaButton: "Pedir orçamento pelo formulário",
      whatsappDirectButton: "Chamar no WhatsApp",
      items: [
        {
          id: "homepage",
          title: "Página inicial institucional",
          detail: "Apresentação clara da empresa, serviços e proposta de valor.",
          impact: "Base do site",
        },
        {
          id: "responsive",
          title: "Layout responsivo para celular e PC",
          detail: "Navegação rápida e confortável em qualquer tela.",
          impact: "Incluído em todos",
        },
        {
          id: "custom-brand",
          title: "Design personalizado com sua marca",
          detail: "Cores, tipografia e visual feitos sob medida.",
          impact: "Personalização",
        },
        {
          id: "whatsapp",
          title: "Botão flutuante e links de WhatsApp",
          detail: "Cliente chama você com mensagem pronta em 1 clique.",
          impact: "Conversão direta",
        },
        {
          id: "google-maps",
          title: "Google Maps e avaliações do Google",
          detail: "Mapa de localização e prova real de quem já comprou.",
          impact: "Autoridade local",
        },
        {
          id: "quote-form",
          title: "Formulário de orçamento ou agendamento",
          detail: "Receba pedidos estruturados direto no seu e-mail.",
          impact: "Captação organizada",
        },
        {
          id: "portfolio-menu",
          title: "Portfólio, projetos ou cardápio",
          detail: "Mostre trabalhos reais, antes e depois ou produtos.",
          impact: "Páginas extras",
        },
        {
          id: "blog-seo",
          title: "Blog / notícias e SEO básico e avançado",
          detail: "Estrutura pensada para ser encontrada nas buscas do Google.",
          impact: "Alcance orgânico",
        },
        {
          id: "domain-setup",
          title: "Domínio próprio incluído e publicação",
          detail: "Compra, registro no seu nome e colocação no ar.",
          impact: "Endereço próprio",
        },
      ],
    },
    domain: {
      eyebrow: "Domínio incluído & alcance",
      heading: "Seu site com endereço próprio.",
      body: "Compramos e registramos o domínio para você no seu nome e com os dados da sua empresa. Seu negócio ganha um endereço como seunegocio.com.br, seunegocio.com ou seunegocio.pt e deixa de depender de links emprestados.",
      bullets: [
        "Domínio .com.br, .com, .pt e outros, conforme o seu país",
        "Registro feito no seu nome com explicação completa de acesso",
        "Site publicado e funcionando em qualquer país",
      ],
      browserLabel: "Exemplo de endereço profissional",
      internationalText:
        "Estamos no Brasil e atendemos clientes no Brasil, em Portugal, Estados Unidos, Canadá e outros países.",
      regions: ["Brasil", "Portugal", "EUA", "Canadá", "Outros países"],
    },
    about: {
      eyebrow: "Quem somos",
      heading: "Um estúdio focado. Atenção do tamanho do seu projeto.",
      p1: "A Monolith Design nasceu para tornar sites profissionais acessíveis a pequenos negócios. Aqui você não fala com um atendente nem entra em fila de suporte: fala direto com quem desenha e desenvolve o seu projeto.",
      p2: "Já entregamos sites reais para negócios locais, de pizzaria artesanal a consultório de nutrição, sempre com design limpo, carregamento rápido no celular e foco em gerar pedidos de orçamento.",
      behindTitle: "Quem está por trás",
      behindBody:
        "Cada projeto é acompanhado de perto do primeiro contato à publicação, garantindo estética forte, código leve e resultado prático para o seu negócio.",
      logoAlt: "Logo vertical da Monolith Design",
      cta: "Falar com o estúdio",
      pillars: [
        {
          title: "Design",
          description: "Visual limpo e marcante que passa confiança nos primeiros segundos.",
        },
        {
          title: "Engenharia",
          description: "Código leve para abrir rápido no celular e funcionar sem travar.",
        },
        {
          title: "Estratégia",
          description: "Estrutura pensada para explicar o serviço e gerar orçamentos.",
        },
      ],
    },
    faq: {
      eyebrow: "Dúvidas frequentes",
      heading: "Respostas diretas antes de você decidir",
      conversionLine: "Sem letras miúdas: tudo explicado de forma clara antes de começarmos.",
      items: [
        {
          question: "Como meu site aparece na frente da concorrência no Google?",
          answer:
            "Não dá para prometer literalmente a primeira posição, porque ninguém controla o algoritmo do Google. O que garantimos é construir o site com SEO básico e avançado bem estruturado: quando alguém pesquisar pelos seus serviços ou informações, seu site recomenda você com clareza e ajuda sua empresa a sair na frente de concorrentes que não têm site.",
        },
        {
          question: "Quanto custa para fazer um site?",
          answer:
            "Trabalhamos sob orçamento conforme o tamanho e os recursos do seu projeto, com valores a partir de $ 250. Você recebe a proposta fechada antes de decidir, sem compromisso.",
        },
        {
          question: "Em quanto tempo o site fica pronto?",
          answer:
            "Projetos mais simples ficam prontos em até 4 a 5 dias. Projetos mais completos levam de 1 semana a 2 semanas e meia, dependendo do que você precisa no site.",
        },
        {
          question: "O site vai funcionar bem no celular e no computador?",
          answer:
            "Sim. Todo o layout é desenhado e testado para funcionar rápido e sem quebras tanto no celular quanto no computador.",
        },
        {
          question: "O domínio fica registrado no meu nome?",
          answer:
            "Sim. Nós fazemos a compra e o registro do domínio com o nome e as informações do seu negócio, e explicamos passo a passo como ele fica vinculado a você.",
        },
        {
          question: "Posso pedir alterações depois da entrega?",
          answer:
            "Sim. Alterações e atualizações depois da publicação fazem parte do serviço de manutenção de sites, com orçamento combinado de acordo com a necessidade.",
        },
        {
          question: "Vocês fazem gestão de redes sociais e artes?",
          answer:
            "Sim. Fazemos design de artes e gerenciamento de feed, reels e stories por postagem ou pacote mensal com os materiais que você enviar (não fazemos gravação presencial no local nem tráfego pago).",
        },
        {
          question: "Vocês atendem fora do Brasil?",
          answer:
            "Sim. Atendemos clientes no Brasil, em Portugal e região, além de Estados Unidos, Canadá e outros países, seguindo a mesma base de preço e domínio local.",
        },
        {
          question: "Quais formas de pagamento vocês aceitam?",
          answer:
            "Aceitamos Pix (para clientes no Brasil), cartão, PayPal e outros meios configurados na finalização conforme o país, sempre combinados junto com o orçamento.",
        },
        {
          question: "Posso integrar WhatsApp, formulário, Google Maps e avaliações?",
          answer:
            "Sim. Integramos botão e envio direto no WhatsApp, formulário de orçamento, endereço no Google Maps, avaliações do Google e outros recursos necessários.",
        },
      ],
    },
    finalCta: {
      eyebrow: "Pesquisa ativa agora",
      heading:
        "Seu próximo cliente está procurando no Google agora. Vamos colocar você na frente dele?",
      subtitle:
        "Quando alguém busca um serviço como o seu, seja no Brasil, em Portugal ou nos EUA, quem aparece bem posicionado e estruturado conquista o primeiro contato.",
      searchCaption:
        "Exemplo real de intenção de busca: recomendações regionais e destaque para quem tem site.",
      primaryButton: "Pedir orçamento no WhatsApp",
      secondaryLink: "ou preencher orçamento por etapas",
      whatsappPrefill:
        "Olá Monolith Design! Quero pedir um orçamento para colocar o site do meu negócio no ar.",
    },
    contact: {
      eyebrow: "Orçamento em etapas",
      heading: "Peça seu orçamento sem compromisso.",
      subtitle:
        "Preencha em 4 passos rápidos e finalize direto no WhatsApp, ou envie por e-mail se preferir.",
      whatsappLabel: "WhatsApp",
      whatsappTag: "Mais rápido",
      messageWhatsApp: "Chamar no WhatsApp",
      directEmailLabel: "E-mail",
      instagramLabel: "Instagram",
      messageInstagram: "Chamar no Instagram",
      stepLabels: ["Seus dados", "Serviço", "Detalhes", "WhatsApp"],
      nextStep: "Próxima etapa",
      prevStep: "Voltar",
      finishOnWhatsApp: "Enviar agora no WhatsApp",
      sendByEmailOption: "Enviar também por e-mail",
      readySummaryTitle: "Tudo pronto para conversar no WhatsApp!",
      readySummarySubtitle:
        "Revise seu resumo abaixo e clique no botão para abrir o WhatsApp com todos os dados já preenchidos, ou envie também por e-mail.",
      deliveredBadge: "Pedido enviado",
      deliveredTitle: "Recebemos seu pedido por e-mail.",
      deliveredBodyBefore: "As informações foram enviadas para ",
      deliveredBodyAfter: ". Vamos analisar e responder em breve.",
      sendAnother: "Enviar outro pedido",
      mailtoBadge: "Pronto para enviar por e-mail",
      mailtoTitle: "Conclua o envio no seu aplicativo de e-mail",
      mailtoBodyBefore: "Preparamos sua mensagem completa endereçada a ",
      openEmailApp: "Abrir aplicativo de e-mail",
      copiedBrief: "Resumo copiado",
      copyBrief: "Copiar resumo",
      editForm: "Editar etapas",
      fullNameLabel: "Nome",
      fullNamePlaceholder: "Seu nome completo",
      emailLabel: "E-mail",
      emailPlaceholder: "voce@empresa.com",
      phoneLabel: "Telefone / WhatsApp",
      phoneOptional: "(opcional)",
      phonePlaceholder: "(91) 99999-9999",
      companyLabel: "Nome da empresa",
      companyPlaceholder: "Nome do seu negócio",
      websiteTypeLabel: "Qual serviço você precisa?",
      websiteTypePlaceholder: "Selecione o serviço",
      hasWebsiteLabel: "Já possui site?",
      hasWebsitePlaceholder: "Selecione uma opção",
      hasWebsiteOptions: [
        { value: "no", label: "Não, ainda não tenho site" },
        { value: "redesign", label: "Sim, quero melhorar / refazer" },
        { value: "maintenance", label: "Sim, preciso de manutenção" },
      ],
      countryLabel: "País / região",
      countryPlaceholder: "Brasil, Portugal, EUA, Canadá...",
      budgetLabel: "Escopo de interesse",
      budgetOptional: "(opcional)",
      budgetPlaceholder: "Sob medida (a partir de $ 250)",
      selectedFeaturesLabel: "Itens selecionados:",
      descriptionLabel: "Descrição e observações",
      descriptionPlaceholder:
        "Conte o que sua empresa faz, o que precisa mostrar e se tem alguma observação...",
      submitting: "Enviando pedido...",
      submit: "Enviar por e-mail",
      requestsGoTo: "Pedidos enviados para",
      attachmentNote:
        "Se quiser enviar logotipo, fotos ou materiais, você pode mandar direto na conversa do WhatsApp.",
    },
    footer: {
      logoAlt: "Logo vertical da Monolith Design",
      tagline: "Web design e desenvolvimento",
      description:
        "Sites profissionais com domínio próprio para pequenos negócios que querem aparecer no Google e gerar mais orçamentos.",
      navTitle: "Navegação",
      contactTitle: "Contato",
      serviceArea: "Sediados no Brasil · Atendimento no Brasil, Portugal, EUA, Canadá e exterior.",
      rightsReserved: "Monolith Design. Todos os direitos reservados.",
      discipline: "Design · Engenharia · Estratégia",
    },
    floatingWhatsApp: {
      ariaLabel: "Falar com a Monolith Design no WhatsApp",
      tooltip: "Orçamento no WhatsApp",
      prefill: "Olá Monolith Design! Vim pelo site e gostaria de pedir um orçamento.",
    },
  },
  "pt-pt": {
    meta: {
      title: "Monolith Design | Criação de Sites Profissionais em Portugal e Brasil",
      description:
        "Criamos sites profissionais com domínio próprio (.pt, .com) para pequenos negócios em Portugal, Brasil, EUA e Canadá. Projetos sob orçamento a partir de $ 250.",
    },
    nav: {
      ariaPrimary: "Navegação principal",
      ariaMobile: "Navegação móvel",
      home: "Início",
      projects: "Sites feitos",
      services: "Serviços",
      about: "Quem Somos",
      blog: "Blog",
      contact: "Contacto",
      openMenu: "Abrir menu de navegação",
      closeMenu: "Fechar menu de navegação",
      logoAlt: "Logótipo da Monolith Design",
    },
    hero: {
      eyebrow: "Web design e desenvolvimento à medida",
      headlineSegments: [
        { text: "O teu cliente ", highlight: true },
        { text: "procurou-te " },
        { text: "no Google. ", highlight: true },
        { text: "Encontrou " },
        { text: "outra empresa.", highlight: true },
      ],
      subtitle:
        "Criamos sites profissionais para pequenos negócios que hoje dependem só de Instagram e WhatsApp, para quem procura o teu serviço te encontrar primeiro, confiar e pedir orçamento num clique.",
      primaryCta: "Quero o meu site",
      secondaryCta: "Ver projetos",
      showcasePrevious: "Mostrar site anterior",
      showcaseNext: "Mostrar próximo site",
      showcasePause: "Pausar troca de ecrãs",
      showcasePlay: "Retomar troca de ecrãs",
      showcaseTapHint: "Site real no computador e telemóvel",
    },
    proofStrip: [
      "Site feito à medida do teu negócio",
      "Domínio próprio incluído",
      "Pensado primeiro para telemóvel",
      "Contacto direto com quem cria",
      "Portugal · Brasil · EUA · Canadá",
    ],
    projects: {
      eyebrow: "Sites que já fizemos",
      heading: "Projetos reais publicados",
      subtitle:
        "Vê os sites que já criámos para negócios reais, com destaque para cada funcionalidade implementada e acesso direto no ar.",
      clientBadge: "Projeto real de cliente",
      includedLabel: "O que este site entrega",
      visitLive: "Visitar site no ar",
      wantSimilar: "Quero um site assim",
      clickToEnlarge: "Ampliar ecrã",
      screenshotsHeading: "Ecrãs do projeto",
      closePreview: "Fechar pré-visualização",
      visitLiveShort: "Visitar site",
      orderSimilar: "Quero um site assim",
      items: {
        "toronto-pizza": {
          category: "Pizzaria · Pedidos diretos",
          summary:
            "Site para pizzaria artesanal criado para apresentar a ementa, partilhar curiosidades e história da marca e encaminhar pedidos direto pelo WhatsApp sem comissões.",
          dynamicTags: [
            "Ementa digital",
            "Configurador interativo",
            "Pedidos no WhatsApp",
            "História e curiosidades",
            "Sem comissões",
          ],
          highlights: [
            "Fluxo de pedido direto no WhatsApp",
            "Configurador interativo de tamanhos e sabores",
            "História da casa, curiosidades e ementa organizada",
          ],
          screenshots: [
            {
              label: "Oferta principal",
              alt: "Ecrã inicial da Toronto Pizza com destaque para pizza artesanal e pedido direto",
            },
            {
              label: "Ementa",
              alt: "Grelha de ementa da Toronto Pizza com sabores clássicos e especiais",
            },
            {
              label: "Personalizar pedido",
              alt: "Configurador interativo da Toronto Pizza com envio para o WhatsApp",
            },
            {
              label: "Pedidos WhatsApp",
              alt: "Secção de vantagens para pedidos diretos via WhatsApp na Toronto Pizza",
            },
            {
              label: "História & curiosidades",
              alt: "Secção institucional da Toronto Pizza com fotografia de forno a lenha",
            },
          ],
        },
        "essencia-nutri": {
          category: "Saúde · Consultório de nutrição",
          summary:
            "Site leve e acolhedor para consultório de nutrição, com conteúdos organizados por área de atuação, design adaptado ao telemóvel e marcação online direta.",
          dynamicTags: [
            "Marcação online",
            "Conteúdo por aplicação",
            "Confirmação por e-mail",
            "Otimizado para telemóvel",
            "Contacto num clique",
          ],
          highlights: [
            "Marcação online integrada de consultas",
            "Conteúdos estruturados por área de atuação",
            "Leitura rápida no telemóvel e confirmação por e-mail",
          ],
          screenshots: [
            {
              label: "Apresentação",
              alt: "Ecrã inicial da Essência Nutri com fotografia e chamada para marcação",
            },
            {
              label: "Conteúdo por aplicação",
              alt: "Secção visual de alimentação saudável da Essência Nutri",
            },
            {
              label: "Marcação online",
              alt: "Formulário online de marcação de consulta da Essência Nutri",
            },
          ],
        },
      },
    },
    services: {
      eyebrow: "Serviços",
      heading: "O que fazemos pelo teu negócio",
      conversionLine: "O Instagram é montra. O site é a loja aberta 24 horas.",
      cardCta: "Pedir orçamento",
      items: [
        {
          index: "01",
          id: "sites",
          title: "Sites profissionais e institucionais",
          description:
            "Da página única ao site completo com várias páginas, portfólio, marcação online, formulário de orçamento e ligação direta ao WhatsApp.",
          whatsappTopic: "Sites profissionais e institucionais",
        },
        {
          index: "02",
          id: "social",
          title: "Gestão de redes sociais",
          description:
            "Criação e organização de publicações para feed, reels e stories. Cobrança por publicação ou pacote mensal com os materiais que enviares, sem tráfego pago.",
          whatsappTopic: "Gestão de redes sociais",
        },
        {
          index: "03",
          id: "maintenance",
          title: "Manutenção de sites",
          description:
            "Atualização de textos e fotos, ajustes de layout, correções técnicas e apoio contínuo após a entrega.",
          whatsappTopic: "Manutenção de sites",
        },
        {
          index: "04",
          id: "domain",
          title: "Domínio e publicação",
          description:
            "Compramos e registamos o domínio no teu nome e com os dados da tua empresa, tratamos da parte técnica e publicamos o site a funcionar.",
          whatsappTopic: "Domínio e publicação",
        },
        {
          index: "05",
          id: "art",
          title: "Design de artes e criativos",
          description:
            "Artes visuais para redes sociais, promoções, ementas e comunicação alinhadas com a identidade do teu site.",
          whatsappTopic: "Design de artes e criativos",
        },
      ],
    },
    persuasion: {
      eyebrow: "Presença que converte",
      headingSegments: [
        { text: "Quem tem site aparece, " },
        { text: "transmite confiança ", highlight: true },
        { text: "e fecha mais clientes." },
      ],
      lead: "Depender apenas do algoritmo das redes sociais limita quem descobre o teu negócio. Um site bem construído trabalha por ti todos os dias.",
      statements: [
        {
          index: "01",
          title: "Chega a quem já está à procura do teu serviço",
          description:
            "No Google, o cliente não está só a passar o tempo, quer resolver um problema agora. Ter site coloca a tua empresa à frente.",
        },
        {
          index: "02",
          title: "Credibilidade imediata antes da primeira mensagem",
          description:
            "Domínio próprio, serviços claros, trabalhos reais e avaliações do Google geram confiança antes mesmo de perguntarem o preço.",
        },
        {
          index: "03",
          title: "Pedidos de orçamento organizados no WhatsApp",
          description:
            "O teu site responde às dúvidas básicas 24 horas por dia e encaminha clientes prontos para avançar.",
        },
      ],
      closingCtaText: "Coloca o teu negócio à frente de quem está a pesquisar agora.",
      closingCtaButton: "Quero o meu site",
    },
    process: {
      eyebrow: "Como funciona",
      heading: "Simples do primeiro contacto à publicação",
      conversionLine: "Acompanha cada ponto do percurso até o site entrar no ar.",
      routeHint: "Clica numa etapa para ver o percurso",
      steps: [
        {
          index: "01",
          title: "Conversa inicial",
          description:
            "Contas o que fazes, quem atendes e tiras todas as dúvidas sem questionários longos nem termos técnicos.",
        },
        {
          index: "02",
          title: "Proposta e orçamento",
          description:
            "Definimos juntos a estrutura ideal consoante o serviço pretendido e apresentamos o orçamento e prazo antes de avançar.",
        },
        {
          index: "03",
          title: "Design e ajustes",
          description:
            "Desenvolvemos o site à medida para telemóvel e computador, afinando cada detalhe contigo.",
        },
        {
          index: "04",
          title: "Domínio e entrega no ar",
          description:
            "Registamos o domínio no teu nome, publicamos tudo a funcionar e entregamos pronto a receber contactos.",
        },
      ],
    },
    capabilities: {
      eyebrow: "O que o teu site pode ter",
      heading: "Tudo o que o teu site pode incluir",
      intro:
        "Cada projeto é planeado à medida do teu negócio, vê os recursos e integrações que podemos incluir no teu site.",
      priceRuleBadge: "Sob orçamento · A partir de $ 250",
      priceRuleText:
        "Fazemos cada projeto sob orçamento consoante o que precisas, com projetos a partir de $ 250. Recebes a proposta antes de decidir.",
      ctaButton: "Pedir orçamento pelo formulário",
      whatsappDirectButton: "Falar no WhatsApp",
      items: [
        {
          id: "homepage",
          title: "Página inicial institucional",
          detail: "Apresentação clara do negócio, serviços e contacto.",
          impact: "Base do site",
        },
        {
          id: "responsive",
          title: "Layout responsivo para telemóvel e PC",
          detail: "Leitura rápida e adaptada a qualquer ecrã.",
          impact: "Incluído em todos",
        },
        {
          id: "custom-brand",
          title: "Design personalizado com a tua marca",
          detail: "Cores, tipografia e aspeto alinhados ao teu negócio.",
          impact: "Personalização",
        },
        {
          id: "whatsapp",
          title: "Botão flutuante e ligações WhatsApp",
          detail: "Cliente contacta num clique com mensagem pronta.",
          impact: "Conversão direta",
        },
        {
          id: "google-maps",
          title: "Google Maps e avaliações do Google",
          detail: "Localização clara e prova de clientes satisfeitos.",
          impact: "Confiança local",
        },
        {
          id: "quote-form",
          title: "Formulário de orçamento ou marcação",
          detail: "Pedidos organizados enviados direto para o teu e-mail.",
          impact: "Captação direta",
        },
        {
          id: "portfolio-menu",
          title: "Portfólio, projetos ou ementa",
          detail: "Mostra trabalhos reais, antes e depois ou produtos.",
          impact: "Secções extra",
        },
        {
          id: "blog-seo",
          title: "Blog / notícias e SEO básico e avançado",
          detail: "Estrutura pensada para aparecer nas pesquisas do Google.",
          impact: "Visibilidade",
        },
        {
          id: "domain-setup",
          title: "Domínio próprio incluído e publicação",
          detail: "Compra, registo em teu nome e colocação no ar.",
          impact: "Endereço próprio",
        },
      ],
    },
    domain: {
      eyebrow: "Domínio incluído & alcance",
      heading: "O teu site com endereço próprio.",
      body: "Compramos e registamos o domínio por ti com os teus dados e informações da empresa. O teu negócio ganha um endereço como oteunegocio.pt, oteunegocio.com ou oteunegocio.com.br.",
      bullets: [
        "Domínio .pt, .com, .com.br e outros consoante o teu país",
        "Registo em teu nome com explicação clara de utilização",
        "Site publicado e a funcionar no teu domínio",
      ],
      browserLabel: "Exemplo de endereço profissional",
      internationalText:
        "Com base no Brasil, atendemos clientes em Portugal, Brasil, EUA, Canadá e outros países.",
      regions: ["Portugal", "Brasil", "EUA", "Canadá", "Outros países"],
    },
    about: {
      eyebrow: "Quem somos",
      heading: "Um estúdio focado. Atenção do tamanho do teu projeto.",
      p1: "A Monolith Design nasceu para tornar sites profissionais acessíveis a pequenos negócios. Aqui falas diretamente com quem desenha e desenvolve o teu site, sem intermediários.",
      p2: "Já entregámos sites reais para negócios locais, de pizzaria artesanal a consultório de nutrição, sempre com design limpo, rapidez no telemóvel e caminho claro para novos orçamentos.",
      behindTitle: "Quem está por trás",
      behindBody:
        "Cada projeto é acompanhado de perto do primeiro contacto à publicação, unindo design sólido, código leve e foco em resultados práticos.",
      logoAlt: "Logótipo vertical da Monolith Design",
      cta: "Falar com o estúdio",
      pillars: [
        {
          title: "Design",
          description: "Aspeto limpo e marcante que transmite confiança nos primeiros segundos.",
        },
        {
          title: "Engenharia",
          description: "Código leve para abrir rápido no telemóvel e funcionar sem falhas.",
        },
        {
          title: "Estratégia",
          description: "Estrutura pensada para explicar o serviço e gerar pedidos.",
        },
      ],
    },
    faq: {
      eyebrow: "Perguntas frequentes",
      heading: "Respostas diretas antes de decidires",
      conversionLine: "Tudo esclarecido com transparência antes de iniciarmos o projeto.",
      items: [
        {
          question: "Como é que o meu site aparece à frente da concorrência no Google?",
          answer:
            "Não podemos prometer literalmente o primeiro lugar, porque ninguém controla o algoritmo do Google. O que garantimos é construir o site com SEO básico e avançado bem estruturado: quando alguém pesquisa pelos teus serviços, o site recomenda a tua empresa com clareza e ajuda-te a sair na frente de concorrentes sem site.",
        },
        {
          question: "Quanto custa fazer um site?",
          answer:
            "Trabalhamos sob orçamento consoante o tamanho e os recursos necessários, com projetos a partir de $ 250. Recebes a proposta fechada antes de decidir.",
        },
        {
          question: "Quanto tempo demora a ficar pronto?",
          answer:
            "Projetos mais simples ficam prontos em 4 a 5 dias. Projetos mais completos levam de 1 semana a 2 semanas e meia, consoante o que precisas.",
        },
        {
          question: "O site funciona bem no telemóvel e no computador?",
          answer:
            "Sim. Todo o layout é pensado e testado para funcionar rápido e bem tanto no telemóvel como no computador.",
        },
        {
          question: "O domínio fica registado em meu nome?",
          answer:
            "Sim. Compramos e registamos o domínio com o teu nome e os dados do teu negócio, e explicamos tudo de forma clara.",
        },
        {
          question: "Posso pedir alterações depois da entrega?",
          answer:
            "Sim. Atualizações e ajustes após a publicação entram no serviço de manutenção de sites, com orçamento ajustado ao pedido.",
        },
        {
          question: "Fazem gestão de redes sociais e artes?",
          answer:
            "Sim. Fazemos design de artes e gestão de feed, reels e stories por publicação ou pacote mensal com os materiais que enviares (não fazemos gravação presencial nem tráfego pago).",
        },
        {
          question: "Atendem clientes fora do Brasil?",
          answer:
            "Sim. Atendemos Portugal e região, Brasil, Estados Unidos, Canadá e outros países, mantendo a mesma lógica de orçamento e domínio local.",
        },
        {
          question: "Que meios de pagamento aceitam?",
          answer:
            "Aceitamos Pix (no Brasil), cartão, PayPal e outras opções configuradas consoante o teu país, combinadas no orçamento.",
        },
        {
          question: "É possível integrar WhatsApp, formulário, Google Maps e avaliações?",
          answer:
            "Sim. Integramos botões de WhatsApp, formulário de orçamento, localização no Google Maps, avaliações do Google e outros sistemas.",
        },
      ],
    },
    finalCta: {
      eyebrow: "Pesquisa ativa agora",
      heading:
        "O teu próximo cliente está a pesquisar no Google agora. Vamos colocar-te à frente dele?",
      subtitle:
        "Quando alguém pesquisa por um serviço como o teu, em Portugal, no Brasil ou nos EUA, quem aparece com um site profissional ganha o primeiro contacto.",
      searchCaption:
        "Exemplo real de pesquisa: sugestões regionais e destaque para negócios com site.",
      primaryButton: "Pedir orçamento no WhatsApp",
      secondaryLink: "ou preencher orçamento por etapas",
      whatsappPrefill: "Olá Monolith Design! Quero pedir um orçamento para o site do meu negócio.",
    },
    contact: {
      eyebrow: "Orçamento por etapas",
      heading: "Pede o teu orçamento sem compromisso.",
      subtitle:
        "Preenche em 4 passos simples e conclui diretamente no WhatsApp, ou envia por e-mail.",
      whatsappLabel: "WhatsApp",
      whatsappTag: "Mais rápido",
      messageWhatsApp: "Chamar no WhatsApp",
      directEmailLabel: "E-mail",
      instagramLabel: "Instagram",
      messageInstagram: "Chamar no Instagram",
      stepLabels: ["Os teus dados", "Serviço", "Detalhes", "WhatsApp"],
      nextStep: "Etapa seguinte",
      prevStep: "Voltar",
      finishOnWhatsApp: "Enviar agora no WhatsApp",
      sendByEmailOption: "Enviar também por e-mail",
      readySummaryTitle: "Tudo pronto para falar no WhatsApp!",
      readySummarySubtitle:
        "Revê o resumo abaixo e clica para abrir o WhatsApp com os dados preenchidos, ou envia também por e-mail.",
      deliveredBadge: "Pedido enviado",
      deliveredTitle: "Recebemos o teu pedido por e-mail.",
      deliveredBodyBefore: "As informações foram enviadas para ",
      deliveredBodyAfter: ". Vamos analisar e responder em breve.",
      sendAnother: "Enviar outro pedido",
      mailtoBadge: "Pronto para enviar por e-mail",
      mailtoTitle: "Conclui o envio na tua aplicação de e-mail",
      mailtoBodyBefore: "Preparámos a tua mensagem completa endereçada a ",
      openEmailApp: "Abrir aplicação de e-mail",
      copiedBrief: "Resumo copiado",
      copyBrief: "Copiar resumo",
      editForm: "Editar etapas",
      fullNameLabel: "Nome",
      fullNamePlaceholder: "O teu nome completo",
      emailLabel: "E-mail",
      emailPlaceholder: "tu@empresa.pt",
      phoneLabel: "Telemóvel / WhatsApp",
      phoneOptional: "(opcional)",
      phonePlaceholder: "+351 912 345 678",
      companyLabel: "Nome da empresa",
      companyPlaceholder: "Nome do teu negócio",
      websiteTypeLabel: "Que serviço precisas?",
      websiteTypePlaceholder: "Seleciona o serviço",
      hasWebsiteLabel: "Já tens site?",
      hasWebsitePlaceholder: "Seleciona uma opção",
      hasWebsiteOptions: [
        { value: "no", label: "Não, ainda não tenho site" },
        { value: "redesign", label: "Sim, quero melhorar / refazer" },
        { value: "maintenance", label: "Sim, preciso de manutenção" },
      ],
      countryLabel: "País / região",
      countryPlaceholder: "Portugal, Brasil, EUA, Canadá...",
      budgetLabel: "Escopo de interesse",
      budgetOptional: "(opcional)",
      budgetPlaceholder: "À medida (a partir de $ 250)",
      selectedFeaturesLabel: "Itens selecionados:",
      descriptionLabel: "Descrição e observações",
      descriptionPlaceholder:
        "Conta o que a tua empresa faz, o que precisa no site e alguma observação...",
      submitting: "A enviar pedido...",
      submit: "Enviar por e-mail",
      requestsGoTo: "Pedidos enviados para",
      attachmentNote:
        "Se quiseres enviar logótipo ou fotos, podes mandar diretamente na conversa do WhatsApp.",
    },
    footer: {
      logoAlt: "Logótipo vertical da Monolith Design",
      tagline: "Web design e desenvolvimento",
      description:
        "Sites profissionais com domínio próprio para pequenos negócios que querem aparecer no Google e gerar mais pedidos.",
      navTitle: "Navegação",
      contactTitle: "Contacto",
      serviceArea: "Com base no Brasil · Atendimento em Portugal, Brasil, EUA, Canadá e exterior.",
      rightsReserved: "Monolith Design. Todos os direitos reservados.",
      discipline: "Design · Engenharia · Estratégia",
    },
    floatingWhatsApp: {
      ariaLabel: "Falar com a Monolith Design no WhatsApp",
      tooltip: "Orçamento no WhatsApp",
      prefill: "Olá Monolith Design! Vim pelo site e gostaria de pedir um orçamento.",
    },
  },
  en: {
    meta: {
      title: "Monolith Design | Professional Websites for Small Businesses",
      description:
        "Custom websites with your own domain for small businesses in Brazil, Portugal, the US, Canada, and worldwide. Tailored quotes starting from $250.",
    },
    nav: {
      ariaPrimary: "Primary navigation",
      ariaMobile: "Mobile navigation",
      home: "Home",
      projects: "Projects",
      services: "Services",
      about: "About",
      blog: "Blog",
      contact: "Contact",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      logoAlt: "Monolith Design logo",
    },
    hero: {
      eyebrow: "Custom web design & development",
      headlineSegments: [
        { text: "Your customer ", highlight: true },
        { text: "searched " },
        { text: "Google. ", highlight: true },
        { text: "They found " },
        { text: "another company.", highlight: true },
      ],
      subtitle:
        "We build professional websites for small businesses relying only on Instagram and WhatsApp, so people searching for your service find you first, trust you immediately, and request a quote.",
      primaryCta: "I want my website",
      secondaryCta: "View projects",
      showcasePrevious: "Show previous website",
      showcaseNext: "Show next website",
      showcasePause: "Pause screen showcase",
      showcasePlay: "Play screen showcase",
      showcaseTapHint: "Live website on desktop & mobile",
    },
    proofStrip: [
      "Tailored to your business",
      "Custom domain included",
      "Built mobile-first",
      "Direct contact with the maker",
      "Brazil · Portugal · USA · Canada",
    ],
    projects: {
      eyebrow: "Websites we have built",
      heading: "Live client projects",
      subtitle:
        "Explore real websites built for real local businesses, with a breakdown of every capability delivered inside each project.",
      clientBadge: "Real client project",
      includedLabel: "What this site delivers",
      visitLive: "Visit live site",
      wantSimilar: "I want a site like this",
      clickToEnlarge: "Enlarge screen",
      screenshotsHeading: "Project screens",
      closePreview: "Close preview",
      visitLiveShort: "Visit site",
      orderSimilar: "Want a site like this",
      items: {
        "toronto-pizza": {
          category: "Pizzeria · Direct ordering",
          summary:
            "Wood-fired pizzeria website crafted to display the menu, share the brand story and house trivia, and drive commission-free WhatsApp orders.",
          dynamicTags: [
            "Digital menu",
            "Order builder",
            "Direct WhatsApp",
            "Brand story & trivia",
            "Zero app fees",
          ],
          highlights: [
            "Direct WhatsApp ordering flow",
            "Interactive pizza size, crust & flavor builder",
            "Storytelling, house trivia & structured menu",
          ],
          screenshots: [
            {
              label: "Hero offer",
              alt: "Toronto Pizza hero screen featuring wood-fired pizza and direct order callout",
            },
            {
              label: "Menu grid",
              alt: "Toronto Pizza menu grid showcasing classic and signature pizzas",
            },
            {
              label: "Order builder",
              alt: "Toronto Pizza interactive pizza order builder connected to WhatsApp",
            },
            {
              label: "WhatsApp perks",
              alt: "Toronto Pizza direct WhatsApp ordering perks section",
            },
            {
              label: "Story & trivia",
              alt: "Toronto Pizza brand story section with brick-oven photography",
            },
          ],
        },
        "essencia-nutri": {
          category: "Healthcare · Nutrition clinic",
          summary:
            "Calm, editorial nutrition clinic website organizing content by care specialty, natural imagery, mobile-first reading, and online appointment booking.",
          dynamicTags: [
            "Online booking",
            "Specialty content",
            "Email confirmation",
            "Mobile-first layout",
            "1-click contact",
          ],
          highlights: [
            "Integrated online appointment booking",
            "Content structured by specialty & service area",
            "Fast mobile layout with structured email confirmation",
          ],
          screenshots: [
            {
              label: "Hero section",
              alt: "Essência Nutri hero screen with portrait photography and booking CTA",
            },
            {
              label: "Specialty content",
              alt: "Essência Nutri healthy food lifestyle banner",
            },
            {
              label: "Online booking",
              alt: "Essência Nutri online appointment request form",
            },
          ],
        },
      },
    },
    services: {
      eyebrow: "Services",
      heading: "What we do for your business",
      conversionLine: "Instagram is the window display. Your website is the store.",
      cardCta: "Request quote",
      items: [
        {
          index: "01",
          id: "sites",
          title: "Professional & business websites",
          description:
            "From focused landing pages to multi-page websites with portfolios, online booking, quote forms, and WhatsApp integration.",
          whatsappTopic: "Professional & business websites",
        },
        {
          index: "02",
          id: "social",
          title: "Social media management",
          description:
            "Creation and scheduling of feed, reels, and story posts per post or monthly plan using the media you send, no on-site filming or paid ads management.",
          whatsappTopic: "Social media management",
        },
        {
          index: "03",
          id: "maintenance",
          title: "Website maintenance",
          description:
            "Content updates, layout tweaks, technical fixes, and ongoing support after launch so your site stays sharp.",
          whatsappTopic: "Website maintenance",
        },
        {
          index: "04",
          id: "domain",
          title: "Domain & publishing",
          description:
            "We purchase and register your domain under your name and business details, handle setup, and launch your live website.",
          whatsappTopic: "Domain & publishing",
        },
        {
          index: "05",
          id: "art",
          title: "Visual & creative design",
          description:
            "Custom graphics for social channels, promotions, menus, and branded assets tailored to match your website.",
          whatsappTopic: "Visual & creative design",
        },
      ],
    },
    persuasion: {
      eyebrow: "Built to convert",
      headingSegments: [
        { text: "A strong website gets you found, " },
        { text: "builds instant trust ", highlight: true },
        { text: "and brings more clients." },
      ],
      lead: "Relying strictly on social algorithms limits who discovers your business. A clear website works for you around the clock.",
      statements: [
        {
          index: "01",
          title: "Reach people already searching to hire",
          description:
            "On Google, customers are not casually scrolling, they want someone to solve their problem right now. Your site puts you in the running.",
        },
        {
          index: "02",
          title: "Look established before the first hello",
          description:
            "Your own domain, clear service pages, real photography, and Google Reviews make customers trust your business before asking about price.",
        },
        {
          index: "03",
          title: "Qualified leads directly in WhatsApp",
          description:
            "Your site answers basic questions 24/7 and routes ready-to-buy visitors directly to your chat.",
        },
      ],
      closingCtaText: "Put your business in front of the customers searching right now.",
      closingCtaButton: "I want my website",
    },
    process: {
      eyebrow: "How it works",
      heading: "Simple from first chat to launch",
      conversionLine: "Follow the studio map from idea to your live domain.",
      routeHint: "Select any milestone along the route",
      steps: [
        {
          index: "01",
          title: "Initial chat",
          description:
            "Tell us what your business does, ask every question freely, and skip endless tech forms.",
        },
        {
          index: "02",
          title: "Scope & quote",
          description:
            "We map out the right structure for your goals and agree on timeline and quote before starting.",
        },
        {
          index: "03",
          title: "Design & polish",
          description:
            "We design and build your website around mobile speed, clarity, and fine-tuned adjustments with you.",
        },
        {
          index: "04",
          title: "Domain & live launch",
          description:
            "We register your domain in your name, publish the finished site, and hand it over ready for customers.",
        },
      ],
    },
    capabilities: {
      eyebrow: "What your website can include",
      heading: "Everything your website can include",
      intro:
        "Every project is tailored to your business goals, explore the capabilities and integrations we can structure into your website.",
      priceRuleBadge: "Custom quote · Starting from $ 250",
      priceRuleText:
        "Every project is quoted based on your pages and features, starting from $ 250. You review the complete quote before deciding.",
      ctaButton: "Request quote via form",
      whatsappDirectButton: "Chat on WhatsApp",
      items: [
        {
          id: "homepage",
          title: "Institutional homepage",
          detail: "Clear presentation of your business, services, and offer.",
          impact: "Foundation",
        },
        {
          id: "responsive",
          title: "Mobile & desktop responsive layout",
          detail: "Fast, clean reading on phones, tablets, and laptops.",
          impact: "Included in all",
        },
        {
          id: "custom-brand",
          title: "Custom visual identity styling",
          detail: "Tailored colors, typography, and layout matched to you.",
          impact: "Brand fit",
        },
        {
          id: "whatsapp",
          title: "Floating WhatsApp & direct links",
          detail: "Visitors reach you in 1 tap with a pre-filled message.",
          impact: "Fast conversion",
        },
        {
          id: "google-maps",
          title: "Google Maps & Google Reviews",
          detail: "Clear location map plus real social proof.",
          impact: "Local trust",
        },
        {
          id: "quote-form",
          title: "Quote or booking form",
          detail: "Organized inquiries delivered straight to your inbox.",
          impact: "Lead capture",
        },
        {
          id: "portfolio-menu",
          title: "Portfolio, projects or menu",
          detail: "Showcase real projects, before/after shots, or items.",
          impact: "Extra sections",
        },
        {
          id: "blog-seo",
          title: "Blog & basic-to-advanced SEO",
          detail: "Technical & content structure built to rank in Google.",
          impact: "Search reach",
        },
        {
          id: "domain-setup",
          title: "Custom domain & full launch",
          detail: "Domain purchase, registration in your name & hosting setup.",
          impact: "Own address",
        },
      ],
    },
    domain: {
      eyebrow: "Domain included & global reach",
      heading: "Your website with its own address.",
      body: "We purchase and register the domain in your name with your business details. Your company gets a clean URL like yourbusiness.com, yourbusiness.pt, or yourbusiness.com.br.",
      bullets: [
        ".com, .pt, .com.br and local extensions suited to your country",
        "Registered under your business name with clear ownership guidance",
        "Published live and ready for customers anywhere",
      ],
      browserLabel: "Professional address example",
      internationalText:
        "Based in Brazil, serving clients across Brazil, Portugal, the United States, Canada, and worldwide.",
      regions: ["Brazil", "Portugal", "USA", "Canada", "Worldwide"],
    },
    about: {
      eyebrow: "About us",
      heading: "A focused studio. Attention as big as your project.",
      p1: "Monolith Design was built to make high-craft websites accessible to small businesses. You speak directly with the person designing and building your website, no middlemen or ticket queues.",
      p2: "We have shipped real websites for local businesses, from a brick-oven pizzeria to a nutrition clinic, always focused on clean visuals, fast mobile speed, and real quote inquiries.",
      behindTitle: "Behind the studio",
      behindBody:
        "Every project is guided closely from the first chat to launch, pairing crisp aesthetics, lean engineering, and practical business outcomes.",
      logoAlt: "Monolith Design vertical logo",
      cta: "Talk to the studio",
      pillars: [
        {
          title: "Design",
          description: "Sharp visual presence that earns credibility in seconds.",
        },
        {
          title: "Engineering",
          description: "Lean code built to open fast on mobile and run reliably.",
        },
        {
          title: "Strategy",
          description: "Clear page structure crafted to turn searches into quotes.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Clear answers before you decide",
      conversionLine: "Straightforward answers, no hidden fine print.",
      items: [
        {
          question: "How does my website show up ahead of competitors on Google?",
          answer:
            "No one can literally promise the #1 spot because Google controls its algorithm. What we guarantee is building your site with solid basic and advanced SEO practices, structured headings, speed, and relevant service info, so your business is easily found and stands ahead of competitors relying only on social media.",
        },
        {
          question: "How much does a website cost?",
          answer:
            "Every project is quoted based on the scope and features you choose, starting from $ 250. You receive a clear quote before making any commitment.",
        },
        {
          question: "How long does it take to build?",
          answer:
            "Simpler websites are typically ready in 4 to 5 days. Larger multi-section builds take 1 to 2.5 weeks depending on project requirements.",
        },
        {
          question: "Does the website work on both mobile phones and computers?",
          answer:
            "Yes. Every layout is designed and tested to load quickly and look crisp on mobile phones as well as desktop computers.",
        },
        {
          question: "Is the domain registered in my name?",
          answer:
            "Yes. We purchase and register the domain using your name and business details, and walk you through how everything stays linked to you.",
        },
        {
          question: "Can I request updates after the site launches?",
          answer:
            "Yes. Post-launch edits and ongoing updates are handled through our website maintenance service with a clear quote per update or plan.",
        },
        {
          question: "Do you handle social media management and graphics?",
          answer:
            "Yes. We offer creative asset design plus feed, reels, and story management billed per post or monthly using photos/videos you provide (we do not do on-site filming or paid ads).",
        },
        {
          question: "Do you work with clients outside Brazil?",
          answer:
            "Yes. We build websites for businesses in Portugal, Brazil, the United States, Canada, and worldwide with matching local domains and pricing.",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept Pix (in Brazil), cards, PayPal, and localized checkout options configured according to your country and agreed alongside your quote.",
        },
        {
          question: "Can you integrate WhatsApp, forms, Google Maps, and reviews?",
          answer:
            "Yes. We integrate WhatsApp buttons, custom quote forms, Google Maps, Google Reviews, and other tools your business needs.",
        },
      ],
    },
    finalCta: {
      eyebrow: "Active searches right now",
      heading: "Your next customer is searching Google right now. Ready to show up first?",
      subtitle:
        "When people search for a business like yours, in Brazil, Portugal, the US, or Canada, the company with a clear website wins the call.",
      searchCaption:
        "Real search intent example: regional recommendations and top organic visibility.",
      primaryButton: "Request quote on WhatsApp",
      secondaryLink: "or fill out the step-by-step form",
      whatsappPrefill:
        "Hello Monolith Design! I would like to request a quote for my business website.",
    },
    contact: {
      eyebrow: "Step-by-step quote",
      heading: "Request a no-obligation quote.",
      subtitle:
        "Complete 4 quick steps and jump straight to WhatsApp, or send via email if you prefer.",
      whatsappLabel: "WhatsApp",
      whatsappTag: "Fastest",
      messageWhatsApp: "Message on WhatsApp",
      directEmailLabel: "Email",
      instagramLabel: "Instagram",
      messageInstagram: "Message on Instagram",
      stepLabels: ["Basic info", "Service", "Details", "WhatsApp"],
      nextStep: "Next step",
      prevStep: "Back",
      finishOnWhatsApp: "Send now on WhatsApp",
      sendByEmailOption: "Also send by email",
      readySummaryTitle: "Everything is ready for WhatsApp!",
      readySummarySubtitle:
        "Review your brief below and tap to open WhatsApp with your details pre-filled, or send a copy by email.",
      deliveredBadge: "Request sent",
      deliveredTitle: "Your brief was delivered by email.",
      deliveredBodyBefore: "Your details were sent to ",
      deliveredBodyAfter: ". We will review them and reply shortly.",
      sendAnother: "Send another request",
      mailtoBadge: "Ready to send via email",
      mailtoTitle: "Open your email app to send",
      mailtoBodyBefore: "We prepared your full brief addressed to ",
      openEmailApp: "Open email app",
      copiedBrief: "Brief copied",
      copyBrief: "Copy summary",
      editForm: "Edit steps",
      fullNameLabel: "Name",
      fullNamePlaceholder: "Your full name",
      emailLabel: "Email",
      emailPlaceholder: "you@company.com",
      phoneLabel: "Phone / WhatsApp",
      phoneOptional: "(optional)",
      phonePlaceholder: "+1 / +351 / +55 ...",
      companyLabel: "Company name",
      companyPlaceholder: "Your business name",
      websiteTypeLabel: "Which service do you need?",
      websiteTypePlaceholder: "Select service",
      hasWebsiteLabel: "Already have a website?",
      hasWebsitePlaceholder: "Select an option",
      hasWebsiteOptions: [
        { value: "no", label: "No, starting from scratch" },
        { value: "redesign", label: "Yes, looking to improve / redesign" },
        { value: "maintenance", label: "Yes, need maintenance" },
      ],
      countryLabel: "Country / region",
      countryPlaceholder: "Brazil, Portugal, USA, Canada...",
      budgetLabel: "Preferred scope",
      budgetOptional: "(optional)",
      budgetPlaceholder: "Custom scope (from $ 250)",
      selectedFeaturesLabel: "Selected items:",
      descriptionLabel: "Project description & notes",
      descriptionPlaceholder:
        "Tell us what your business does, what the site needs, and any extra notes...",
      submitting: "Sending...",
      submit: "Send via email",
      requestsGoTo: "Requests sent to",
      attachmentNote:
        "If you have a logo or photos ready, you can send them directly inside our WhatsApp chat.",
    },
    footer: {
      logoAlt: "Monolith Design vertical logo",
      tagline: "Web design and development",
      description:
        "Professional websites with custom domain included for small businesses ready to show up on Google and win more quotes.",
      navTitle: "Navigation",
      contactTitle: "Contact",
      serviceArea: "Based in Brazil · Serving Brazil, Portugal, the US, Canada, and worldwide.",
      rightsReserved: "Monolith Design. All rights reserved.",
      discipline: "Design · Engineering · Strategy",
    },
    floatingWhatsApp: {
      ariaLabel: "Chat with Monolith Design on WhatsApp",
      tooltip: "Quote on WhatsApp",
      prefill: "Hello Monolith Design! I visited your website and would like to request a quote.",
    },
  },
};
