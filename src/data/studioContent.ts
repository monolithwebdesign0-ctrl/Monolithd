export const BRAND_LOGO_HORIZONTAL = "/assets/brand/monolith-logo-horizontal.png";
export const BRAND_LOGO_VERTICAL = "/assets/brand/monolith-logo-vertical.png";
export const BRAND_MARK = "/assets/brand/monolith-mark.png";
export const OFFICIAL_LOGO_PATH = BRAND_LOGO_HORIZONTAL;

export const HERO_STATUE_IMAGE = "/assets/images/hero_statue_emerald.jpg";
export const EDITORIAL_STATUE_IMAGE = "/assets/images/editorial_statue_emerald.jpg";
export const PERSUASION_CLIENT_IMAGE = "/assets/images/persuasion_client_phone.jpg";
export const PERSUASION_GOOGLE_HAND_IMAGE = "/assets/images/persuasion_google_hand.jpg";
export const CAPABILITIES_ART_IMAGE = "/assets/images/capabilities_showcase_art.jpg";
export const FAQ_SCENE_IMAGE = "/assets/images/faq_editorial_scene.jpg";
export const PROCESS_DOMAIN_SCENE_IMAGE = "/assets/images/process_domain_scene.jpg";
export const DOMAIN_GLOBE_SCENE_IMAGE = "/assets/images/domain_globe_scene.jpg";
export const STUDIO_EMERALD_WAVES_IMAGE = "/assets/images/studio_emerald_waves.jpg";
export const GOOGLE_SEARCH_SHOWCASE_IMAGE = "/assets/images/google_search_showcase.jpg";
export const GOOGLE_WORDMARK_IMAGE = "/assets/devices/google-wordmark.png";
export const LAPTOP_FRONT_IMAGE = "/assets/devices/laptop-front.png";
export const PHONE_FRONT_IMAGE = "/assets/devices/phone-front.png";
export const WHATSAPP_ICON_IMAGE = "/assets/devices/whatsapp-icon.png";

export const HERO_SHOWCASE_PRINTS: Record<string, { desktop: string; mobile: string }> = {
  "toronto-pizza": {
    desktop: "/assets/projects/toronto-pc.png",
    mobile: "/assets/projects/toronto-mobile.png",
  },
  "essencia-nutri": {
    desktop: "/assets/projects/essencia-pc.png",
    mobile: "/assets/projects/essencia-mobile.png",
  },
};

export const STUDIO_CONTACT = {
  email: "monolithwebdesign0@gmail.com",
  instagramHandle: "monolith_web",
  instagramUrl: "https://www.instagram.com/monolith_web/",
  phoneDisplay: "(91) 98191-8172",
  whatsappUrl: "https://wa.me/5591981918172",
  siteUrl: "https://monolithdesignweb.com",
} as const;

export interface BlogSlide {
  slideNumber: string;
  tag: string;
  headline: string;
  accentWord: string;
  summary: string;
  bullets: string[];
  queryChip?: string;
}

