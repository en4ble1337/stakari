
export type Language = 'nl' | 'en';

export const translations = {
  nl: {
    nav: {
      sectors: 'Sectoren',
      solutions: 'Oplossingen',
      about: 'Over ons',
      contact: 'Contact',
      cta: 'Plan een gesprek',
      sectorsMenu: {
        zorg: 'Zorg',
        overheid: 'Overheid',
        partners: 'Software Leveranciers'
      },
      solutionsMenu: {
        database: 'Database AI',
        document: 'Document AI'
      }
    },
    hero: {
      headline: 'Private AI Infrastructuur',
      subheadline: 'AI die uw organisatie versterkt. Zonder uw data naar Amerika te sturen.',
      cta: 'Plan een gesprek',
      subtext: 'Vrijblijvend · 30 minuten',
      scroll: 'Ontdek meer'
    },
    credibility: {
      badge: 'Nederlandse AI-startup',
      mainText: 'We draaien momenteel diverse pilots en bouwen Private AI-infrastructuur voor organisaties waar datasoevereiniteit geen keuze is, maar een vereiste.',
      certs: {
        qts: 'QTS Datacenter Groningen (Tier 3+)',
        iso: 'ISO 27001 gecertificeerd',
        nen: 'NEN 7510 compliant',
        eu: 'EU AI Act ready'
      }
    },
    problem: {
      title: 'Het probleem',
      headline: 'Uw medewerkers gebruiken waarschijnlijk al ChatGPT',
      risks: [
        'Uw bedrijfsgegevens kunnen bij anderen terechtkomen — data wordt gebruikt voor modeltraining',
        'Opslag buiten Nederland — onderworpen aan US CLOUD Act en buitenlandse jurisdictie',
        'Geen audit trail — onmogelijk om te bewijzen wat er met uw data is gebeurd',
        'Boeterisico: Italië gaf OpenAI EUR 15 miljoen boete voor AVG-overtredingen (december 2024)'
      ],
      closing: 'Vanaf augustus 2026 gelden strengere regels voor AI in de zorg en bij de overheid (EU AI Act). Organisaties moeten kunnen aantonen dat ze hun AI veilig en verantwoord gebruiken. Voor veel gereguleerde organisaties is Private AI niet alleen veiliger — het wordt de enige compliant optie.'
    },
    solution: {
      title: 'Onze oplossing',
      subtitle: 'Dezelfde AI-kracht als ChatGPT. Maar dan volledig in Nederlands beheer.',
      card1: {
        title: 'Vragen aan uw data',
        tagline: 'Van vraag naar inzicht in seconden',
        description: 'Stel vragen aan uw databases in gewone taal. De AI vertaalt uw vraag naar een query, voert deze uit en presenteert het resultaat.',
        link: 'Meer informatie'
      },
      card2: {
        title: 'Vragen aan uw documenten',
        tagline: 'Al uw kennis, direct toegankelijk',
        description: 'Stel vragen aan al uw documenten, protocollen en regelgeving. Krijg antwoorden met bronvermelding.',
        link: 'Meer informatie'
      }
    },
    sectors: {
      title: 'Ontdek STAKARI voor uw sector',
      zorg: {
        title: 'Zorg',
        subtitle: 'Zorginstellingen, zorg-BI, zorg-ICT',
        link: 'Bekijk'
      },
      overheid: {
        title: 'Overheid',
        subtitle: 'Gemeenten, provincies, uitvoeringsorganisaties',
        link: 'Bekijk'
      },
      software: {
        title: 'Software Leveranciers',
        subtitle: 'Voeg AI toe aan uw bestaande software',
        link: 'Bekijk'
      }
    },
    why: {
      title: 'Waarom STAKARI?',
      pillar1: {
        title: '100% Nederlands',
        description: 'Uw data blijft in Nederland. QTS Datacenter Groningen, beheerd door Nederlandse professionals.'
      },
      pillar2: {
        title: 'Geen Big Tech',
        description: 'Onafhankelijk van Microsoft, Amazon en Google. Geen vendor lock-in, geen onverwachte prijsstijgingen.'
      },
      pillar3: {
        title: 'Compliant',
        description: 'AVG, NEN 7510, BIO. Voorbereid op EU AI Act (augustus 2026). Volledige audit trail.'
      },
      pillar4: {
        title: 'Integratie',
        description: 'Koppelt met uw bestaande systemen. Azure SQL, PostgreSQL, MySQL. White-label mogelijk.'
      }
    },
    ctaBlock: {
      headline: 'Benieuwd wat Private AI voor uw organisatie kan betekenen?',
      body: 'We laten u graag in een kort gesprek zien hoe het werkt. Geen verplichtingen, wel direct inzicht.',
      cta: 'Plan een gesprek',
      subtext: 'Vrijblijvend · 30 minuten'
    },
    footer: {
      description: 'Onderdeel van Kukeleku B.V.',
      certifications: 'Nederlands datacenter · Onafhankelijk van Big Tech',
      copyright: '© 2026 STAKARI · Kukeleku B.V.'
    }
  },
  en: {
    nav: {
      sectors: 'Sectors',
      solutions: 'Solutions',
      about: 'About Us',
      contact: 'Contact',
      cta: 'Schedule a call',
      sectorsMenu: {
        zorg: 'Healthcare',
        overheid: 'Government',
        partners: 'Software Vendors'
      },
      solutionsMenu: {
        database: 'Database AI',
        document: 'Document AI'
      }
    },
    hero: {
      headline: 'Private AI Infrastructure',
      subheadline: 'AI that strengthens your organization. Without sending your data to the US.',
      cta: 'Schedule a call',
      subtext: 'Non-binding · 30 minutes',
      scroll: 'Discover more'
    },
    credibility: {
      badge: 'Dutch AI-startup',
      mainText: 'We are currently running various pilots and building Private AI infrastructure for organizations where data sovereignty is not a choice, but a requirement.',
      certs: {
        qts: 'QTS Datacenter Groningen (Tier 3+)',
        iso: 'ISO 27001 Certified',
        nen: 'NEN 7510 Compliant',
        eu: 'EU AI Act Ready'
      }
    },
    problem: {
      title: 'The Problem',
      headline: 'Your employees are probably already using ChatGPT',
      risks: [
        'Your business data can end up with others — data is used for model training',
        'Storage outside the Netherlands — subject to US CLOUD Act and foreign jurisdiction',
        'No audit trail — impossible to prove what happened to your data',
        'Fine risk: Italy fined OpenAI EUR 15 million for GDPR violations (December 2024)'
      ],
      closing: 'From August 2026, stricter rules for AI apply in healthcare and government (EU AI Act). Organizations must be able to demonstrate that they use their AI safely and responsibly. For many regulated organizations, Private AI is not just safer — it becomes the only compliant option.'
    },
    solution: {
      title: 'Our Solution',
      subtitle: 'The same AI power as ChatGPT. But fully under Dutch management.',
      card1: {
        title: 'Query your data',
        tagline: 'From question to insight in seconds',
        description: 'Ask questions to your databases in plain language. The AI translates your question into a query, executes it, and presents the result.',
        link: 'More info'
      },
      card2: {
        title: 'Query your documents',
        tagline: 'All your knowledge, directly accessible',
        description: 'Ask questions to all your documents, protocols, and regulations. Get answers with source citations.',
        link: 'More info'
      }
    },
    sectors: {
      title: 'Discover STAKARI for your sector',
      zorg: {
        title: 'Healthcare',
        subtitle: 'Hospitals, Care-BI, Care-ICT',
        link: 'View'
      },
      overheid: {
        title: 'Government',
        subtitle: 'Municipalities, Provinces, Executive agencies',
        link: 'View'
      },
      software: {
        title: 'Software Partners',
        subtitle: 'Add AI to your existing software',
        link: 'View'
      }
    },
    why: {
      title: 'Why STAKARI?',
      pillar1: {
        title: '100% Dutch',
        description: 'Your data stays in the Netherlands. QTS Datacenter Groningen, managed by Dutch professionals.'
      },
      pillar2: {
        title: 'No Big Tech',
        description: 'Independent from Microsoft, Amazon, and Google. No vendor lock-in, no unexpected price increases.'
      },
      pillar3: {
        title: 'Compliant',
        description: 'GDPR, NEN 7510, BIO. Prepared for EU AI Act (August 2026). Full audit trail.'
      },
      pillar4: {
        title: 'Integration',
        description: 'Connects with your existing systems. Azure SQL, PostgreSQL, MySQL. White-label available.'
      }
    },
    ctaBlock: {
      headline: 'Curious what Private AI can do for your organization?',
      body: 'We would love to show you how it works in a short conversation. No obligations, direct insight.',
      cta: 'Schedule a call',
      subtext: 'Non-binding · 30 minutes'
    },
    footer: {
      description: 'Part of Kukeleku B.V.',
      certifications: 'Dutch datacenter · Independent of Big Tech',
      copyright: '© 2026 STAKARI · Kukeleku B.V.'
    }
  }
};
