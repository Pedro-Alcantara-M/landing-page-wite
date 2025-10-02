export type Locale = keyof typeof translations;

export const translations = {
  en: {
    hero: {
      title: "Wite Group",
      subtitle:
        "The holding that unites technology, innovation, and business intelligence, driving growth across all group companies.",
      link: {
        aboutUs: "About Us",
        culture: "Culture",
        ourCompanies: "Our Companies",
      },
      partnerWithUs: "Partner With Us",
    },
    whyChoose: {
      title: "Why choose Wite Group",
      subTitle:
        "Our ecosystem connects innovation, technology, and strategy so your company <br /> can reach the next level with security, efficiency, and scalability.",
      items: [
        {
          title: "Constant innovation",
          description: " Solutions that evolve with the <br /> market.",
        },
        {
          title: "Security first",
          description: "Agile compliance and reliable <br /> processes.",
        },
        {
          title: "Integrated ecosystem",
          description: "Companies that complement <br /> each other.",
        },
        {
          title: "Accelerated growth",
          description: "Strategies to scale businesses <br /> sustainably.",
        },
      ],
      readyToScale: "Ready to scale your business?",
      takeYourBusiness: "Take your business to the next level with Wite Group",
      cta: "Start now",
    },
    about: {
      title: "About Us",
      content:
        "Wite Group is more than a holding. It is a global ecosystem that connects innovation, technology, and entrepreneurship. <br /> <br /> We bring together companies with one purpose: to create opportunities, strengthen partnerships, and empower businesses to grow sustainably.",
    },
    stats: {
      billed: "Billed",
      activeUsers: "Active users online",
      transactions: "Transactions",
    },
    culture: {
      title: "Culture",
      items: [
        {
          title: "Excellence as Standard",
          description: "Quality guides every project and decision.",
        },
        {
          title: "Agility & Adaptability",
          description: "We move fast and evolve with the market.",
        },
        {
          title: "Entrepreneurial Spirit",
          description: "We encourage vision, initiative, and bold ideas.",
        },
        {
          title: "Impact & Responsibility",
          description: "We grow with ethics and purpose.",
        },
        {
          title: "Global Mindset",
          description:
            "We think beyond borders to create worldwide opportunities.",
        },
        {
          title: "Collaboration & Trust",
          description: "Strong partnerships and teamwork drive our success.",
        },
      ],
    },
    partners: {
      title: "Why become a Wite Partner?",
      description:
        "With Wite Partners, you monetize your influence by promoting innovative payment solutions, high-conversion checkouts, and AI-powered sales recovery.",
      perks: [
        {
          title: "Scalable recurring earnings",
          description:
            "Monetize your influence with attractive commissions that grow with your performance.",
        },
        {
          title: "Partnership with strong brands",
          description:
            "Associate your image with Wite Group companies, a reference in high-impact digital solutions.",
        },
        {
          title: "Support and ready-to-use materials",
          description:
            "Get access to marketing kits, dedicated support, and strategies to boost your results.",
        },
      ],
      cta: "Start Now",
      join: {
        title: "👉 Join Wite Partners",
        description:
          "Turn your influence into results! Sign up to become an official partner and gain access to exclusive benefits, dedicated support, and real growth opportunities with Wite Group.",
        form: {
          name: { label: "Name", placeholder: "Your name" },
          phone: "Phone Number",
          email: "Email",
          social: "Social media username",
          submit: "Send Form",
          sending: "Sending...",
        },
      },
    },
     footer: {
      menu: {
        title: "Home",
        links: [
          "API",
          "Compliance",
          "PIX Technology",
          "Features",
          "App",
          "WiteLabel",
        ],
      },
      download: {
        title: "Download our app",
        google: {
          available: "Available on",
          label: "Google Play",
        },
        apple: {
          available: "Available on",
          label: "App Store",
        },
      },
      rights: `© ${new Date().getFullYear()} WiteTec. All rights reserved`,
      privacy: "Privacy Policy",
      terms: "Terms of Use",
    },
  },
  ptBr: {
    hero: {
      title: "Wite Group",
      subtitle:
        "A holding que une tecnologia, inovação e inteligência de negócios, impulsionando o crescimento de todas as empresas do grupo.",
      link: {
        aboutUs: "Sobre nós",
        culture: "Cultura",
        ourCompanies: "Nossa Empresa",
      },
      partnerWithUs: "Parceria Conosco",
    },
    whyChoose: {
      title: "Por Que Escolher",
      subTitle:
  "Nosso ecossistema conecta inovação, tecnologia e estratégia para que sua empresa <br /> alcance o próximo nível com segurança, eficiência e escalabilidade.",
      items: [
        {
          title: "Inovação constante",
          description: "Soluções que evoluem com o <br /> mercado.",
        },
        {
          title: "Segurança em primeiro lugar",
          description: "Conformidade ágil e processos <br /> confiáveis.",
        },
        {
          title: "Ecossistema integrado",
          description: "Empresas que se complementam <br /> entre si.",
        },
        {
          title: "Crescimento acelerado",
          description:
            "Estratégias para escalar negócios <br /> de forma sustentável.",
        },
      ],
      readyToScale: "Pronto para escalar o seu negócio?",
      takeYourBusiness:
        "Leve o seu negócio para o próximo nível com o Wite Group",
      cta: "Começar Agora",
    },
    about: {
      title: "Sobre Nós",
      content:
        "Wite Group é mais do que uma holding. É um ecossistema global que conecta inovação, tecnologia e empreendedorismo. <br /> <br /> Reunimos empresas com um propósito: criar oportunidades, fortalecer parcerias e capacitar negócios para crescer de forma sustentável.",
    },
    stats: {
      billed: "Faturado",
      activeUsers: "Usuários Ativos online",
      transactions: "Transações",
    },
    culture: {
      title: "Cultura",
      items: [
        {
          title: "Excelência como Padrão",
          description: "A qualidade guia cada projeto e decisão.",
        },
        {
          title: "Agilidade & Adaptabilidade",
          description: "Agimos rápido e evoluímos junto com o mercado.",
        },
        {
          title: "Espírito Empreendedor",
          description: "Incentivamos visão, iniciativa e ideias ousadas.",
        },
        {
          title: "Impacto & Responsabilidade",
          description: "Crescemos com ética e propósito.",
        },
        {
          title: "Mentalidade Global",
          description:
            "Pensamos além das fronteiras para criar oportunidades no mundo todo.",
        },
        {
          title: "Colaboração & Confiança",
          description:
            "Parcerias sólidas e trabalho em equipe impulsionam o nosso sucesso.",
        },
      ],
    },
    partners: {
      title: "Por que ser um Wite Partner?",
      description:
        "Com a Wite Partners, você monetiza sua influência promovendo soluções inovadoras em pagamentos, checkout de alta conversão e recuperação de vendas com IA.",
      perks: [
        {
          title: "Ganhos recorrentes escaláveis",
          description:
            "Monetize sua influência com comissões atrativas e que crescem junto com seu desempenho.",
        },
        {
          title: "Parceria com marcas sólidas",
          description:
            "Associe sua imagem a empresas do Grupo Wite, referência em soluções digitais de alto impacto.",
        },
        {
          title: "Suporte e materiais prontos",
          description:
            "Tenha acesso a kits de marketing, acompanhamento dedicado e estratégias para aumentar seus resultados.",
        },
      ],
      cta: "Começar Agora",
      join: {
        title: "👉 Faça parte do Wite Partners",
        description:
          "Transforme sua influência em resultados! Cadastre-se para se tornar parceiro oficial e tenha acesso a benefícios exclusivos, suporte dedicado e oportunidades reais de crescimento junto ao grupo Wite.",
        form: {
          name: { label: "Nome", placeholder: "Seu nome" },
          phone: "DDD - Número de telefone",
          email: "E-mail",
          social: "Nome de usuário nas redes sociais",
          submit: "Enviar Formulário",
          sending: "Enviando...",
        },
      },
    },
    footer: {
      menu: {
        title: "Página Inicial",
        links: [
          "API",
          "Compliance",
          "Tecnologia PIX",
          "Funcionalidades",
          "Aplicativo",
          "WiteLabel",
        ],
      },
      download: {
        title: "Baixe nosso aplicativo",
        google: {
          available: "Disponível em",
          label: "Google Play",
        },
        apple: {
          available: "Disponível em",
          label: "App Store",
        },
      },
      rights: `© ${new Date().getFullYear()} WiteTec. Todos direitos reservados`,
      privacy: "Política de privacidade",
      terms: "Termos de uso",
    },
  },
};
