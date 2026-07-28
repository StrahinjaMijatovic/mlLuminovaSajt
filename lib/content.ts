export const locales = ['en', 'sr'] as const;
export type Locale = (typeof locales)[number];

export interface ServicePhoto {
  /** Filename expected under /public/photos/ — the placeholder frame names it until supplied. */
  file: string;
  caption: string;
  alt: string;
}

export interface Service {
  slug: string;
  /** Roman numeral, memorandum-style. */
  numeral: string;
  name: string;
  short: string;
  intro: string;
  sections: { title: string; body: string }[];
  photo: ServicePhoto;
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    services: string;
    about: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    skip: string;
    langLabel: string;
  };
  hero: {
    kicker: string;
    titleLines: [string, string];
    lede: string;
    tagline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  services: {
    kicker: string;
    heading: string;
    intro: string;
    linkLabel: string;
  };
  exhibit: {
    placeholderTitle: string;
    placeholderHint: string;
    markerLabel: string;
  };
  panorama: ServicePhoto;
  map: {
    caption: string;
    aria: string;
    cities: {
      belgrade: string;
      vienna: string;
      london: string;
      frankfurt: string;
      milan: string;
      newYork: string;
      dubai: string;
      istanbul: string;
    };
  };
  about: {
    kicker: string;
    heading: string;
    body: string;
    pillars: { title: string; body: string }[];
    teamHeading: string;
    team: { name: string; role: string }[];
    teamPhoto: ServicePhoto;
  };
  contact: {
    kicker: string;
    heading: string;
    intro: string;
    fields: {
      name: string;
      organization: string;
      email: string;
      interest: string;
      message: string;
    };
    interestGeneral: string;
    submit: string;
    submitting: string;
    successTitle: string;
    success: string;
    error: string;
    validation: { name: string; email: string; message: string };
  };
  servicePage: {
    kicker: string;
    allServices: string;
    engravingAlt: string;
    ctaHeading: string;
    ctaBody: string;
    ctaButton: string;
  };
  footer: {
    location: string;
    servicesHeading: string;
    firmHeading: string;
    rights: string;
  };
  services4: Service[];
}