export const BLOG_POSTS = [
  {
    id: "sites-para-marcenaria-portugal",
    pt: {
      category: "Presença no Google · Pequenos negócios",
      title: "O seu próximo cliente pesquisa no Google antes de mandar mensagem.",
      body: "Quem busca cozinhas planejadas, móveis sob medida ou serviços especializados compara portfólios e procura confiança antes de chamar no WhatsApp. No Instagram o post some no feed em poucos dias. Em um site profissional seus trabalhos reais, antes e depois, regiões atendidas e pedidos de orçamento ficam organizados e prontos para converter 24h.",
      callToAction:
        "Quer ver como ficaria o seu site? Preparamos uma prévia sem compromisso com seus projetos em destaque.",
      slides: [
        {
          slideNumber: "01 / 04",
          tag: "Cozinhas e serviços sob medida",
          headline: "Antes da mensagem, ele pesquisa ",
          accentWord: "no Google.",
          summary:
            "Antes de chamar sua empresa, o cliente compara quem transmite mais seriedade na busca.",
          bullets: ["Pesquisa local ativa", "Primeiro contato qualificado"],
          queryChip: "cozinhas sob medida perto de mim",
        },
        {
          slideNumber: "02 / 04",
          tag: "Decisão de alto valor",
          headline: "Não se compra ",
          accentWord: "por impulso.",
          summary:
            "Antes do primeiro contato, o cliente quer ver estrutura real para decidir com segurança:",
          bullets: [
            "Trabalhos reais: acabamentos e detalhe",
            "Confiança: quem fez e onde atende",
            "Orçamento direto: sem perseguir mensagens",
          ],
        },
        {
          slideNumber: "03 / 04",
          tag: "Feed vs. Site próprio",
          headline: "No Instagram, desaparece. ",
          accentWord: "No site, fica.",
          summary: "Seu site organiza tudo o que o cliente precisa em um único endereço próprio:",
          bullets: [
            "Google e Maps: você aparece na pesquisa",
            "Antes e depois: portfólio sempre visível",
            "Contato em um clique: orçamento direto",
          ],
        },
        {
          slideNumber: "04 / 04",
          tag: "Monolith Design",
          headline: "Quer ver como ",
          accentWord: "ficaria?",
          summary:
            "Preparamos uma prévia sem compromisso com os seus principais serviços e trabalhos em destaque.",
          bullets: [
            "Layout próprio para celular e computador",
            "Domínio próprio + botão direto no WhatsApp",
          ],
        },
      ] satisfies BlogSlide[],
    },
    "pt-pt": {
      category: "Presença no Google · Portugal e Brasil",
      title: "O teu próximo cliente pesquisa no Google antes de te mandar mensagem.",
      body: "Quem procura cozinhas por medida, móveis por medida ou serviços especializados compara portfólios e procura confiança antes de enviar mensagem. No Instagram o conteúdo desaparece no feed, mas num site profissional os teus trabalhos reais, antes e depois, zonas onde trabalhas e pedidos de orçamento ficam sempre visíveis.",
      callToAction:
        "Queres ver como ficaria o teu site? Preparamos uma prévia sem compromisso com os teus trabalhos em destaque.",
      slides: [
        {
          slideNumber: "01 / 04",
          tag: "Cozinhas por medida",
          headline: "Antes da mensagem, ele pesquisa ",
          accentWord: "no Google.",
          summary:
            "Antes de contactar a tua empresa, o cliente compara quem transmite mais confiança na pesquisa.",
          bullets: ["Pesquisa local no Google", "Contacto mais qualificado"],
          queryChip: "cozinhas por medida perto de mim",
        },
        {
          slideNumber: "02 / 04",
          tag: "Decisão de milhares",
          headline: "Não se compra ",
          accentWord: "por impulso.",
          summary:
            "Antes do primeiro contacto, o cliente procura provas concretas antes de pedir orçamento:",
          bullets: [
            "Trabalhos reais: acabamentos e detalhe",
            "Confiança: quem fez, onde trabalha",
            "Orçamento direto: sem andar a perseguir mensagens",
          ],
        },
        {
          slideNumber: "03 / 04",
          tag: "Feed vs. Site",
          headline: "No Instagram, desaparece. ",
          accentWord: "No site, fica.",
          summary: "O teu site mantém o portfólio organizado e acessível todos os dias:",
          bullets: [
            "Google e Maps: apareces na pesquisa",
            "Antes e depois: sempre visível",
            "Contacto num clique: orçamento direto",
          ],
        },
        {
          slideNumber: "04 / 04",
          tag: "Monolith Design",
          headline: "Queres ver como ",
          accentWord: "ficaria?",
          summary: "Preparamos uma prévia sem compromisso, com os teus trabalhos em destaque.",
          bullets: [
            "Adaptado ao telemóvel e computador",
            "Domínio próprio (.pt / .com) + WhatsApp direto",
          ],
        },
      ] satisfies BlogSlide[],
    },
    en: {
      category: "Google Visibility · Small Business",
      title: "Your next client searches on Google before sending you a message.",
      body: "Customers hiring custom kitchens, joinery, or local specialists compare portfolios and look for credibility before texting on WhatsApp. On Instagram, older posts get buried, whereas on a dedicated website your best before-and-after projects, service areas, and quote forms stay structured and ready to convert 24/7.",
      callToAction:
        "Want to see what your website could look like? We prepare a no-commitment preview featuring your work.",
      slides: [
        {
          slideNumber: "01 / 04",
          tag: "Custom businesses",
          headline: "Before texting, they search ",
          accentWord: "on Google.",
          summary:
            "Before messaging any provider, customers compare which business looks established and trustworthy.",
          bullets: ["Active search intent", "Better-qualified inquiries"],
          queryChip: "custom kitchens near me",
        },
        {
          slideNumber: "02 / 04",
          tag: "High-trust decisions",
          headline: "Nobody buys ",
          accentWord: "on impulse.",
          summary:
            "Before reaching out, clients check for three things that social profiles rarely organize cleanly:",
          bullets: [
            "Real projects: finishes and detail",
            "Credibility: who built it and where they work",
            "Direct quote: without chasing DMs",
          ],
        },
        {
          slideNumber: "03 / 04",
          tag: "Social Feed vs. Website",
          headline: "On Instagram, it fades. ",
          accentWord: "On your site, it stays.",
          summary: "Your website keeps everything searchable, structured, and easy to act on:",
          bullets: [
            "Google & Maps: show up in searches",
            "Before & after: always easy to browse",
            "One-click contact: direct quote requests",
          ],
        },
        {
          slideNumber: "04 / 04",
          tag: "Monolith Design",
          headline: "Want to see how yours ",
          accentWord: "would look?",
          summary:
            "We prepare a custom preview featuring your services and best projects, with zero obligation.",
          bullets: ["Mobile-first & desktop precision", "Your own domain + direct WhatsApp button"],
        },
      ] satisfies BlogSlide[],
    },
  },
] as const;

