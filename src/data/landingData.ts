export type ServiceCategory = 'Staffing' | 'Mobility' | 'HRMS' | 'General Advisory';

export interface ServiceItem {
  id: string;
  anchorId: string;
  code: string;
  category: ServiceCategory;
  title: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  accentColor: 'cobalt' | 'teal' | 'ink';
}

export interface StatHighlight {
  id: string;
  target: number;
  suffix: string;
  label: string;
  description: string;
  accentClass: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: {
    prefix: string;
    parts: Array<{ text: string; strong?: boolean }>;
  };
}

export const HERO_ASSETS = {
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrApxoZH5T0mIXMviUtUBxeWPkJPpZdZGSv5pNmDe_efPfGQfVqB8aIAIVG-bJzsud9yHuNArTY5DWN1DN7NztS2EPAoDvxH-J0AUo3Pp4YTOV7tKa9bQNGXPPdEb60M_g5fyZQlr4X4P7TwDUXbz92Utt_LePUQJZN7lHfmJadhnXT4uljta5Zkz1V5pM7JZnQK7nLARdIQY37pRybbCNiUBjpKpn1vNNMYurqMW4cU2auo6No6oDSX6g',
  cloudInfraUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAhiQOgu4ozgBD-uOZtFb3WvtgMi5xrXFM5EH5S8C1Q3ivbLY6sgwAXKOOGLVX-ex2vMzQG8PPGqtgzeDABQwqctb5_H3wJ84IrUTyMhlgq6Eprd5OVs2rMB2xRRLBJ8CCWo6QP3gBDngGmkhC301pjuou08Mive75PwRw8Uqq9aXZMTua1kYE2lEWmGc1M9-bE7rUVS_JRtEVjB-EV91CZtHah2MwtyJgalAbGkKQ9V-kC0oMdOxBcdA',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'staffing',
    anchorId: 'service-staffing',
    code: '01 · Talent',
    category: 'Staffing',
    title: 'Staffing',
    description:
      'Strategic technical staffing and dedicated engineering pods that embed seamlessly into your delivery roadmap—vetted for enterprise security, cloud architecture, and domain depth.',
    bullets: [
      'Contract, contract-to-hire & direct placement',
      'Cleared specialists for regulated sectors',
      'Rapid team scaling across global time zones',
    ],
    ctaLabel: 'Request Talent Brief',
    accentColor: 'cobalt',
  },
  {
    id: 'mobility',
    anchorId: 'service-mobility',
    code: '02 · Platforms',
    category: 'Mobility',
    title: 'Mobility',
    description:
      'End-to-end enterprise mobility engineering—delivering native iOS, Android, and cross-platform field applications backed by zero-trust authentication and real-time cloud synchronization.',
    bullets: [
      'Native & cross-platform enterprise apps',
      'Offline-first field operations & telemetry',
      'MDM integration & encrypted API gateways',
    ],
    ctaLabel: 'Explore Mobility Architecture',
    accentColor: 'teal',
  },
  {
    id: 'hrms',
    anchorId: 'service-hrms',
    code: '03 · Systems',
    category: 'HRMS',
    title: 'HRMS',
    description:
      'Modular Human Resource Management Systems engineered to unify onboarding, multi-region payroll, compliance reporting, and workforce analytics in a single auditable platform.',
    bullets: [
      'Automated onboarding & lifecycle workflows',
      'Multi-jurisdiction payroll & tax compliance',
      'Real-time executive workforce intelligence',
    ],
    ctaLabel: 'View HRMS Capabilities',
    accentColor: 'ink',
  },
];

export const HIGHLIGHTS: StatHighlight[] = [
  {
    id: 'satisfaction',
    target: 98,
    suffix: '%',
    label: 'Client Satisfaction',
    description: 'Verified annual enterprise partner retention and delivery score.',
    accentClass: 'text-ink-900',
  },
  {
    id: 'projects',
    target: 1450,
    suffix: '+',
    label: 'Projects Completed',
    description: 'Production rollouts across cloud, mobility, and workforce systems.',
    accentClass: 'text-cobalt-600',
  },
  {
    id: 'countries',
    target: 32,
    suffix: '',
    label: 'Countries Served',
    description: 'Compliant multi-region deployment and distributed staffing coverage.',
    accentClass: 'text-ink-900',
  },
  {
    id: 'experience',
    target: 18,
    suffix: '+',
    label: 'Years Experience',
    description: 'Nearly two decades of continuous enterprise technology leadership.',
    accentClass: 'text-[#EA7B24]',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What core services does ApexGrid Technologies offer?',
    answer: {
      prefix: 'We operate across three specialized practices: enterprise technical ',
      parts: [
        { text: 'Staffing', strong: true },
        { text: ' (contract, contract-to-hire, and dedicated engineering pods), custom ' },
        { text: 'Mobility', strong: true },
        { text: ' solutions (native iOS/Android, field operations, and MDM-integrated applications), and ' },
        { text: 'HRMS', strong: true },
        { text: ' platforms (onboarding, payroll, compliance, and workforce analytics).' },
      ],
    },
  },
  {
    id: 'faq-2',
    question: 'Which technologies and cloud platforms do your teams specialize in?',
    answer: {
      prefix: '',
      parts: [
        {
          text: 'Our architects and engineers work across TypeScript, React, Swift, Kotlin, Java, Python, and .NET, deployed on AWS, Microsoft Azure, and Google Cloud. We also integrate seamlessly with enterprise ERP and identity providers including SAP, Workday, Okta, and Microsoft Entra ID.',
        },
      ],
    },
  },
  {
    id: 'faq-3',
    question: 'Which industries do you primarily serve?',
    answer: {
      prefix: '',
      parts: [
        {
          text: 'We support high-compliance and operationally complex sectors including financial services, healthcare and life sciences, global logistics, telecommunications, energy, and federal/state public-sector agencies.',
        },
      ],
    },
  },
  {
    id: 'faq-4',
    question: 'Do you support government contracting and regulated procurement?',
    answer: {
      prefix: '',
      parts: [
        {
          text: 'Yes. We maintain dedicated public-sector delivery practices equipped for strict security clearances, FedRAMP-aligned cloud architectures, Section 508 accessibility compliance, and structured prime or sub-contracting vehicles.',
        },
      ],
    },
  },
  {
    id: 'faq-5',
    question: 'How can candidates submit job applications or join your talent network?',
    answer: {
      prefix: '',
      parts: [
        {
          text: 'Engineers, product designers, and enterprise consultants can submit their profiles directly through our Contact & Talent desk. Our technical recruiters review every application within 48 hours and match qualified candidates to active enterprise and government programs.',
        },
      ],
    },
  },
];