const en: Dictionary = {
  meta: {
    title: 'MaLa Luminova Partners — Real Estate Strategy & Investment',
    description:
      'Senior advisory for international investors in Serbian real estate: location sourcing, investor-grade assessment, transaction structuring and stakeholder coordination.',
  },
  nav: {
    services: 'Services',
    about: 'About us',
    contact: 'Contact',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    skip: 'Skip to content',
    langLabel: 'Jezik: srpski',
  },
  hero: {
    kicker: 'Real Estate Strategy & Investment · Belgrade',
    titleLines: ['Serbian real estate,', 'at investment grade.'],
    lede: 'MaLa Luminova Partners gives international investors direct access to senior advisory across the full property cycle — sourcing high-value locations, testing their commercial potential, and structuring transactions that close.',
    tagline: 'Financial Insight. Strategic Structure. Capital Execution.',
    ctaPrimary: 'Begin a conversation',
    ctaSecondary: 'Explore the services',
  },
  services: {
    kicker: 'What we do',
    heading: 'Four services, one cycle',
    intro:
      'Advisory support across the real estate investment cycle — from the first view of a site to a structured closing.',
    linkLabel: 'Read the brief',
  },
  exhibit: {
    placeholderTitle: 'Photograph forthcoming',
    placeholderHint: 'Place the file at',
    markerLabel: 'Image',
  },
  panorama: {
    file: 'belgrade-panorama',
    caption: 'Belgrade — the market we work in',
    alt: 'Panorama of Belgrade',
  },
  map: {
    caption: 'Belgrade — connecting the Serbian market with international capital',
    aria: 'Engraved map: arcs connect Belgrade with international capital centers',
    cities: {
      belgrade: 'Belgrade',
      vienna: 'Vienna',
      london: 'London',
      frankfurt: 'Frankfurt',
      milan: 'Milan',
      newYork: 'New York',
      dubai: 'Dubai',
      istanbul: 'Istanbul',
    },
  },
  about: {
    kicker: 'Who we are',
    heading: 'Senior experts, hands-on',
    body: 'A senior team with board-level governance experience, CFO-level financial leadership and private equity discipline. We have advised on high-value real estate transactions across Serbia — including work related to the IMT New Belgrade development zone and hospitality-sector acquisition processes — for investors who require analysis, documentation and execution at multinational standards.',
    pillars: [
      {
        title: 'Governance & regulatory insight',
        body: 'Board and audit-committee experience inside a regulated financial institution: compliant development planning and tax-efficient transaction structuring.',
      },
      {
        title: 'CFO-level financial leadership',
        body: 'CFO and Group-CFO experience in financial strategy, capital structure, budgeting, forecasting and IFRS reporting.',
      },
      {
        title: 'Private equity, M&A & distressed assets',
        body: 'Major M&A processes alongside investment banks and private equity funds; acquisition of distressed portfolios from the Deposit Insurance Agency (AOD).',
      },
      {
        title: 'Analytical rigor, multinational standards',
        body: 'Big 4 assurance foundations: disciplined analysis, strong documentation and financial processes aligned with international standards.',
      },
    ],
    teamHeading: 'Key team members',
    team: [
      { name: 'Lela Arsić', role: 'Senior Advisor' },
      { name: 'Jelena Pantović', role: 'Senior Advisor' },
    ],
    teamPhoto: {
      file: 'office-team',
      caption: 'The team at work',
      alt: 'The MaLa Luminova Partners team',
    },
  },
  contact: {
    kicker: 'Contact',
    heading: 'Begin a conversation',
    intro:
      'Tell us what you are evaluating. Your inquiry reaches the senior team directly and is treated in confidence.',
    fields: {
      name: 'Full name',
      organization: 'Organization (optional)',
      email: 'Email address',
      interest: 'Area of interest',
      message: 'Message',
    },
    interestGeneral: 'General inquiry',
    submit: 'Submit inquiry',
    submitting: 'Submitting…',
    successTitle: 'Inquiry received',
    success: 'Thank you — your inquiry has been received. We will respond promptly.',
    error: 'Something went wrong and your message was not sent. Please try again.',
    validation: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address.',
      message: 'Please write a short message.',
    },
  },
  servicePage: {
    kicker: 'Service brief',
    allServices: 'All services',
    engravingAlt: 'Engraving',
    ctaHeading: 'Discuss this mandate',
    ctaBody: 'Describe the asset, the site or the situation — the senior team responds directly.',
    ctaButton: 'Begin a conversation',
  },
  footer: {
    location: 'Belgrade, Serbia',
    servicesHeading: 'Services',
    firmHeading: 'The firm',
    rights: '© 2026 MaLa Luminova Partners. All rights reserved.',
  },
  services4: [
    {
      slug: 'location-sourcing',
      numeral: 'I',
      name: 'Location Sourcing & Market Access',
      short:
        'High-potential sites and assets, including off-market opportunities and proprietary deal flow.',
      intro:
        'Identification of high-potential sites and assets across the Serbian real estate and hospitality sectors — including off-market opportunities that never reach the open market.',
      sections: [
        {
          title: 'Scope',
          body: 'We source high-value locations for international investors: development land, income-producing assets and hospitality opportunities across Serbia. Mandates are supported by strong pipeline visibility and continuous market intelligence.',
        },
        {
          title: 'Privileged access',
          body: 'Privileged access to off-market opportunities and proprietary deal flow gives our clients early visibility of assets before they are publicly offered.',
        },
        {
          title: 'Evaluating potential',
          body: 'Every location is screened for commercial potential and regulatory position before it is proposed. The team’s work related to the IMT New Belgrade development zone and Serbia’s planning frameworks informs each assessment.',
        },
        {
          title: 'What you receive',
          body: 'A curated flow of qualified opportunities — each with a clear view of ownership, planning status and commercial logic, prepared to the documentation standard international investors expect.',
        },
      ],
      photo: {
        file: 'service-locations',
        caption: 'New Belgrade — development zone',
        alt: 'View over the New Belgrade development zone',
      },
    },
    {
      slug: 'financial-assessment',
      numeral: 'II',
      name: 'Commercial & Financial Assessment',
      short:
        'Investor-grade feasibility analysis, financial modeling and commercial due diligence.',
      intro:
        'Investor-grade feasibility analysis, financial modeling and commercial due diligence — the numbers behind a confident decision.',
      sections: [
        {
          title: 'Scope',
          body: 'We test the commercial case for an acquisition or development before capital is committed: feasibility analysis, valuation modeling and commercial due diligence across real estate and hospitality assets.',
        },
        {
          title: 'Discipline',
          body: 'The work is led by advisors with CFO and Group-CFO backgrounds and Big 4 assurance foundations — financial strategy, budgeting, forecasting and IFRS reporting are daily practice, not theory.',
        },
        {
          title: 'Asset quality',
          body: 'Experience with distressed portfolios acquired from the Deposit Insurance Agency (AOD), including large claims from bankrupt banks, trained the team to assess asset quality without illusions.',
        },
        {
          title: 'What you receive',
          body: 'Investor-grade financial materials: feasibility studies, financial models and due diligence findings documented to multinational standards, ready for investment committees and lenders.',
        },
      ],
      photo: {
        file: 'service-assessment',
        caption: 'Assessment in progress',
        alt: 'Financial analysis documents on a desk',
      },
    },
    {
      slug: 'transaction-structuring',
      numeral: 'III',
      name: 'Transaction Structuring',
      short:
        'Negotiation support, deal structuring and alignment with regulatory and planning frameworks.',
      intro:
        'Support in negotiations, deal structuring and alignment with regulatory and planning frameworks — transactions built to close, and to hold.',
      sections: [
        {
          title: 'Scope',
          body: 'From heads of terms to closing: negotiation support, transaction structuring and coordination with legal advisors, banks and counterparties.',
        },
        {
          title: 'Regulatory position',
          body: 'Board and audit-committee experience inside a regulated financial institution gives the team a working command of Serbian regulatory requirements and risk-management frameworks — essential for compliant, tax-efficient structuring.',
        },
        {
          title: 'Complex situations',
          body: 'Deep insight into Serbia’s insolvency, enforcement and asset recovery frameworks supports pre-sale structuring, distressed acquisitions and tax-optimized exit strategies.',
        },
        {
          title: 'What you receive',
          body: 'A transaction structure aligned with regulatory and planning frameworks and documented for scrutiny — with the senior team hands-on through negotiation and execution.',
        },
      ],
      photo: {
        file: 'service-structuring',
        caption: 'Execution',
        alt: 'Signing of transaction documents',
      },
    },
    {
      slug: 'stakeholder-coordination',
      numeral: 'IV',
      name: 'Stakeholder Coordination',
      short:
        'Engagement with landowners, developers, authorities and financial institutions.',
      intro:
        'Engagement with landowners, developers, authorities and financial institutions — one senior point of coordination across every party a transaction touches.',
      sections: [
        {
          title: 'Scope',
          body: 'Serbian transactions succeed through people: owners, developers, municipal and state authorities, banks. We coordinate them so the investor speaks with one voice.',
        },
        {
          title: 'Institutional fluency',
          body: 'The team has worked alongside investment banks, private equity funds, international advisors and legal teams on major M&A processes — and speaks each party’s language.',
        },
        {
          title: 'Due diligence coordination',
          body: 'We orchestrate due diligence across legal, technical and financial workstreams, keeping documentation aligned and timelines honest.',
        },
        {
          title: 'What you receive',
          body: 'A managed process: stakeholders engaged in the right order, issues surfaced early, and a senior advisor accountable for keeping the transaction moving.',
        },
      ],
      photo: {
        file: 'service-coordination',
        caption: 'Belgrade',
        alt: 'Institutional buildings in Belgrade',
      },
    },
  ],
};