export interface PackagePlan {
  id: "simple" | "essential" | "premium";
  name: string;
  budgetValue: string;
  defaultWebsiteType: string;
  highlighted?: boolean;
  subtitle: string;
  features: string[];
}

export const WEBSITE_PACKAGES: PackagePlan[] = [
  {
    id: "simple",
    name: "Simple",
    budgetValue: "Simple",
    defaultWebsiteType: "Landing page",
    subtitle: "Clean foundational presence to put your business online fast.",
    features: [
      "Institutional homepage",
      "Clean standard design",
      "Mobile responsive layout",
      "Essential business information",
      "Location map and social media links",
      "Custom domain included",
    ],
  },
  {
    id: "essential",
    name: "Essential",
    budgetValue: "Essential",
    defaultWebsiteType: "Institutional website",
    highlighted: true,
    subtitle: "Tailored web design built to build trust and convert visitors.",
    features: [
      "Everything in Simple",
      "Custom design matched to your brand identity",
      "Floating WhatsApp button",
      "Google Reviews and FAQ section",
      "Portfolio, projects or plans page",
      "Quote request form",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    budgetValue: "Premium",
    defaultWebsiteType: "Business website",
    subtitle: "Structured digital presence with SEO foundations and ongoing care.",
    features: [
      "Everything in Essential",
      "Advanced design with subtle animations",
      "Basic SEO setup",
      "Blog / news and custom sections",
      "Priority support",
      "Free support & adjustments for the first 30 days",
    ],
  },
];

export interface ProjectScreenshot {
  src: string;
  label: string;
  alt: string;
}

export interface RealProject {
  id: string;
  number: string;
  title: string;
  category: string;
  websiteType: string;
  liveUrl: string;
  gradientClass: string;
  accentHex: string;
  isClientProject: boolean;
  summary: string;
  highlights: string[];
  dynamicTags: string[];
  screenshots: ProjectScreenshot[];
}

export const SELECTED_PROJECTS: RealProject[] = [
  {
    id: "toronto-pizza",
    number: "01",
    title: "Toronto Pizza",
    category: "Pizzaria · Pedidos diretos",
    websiteType: "Restaurant website",
    liveUrl: "https://torontoopizza.lovable.app",
    gradientClass:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(26,163,131,0.22),transparent_58%),linear-gradient(145deg,#0B2B20_0%,#061812_100%)]",
    accentHex: "#1AA383",
    isClientProject: true,
    summary:
      "Site completo para pizzaria artesanal criado para apresentar sabores, contar a história da casa com curiosidades e enviar pedidos direto para o WhatsApp sem taxas de aplicativos.",
    highlights: [
      "Fluxo de pedido direto no WhatsApp",
      "Montador interativo de tamanhos, massas e bordas",
      "Cardápio digital + história e curiosidades da casa",
    ],
    dynamicTags: [
      "Cardápio digital",
      "Montador de pedido",
      "WhatsApp direto",
      "Curiosidades da casa",
      "Sem taxas de app",
    ],
    screenshots: [
      {
        src: "/assets/projects/toronto-1-hero.webp",
        label: "Oferta principal",
        alt: "Toronto Pizza hero showcase featuring wood-fired margherita pizza and direct order offer",
      },
      {
        src: "/assets/projects/toronto-2-menu.webp",
        label: "Cardápio",
        alt: "Toronto Pizza menu grid featuring classic and specialty pizzas",
      },
      {
        src: "/assets/projects/toronto-3-builder.webp",
        label: "Montador de pedido",
        alt: "Toronto Pizza interactive order builder with pizza size, crust selection, and WhatsApp confirmation",
      },
      {
        src: "/assets/projects/toronto-4-whatsapp.webp",
        label: "Pedidos WhatsApp",
        alt: "Toronto Pizza direct WhatsApp ordering perks and mobile preview section",
      },
      {
        src: "/assets/projects/toronto-5-story.webp",
        label: "História & curiosidades",
        alt: "Toronto Pizza brand story section with brick-oven photography",
      },
    ],
  },
  {
    id: "essencia-nutri",
    number: "02",
    title: "Essência Nutri",
    category: "Saúde · Consultório de nutrição",
    websiteType: "Business website",
    liveUrl: "https://essencia-nutri.lovable.app",
    gradientClass:
      "bg-[radial-gradient(ellipse_at_top_right,rgba(163,174,142,0.24),transparent_58%),linear-gradient(145deg,#0E3629_0%,#071F18_100%)]",
    accentHex: "#A3AE8E",
    isClientProject: true,
    summary:
      "Site acolhedor para consultório de nutrição reunindo apresentação dos atendimentos, conteúdo por área de atuação, leitura fluida no celular e agendamento online direto.",
    highlights: [
      "Agendamento online integrado de consultas",
      "Leitura clara e adaptada para celular",
      "Confirmação automática organizada por e-mail",
    ],
    dynamicTags: [
      "Agendamento online",
      "Conteúdo por aplicação",
      "Confirmação por e-mail",
      "Layout mobile-first",
      "Contato imediato",
    ],
    screenshots: [
      {
        src: "/assets/projects/essencia-1-hero.webp",
        label: "Apresentação",
        alt: "Essência Nutri editorial hero layout with portrait photography and consultation call to action",
      },
      {
        src: "/assets/projects/essencia-2-banner.webp",
        label: "Conteúdo visual",
        alt: "Essência Nutri full-bleed healthy food lifestyle showcase banner",
      },
      {
        src: "/assets/projects/essencia-3-booking.webp",
        label: "Agendamento online",
        alt: "Essência Nutri online consultation scheduling form and email booking interface",
      },
    ],
  },
];
