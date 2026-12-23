import type { Category } from './projects/model'

export const profile = {
  name: 'Rory Rinaldo',
  headline: 'Solutions Architect | System & Solution Analyst',
  metaDescription:
    'I bridge business needs and technology through requirements analysis, solution architecture, and end-to-end digital solution delivery.',
  summary:
    'I work with stakeholders to understand how their teams operate, then turn those needs into requirements, system designs and working software. My projects span enterprise applications, ERP, SaaS products, AI, data center infrastructure and system modernization.',
  background:
    'I bring three years of professional experience in analysis and solution architecture. I’ve also worked as a freelance software developer for over five years, including during that period.',
  education: {
    degree: 'Bachelor of Applied Computer in Information Systems',
    institution: 'Politeknik Caltex Riau',
  },
  contact: 'Have a project or role in mind? I’d love to hear about it.',
  resume: null as `/${string}.pdf` | null,
  email: 'roryrinaldo06@gmail.com',
  linkedin: 'https://www.linkedin.com/in/roryrinaldo',
  github: 'https://github.com/roryrinaldo',
}

interface Highlight {
  value: string
  label: string
  detail: string
}

export const highlights: Highlight[] = [
  {
    value: '3+',
    label: 'Years of Professional Experience',
    detail: 'System Analysis & Solution Architecture',
  },
  {
    value: '5+',
    label: 'Years of Freelance Experience',
    detail: 'Software Development & Engineering',
  },
  { value: '20+', label: 'Independent Software Projects', detail: 'Web, Mobile, AI & Analytics' },
]

interface Competency {
  icon: 'analysis' | 'architecture' | 'engineering' | 'consulting' | 'product' | 'infrastructure'
  title: string
  description: string
}

export const expertise: Competency[] = [
  {
    icon: 'analysis',
    title: 'Business & Requirements Analysis',
    description:
      'Stakeholder interviews, process mapping, gap analysis, ERP requirements, and functional and non-functional specifications.',
  },
  {
    icon: 'architecture',
    title: 'System & Solution Architecture',
    description:
      'Functional architecture, system modeling, integration design, database architecture, technology assessment and modernization.',
  },
  {
    icon: 'product',
    title: 'Product Architecture',
    description:
      'Product definition, capability mapping, SaaS module design, feature specifications and product roadmaps.',
  },
  {
    icon: 'consulting',
    title: 'Technical Pre-Sales & Consulting',
    description:
      'Solution presentations, technical proposals, scope definition, estimates and implementation plans.',
  },
  {
    icon: 'engineering',
    title: 'Software Delivery',
    description:
      'Development, deployment, feature compliance checks, user acceptance testing, maintenance and technical documentation.',
  },
  {
    icon: 'infrastructure',
    title: 'AI, Infrastructure & Compliance',
    description:
      'Computer vision integration, smart building design, data center monitoring, infrastructure assessments and certification support.',
  },
]

interface Role {
  title: string
  organization: string
  dates: string
  scope: string
  company?: string
  responsibilities?: string[]
  projects?: Category | 'dgos'
  productSlug?: string
}

export const experience: Role[] = [
  {
    title: 'Solutions Architect',
    organization: 'visibel.ai',
    productSlug: 'visibel-ai',
    company: 'PT Visibel Ardaya Imaji',
    dates: 'June 2025 – November 2026',
    scope:
      'Designed computer vision systems connecting CCTV cameras and edge AI devices to backend services and analytics dashboards.',
    responsibilities: [
      'Worked with clients to identify their needs and assess technical options.',
      'Specified system behavior and how components would integrate with existing platforms.',
      'Assessed hardware, camera capacity, and infrastructure needs.',
      'Prepared technical proposals, RFI/RFP responses, service frameworks, and implementation roadmaps.',
      'Modeled capital and operating costs for proposals.',
      'Supported pre-sales presentations.',
      'Coordinated with clients, business partners, and cross-functional engineering teams.',
    ],
  },
  {
    title: 'Software Architect (System & Solution Analyst)',
    organization: 'DGOS',
    company: 'PT Digital Otoma Solusi',
    projects: 'dgos',
    dates: 'November 2023 – November 2026',
    scope:
      'I translated operational needs into system designs and delivery plans for government agencies, data centers, commercial buildings, maritime operators and business management teams.',
    responsibilities: [
      'Interviewed stakeholders and assessed existing workflows, system limitations and gaps.',
      'Wrote functional specifications, use cases and business rules.',
      'Designed modules, data models, integrations and monitoring dashboards.',
      'Prepared technical proposals, solution presentations, delivery scopes and implementation plans.',
      'Developed concepts for CCTV analytics, visitor management and smart buildings.',
      'Supported application development, deployment, acceptance testing, maintenance and backups.',
      'Helped prepare data center assessments and certification records and coordinated with international auditors.',
    ],
  },
  {
    title: 'Freelance Software Developer',
    organization: 'Independent',
    projects: 'independent',
    dates: '2021 – Present',
    scope:
      'Build web and mobile applications for e-commerce, image classification, and information management.',
  },
  {
    title: 'Frontend Developer Intern',
    organization: 'Bapenda Provinsi Riau',
    dates: 'March 2021 – August 2021',
    scope:
      'Built the frontend for the Regional Revenue Projection System and took part in user assessments.',
  },
]