const sr: Dictionary = {
  meta: {
    title: 'MaLa Luminova Partners — Strategija i investicije u nekretnine',
    description:
      'Senior savetovanje za međunarodne investitore u nekretnine u Srbiji: pronalaženje lokacija, procena investicionog nivoa, strukturiranje transakcija i koordinacija aktera.',
  },
  nav: {
    services: 'Usluge',
    about: 'O nama',
    contact: 'Kontakt',
    menuOpen: 'Otvori meni',
    menuClose: 'Zatvori meni',
    skip: 'Preskoči na sadržaj',
    langLabel: 'Language: English',
  },
  hero: {
    kicker: 'Strategija i investicije u nekretnine · Beograd',
    titleLines: ['Nekretnine u Srbiji,', 'na investicionom nivou.'],
    lede: 'MaLa Luminova Partners pruža međunarodnim investitorima direktan pristup senior savetnicima kroz ceo investicioni ciklus — od pronalaženja vrednih lokacija, preko provere komercijalnog potencijala, do strukturiranja transakcija koje se zatvaraju.',
    tagline: 'Financial Insight. Strategic Structure. Capital Execution.',
    ctaPrimary: 'Započnite razgovor',
    ctaSecondary: 'Pogledajte usluge',
  },
  services: {
    kicker: 'Čime se bavimo',
    heading: 'Četiri usluge, jedan ciklus',
    intro:
      'Savetodavna podrška kroz ceo ciklus investiranja u nekretnine — od prvog obilaska lokacije do strukturiranog zatvaranja transakcije.',
    linkLabel: 'Pročitajte više',
  },
  exhibit: {
    placeholderTitle: 'Fotografija u pripremi',
    placeholderHint: 'Dodajte fajl na',
    markerLabel: 'Slika',
  },
  panorama: {
    file: 'belgrade-panorama',
    caption: 'Beograd — tržište na kom radimo',
    alt: 'Panorama Beograda',
  },
  map: {
    caption: 'Beograd — spona srpskog tržišta sa međunarodnim kapitalom',
    aria: 'Gravirana mapa: lukovi povezuju Beograd sa međunarodnim centrima kapitala',
    cities: {
      belgrade: 'Beograd',
      vienna: 'Beč',
      london: 'London',
      frankfurt: 'Frankfurt',
      milan: 'Milano',
      newYork: 'Njujork',
      dubai: 'Dubai',
      istanbul: 'Istanbul',
    },
  },
  about: {
    kicker: 'Ko smo mi',
    heading: 'Senior stručnjaci, lično angažovani',
    body: 'Senior tim sa iskustvom u upravnim odborima, finansijskim vođstvom na CFO nivou i disciplinom privatnog kapitala. Savetovali smo visokovredne transakcije nekretninama širom Srbije — uključujući rad vezan za razvojnu zonu IMT Novi Beograd i procese akvizicija u hotelijerstvu — za investitore koji zahtevaju analizu, dokumentaciju i izvršenje po multinacionalnim standardima.',
    pillars: [
      {
        title: 'Korporativno upravljanje i regulativa',
        body: 'Iskustvo u upravnom odboru i odboru za reviziju regulisane finansijske institucije: usklađeno planiranje razvoja i poresko efikasno strukturiranje transakcija.',
      },
      {
        title: 'Finansijsko vođstvo na CFO nivou',
        body: 'Iskustvo na pozicijama CFO i Group CFO: finansijska strategija, struktura kapitala, budžetiranje, projekcije i IFRS izveštavanje.',
      },
      {
        title: 'Private equity, M&A i problematična imovina',
        body: 'Veliki M&A procesi uz investicione banke i private equity fondove; akvizicija portfolija problematičnih potraživanja od Agencije za osiguranje depozita (AOD).',
      },
      {
        title: 'Analitička disciplina i multinacionalni standardi',
        body: 'Temelji u Big 4 reviziji: disciplinovana analiza, snažna dokumentacija i finansijski procesi usklađeni sa međunarodnim standardima.',
      },
    ],
    teamHeading: 'Ključni članovi tima',
    team: [
      { name: 'Lela Arsić', role: 'Senior savetnik' },
      { name: 'Jelena Pantović', role: 'Senior savetnik' },
    ],
    teamPhoto: {
      file: 'office-team',
      caption: 'Tim na poslu',
      alt: 'Tim MaLa Luminova Partners',
    },
  },
  contact: {
    kicker: 'Kontakt',
    heading: 'Započnite razgovor',
    intro:
      'Recite nam šta procenjujete. Vaš upit stiže direktno do senior tima i tretira se poverljivo.',
    fields: {
      name: 'Ime i prezime',
      organization: 'Organizacija (opciono)',
      email: 'Email adresa',
      interest: 'Oblast interesovanja',
      message: 'Poruka',
    },
    interestGeneral: 'Opšti upit',
    submit: 'Pošaljite upit',
    submitting: 'Slanje…',
    successTitle: 'Upit je primljen',
    success: 'Hvala — vaš upit je primljen. Odgovorićemo u najkraćem roku.',
    error: 'Došlo je do greške i poruka nije poslata. Molimo pokušajte ponovo.',
    validation: {
      name: 'Unesite ime i prezime.',
      email: 'Unesite ispravnu email adresu.',
      message: 'Napišite kratku poruku.',
    },
  },
  servicePage: {
    kicker: 'Pregled usluge',
    allServices: 'Sve usluge',
    engravingAlt: 'Gravura',
    ctaHeading: 'Razgovarajmo o mandatu',
    ctaBody: 'Opišite imovinu, lokaciju ili situaciju — senior tim odgovara direktno.',
    ctaButton: 'Započnite razgovor',
  },
  footer: {
    location: 'Beograd, Srbija',
    servicesHeading: 'Usluge',
    firmHeading: 'Firma',
    rights: '© 2026 MaLa Luminova Partners. Sva prava zadržana.',
  },
  services4: [
    {
      slug: 'location-sourcing',
      numeral: 'I',
      name: 'Pronalaženje lokacija i pristup tržištu',
      short:
        'Lokacije i imovina visokog potencijala, uključujući prilike van otvorenog tržišta i sopstveni tok ponuda.',
      intro:
        'Identifikacija lokacija i imovine visokog potencijala u sektorima nekretnina i hotelijerstva u Srbiji — uključujući prilike koje nikada ne stignu na otvoreno tržište.',
      sections: [
        {
          title: 'Obuhvat',
          body: 'Za međunarodne investitore pronalazimo vredne lokacije: građevinsko zemljište, imovinu koja donosi prihod i prilike u hotelijerstvu širom Srbije. Mandate podržavaju stalan uvid u ponudu i kontinuirano praćenje tržišta.',
        },
        {
          title: 'Privilegovan pristup',
          body: 'Privilegovan pristup prilikama van otvorenog tržišta i sopstveni tok ponuda omogućavaju našim klijentima rani uvid u imovinu pre javne ponude.',
        },
        {
          title: 'Procena potencijala',
          body: 'Svaka lokacija se pre predlaganja proverava po komercijalnom potencijalu i regulatornom statusu. Rad tima vezan za razvojnu zonu IMT Novi Beograd i planske okvire Srbije ugrađen je u svaku procenu.',
        },
        {
          title: 'Šta dobijate',
          body: 'Odabran tok kvalifikovanih prilika — svaka sa jasnom slikom vlasništva, planskog statusa i komercijalne logike, pripremljena po standardu dokumentacije koji međunarodni investitori očekuju.',
        },
      ],
      photo: {
        file: 'service-locations',
        caption: 'Novi Beograd — razvojna zona',
        alt: 'Pogled na razvojnu zonu Novog Beograda',
      },
    },
    {
      slug: 'financial-assessment',
      numeral: 'II',
      name: 'Komercijalna i finansijska procena',
      short:
        'Analiza izvodljivosti investicionog nivoa, finansijsko modelovanje i komercijalni due diligence.',
      intro:
        'Analiza izvodljivosti investicionog nivoa, finansijsko modelovanje i komercijalni due diligence — brojke iza sigurne odluke.',
      sections: [
        {
          title: 'Obuhvat',
          body: 'Komercijalnu opravdanost akvizicije ili razvoja proveravamo pre nego što se kapital veže: analiza izvodljivosti, modelovanje vrednosti i komercijalni due diligence za nekretnine i hotelijersku imovinu.',
        },
        {
          title: 'Disciplina',
          body: 'Posao vode savetnici sa iskustvom na pozicijama CFO i Group CFO i temeljima u Big 4 reviziji — finansijska strategija, budžetiranje, projekcije i IFRS izveštavanje su svakodnevna praksa, ne teorija.',
        },
        {
          title: 'Kvalitet imovine',
          body: 'Iskustvo sa portfolijima problematičnih potraživanja otkupljenim od Agencije za osiguranje depozita (AOD), uključujući velika potraživanja banaka u stečaju, naučilo je tim da kvalitet imovine procenjuje bez iluzija.',
        },
        {
          title: 'Šta dobijate',
          body: 'Finansijske materijale investicionog nivoa: studije izvodljivosti, finansijske modele i nalaze due diligence-a dokumentovane po multinacionalnim standardima, spremne za investicione komitete i banke.',
        },
      ],
      photo: {
        file: 'service-assessment',
        caption: 'Procena u toku',
        alt: 'Dokumenti finansijske analize na stolu',
      },
    },
    {
      slug: 'transaction-structuring',
      numeral: 'III',
      name: 'Strukturiranje transakcija',
      short:
        'Podrška u pregovorima, strukturiranje transakcija i usklađivanje sa regulatornim i planskim okvirima.',
      intro:
        'Podrška u pregovorima, strukturiranje transakcija i usklađivanje sa regulatornim i planskim okvirima — transakcije građene da se zatvore, i da traju.',
      sections: [
        {
          title: 'Obuhvat',
          body: 'Od pisma o namerama do zatvaranja: podrška u pregovorima, strukturiranje transakcije i koordinacija sa pravnim savetnicima, bankama i drugom stranom.',
        },
        {
          title: 'Regulatorna pozicija',
          body: 'Iskustvo u upravnom odboru i odboru za reviziju regulisane finansijske institucije daje timu praktično vladanje regulatornim zahtevima i okvirima upravljanja rizicima u Srbiji — ključno za usklađeno i poresko efikasno strukturiranje.',
        },
        {
          title: 'Složene situacije',
          body: 'Dubok uvid u okvire stečaja, izvršenja i naplate potraživanja u Srbiji podržava strukturiranje pre prodaje, akvizicije problematične imovine i poresko optimizovane izlazne strategije.',
        },
        {
          title: 'Šta dobijate',
          body: 'Strukturu transakcije usklađenu sa regulatornim i planskim okvirima i dokumentovanu za svaku proveru — uz senior tim lično prisutan kroz pregovore i izvršenje.',
        },
      ],
      photo: {
        file: 'service-structuring',
        caption: 'Izvršenje',
        alt: 'Potpisivanje transakcione dokumentacije',
      },
    },
    {
      slug: 'stakeholder-coordination',
      numeral: 'IV',
      name: 'Koordinacija aktera',
      short:
        'Rad sa vlasnicima zemljišta, developerima, državnim organima i finansijskim institucijama.',
      intro:
        'Rad sa vlasnicima zemljišta, developerima, državnim organima i finansijskim institucijama — jedna senior tačka koordinacije za sve strane koje transakcija dotiče.',
      sections: [
        {
          title: 'Obuhvat',
          body: 'Transakcije u Srbiji uspevaju kroz ljude: vlasnike, developere, gradske i državne organe, banke. Mi ih koordinišemo tako da investitor govori jednim glasom.',
        },
        {
          title: 'Institucionalno iskustvo',
          body: 'Tim je radio uz investicione banke, private equity fondove, međunarodne savetnike i pravne timove na velikim M&A procesima — i govori jezik svake strane.',
        },
        {
          title: 'Koordinacija due diligence-a',
          body: 'Vodimo due diligence kroz pravne, tehničke i finansijske tokove rada, održavajući dokumentaciju usklađenom, a rokove iskrenim.',
        },
        {
          title: 'Šta dobijate',
          body: 'Vođen proces: akteri uključeni pravim redosledom, problemi izneti na vreme i senior savetnik odgovoran da transakcija ide napred.',
        },
      ],
      photo: {
        file: 'service-coordination',
        caption: 'Beograd',
        alt: 'Institucionalne zgrade u Beogradu',
      },
    },
  ],
};

const dictionaries: Record<Locale, Dictionary> = { en, sr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
