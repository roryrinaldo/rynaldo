export const domains = [
  {
    key: 'systems',
    label: 'Enterprise & Government Systems',
    slugs: [
      'project-management-system',
      'business-process-mapping',
      'vessel-management-system',
      'customer-service-proposal',
      'visitor-management-system-kemenkeu',
      'asset-management-system',
    ],
  },
  {
    key: 'platforms',
    label: 'Product & SaaS Architecture',
    slugs: [
      'sentrinel',
      'international-technology-proposal',
      'vessel',
      'technology-proposal-b',
    ],
  },
  {
    key: 'intelligence',
    label: 'AI & Smart Infrastructure',
    slugs: [
      'smart-building-consulting',
      'port-operations-ai',
      'ai-solution-proposal',
      'technology-proposal-a',
      'pjvms',
    ],
  },
  {
    key: 'facilities',
    label: 'Data Center & Compliance',
    slugs: [
      'dcim',
      'data-center-management-system',
      'data-center-audit-certification-support',
      'visitor-management-system',
    ],
  },
]

interface Study {
  status: 'Delivered' | 'Architecture & Design' | 'Solution Proposal' | 'Audit Support'
  context: string
  challenge: string
  scope: string[]
  analysis: string
  solution: string
  skills: string[]
}

export const studies: Partial<Record<string, Study>> = {
  'project-management-system': {
    status: 'Delivered',
    context:
      'The project management office needed to coordinate staff, track progress and report on national data center initiatives.',
    challenge:
      'Staff needed a common workflow for daily updates and management reporting. Acceptance also depended on demonstrating each required feature.',
    scope: [
      'Interviewed stakeholders, mapped workflows and designed application and database components.',
      'Developed and deployed the application, checked features against the Terms of Reference and supported user acceptance testing.',
      'Trained users, resolved issues, managed database backups and supported operational handover.',
    ],
    analysis:
      'I traced how project plans, staff assignments and progress updates informed management reports. These relationships guided the application structure and data model.',
    solution:
      'Project+ helps teams plan work, assign staff, track progress and prepare management reports.',
    skills: ['Business analysis', 'System design', 'Software delivery', 'User acceptance testing'],
  },
  sentrinel: {
    status: 'Architecture & Design',
    context:
      'Infrastructure teams need to monitor devices, environmental conditions, visitor access and video events together.',
    challenge:
      'The design had to connect distinct monitoring workflows while keeping actor responsibilities and business rules clear.',
    scope: [
      'Defined product modules and specified primary and alternative use case flows.',
      'Designed the database and entity relationships and contributed to dashboard layouts.',
      'Prepared technical documentation, product proposals and presentation materials.',
    ],
    analysis:
      'The SENTRINEL UIIM design covered six operational service areas. The database specification defined 32 tables. Both figures describe the documented design scope.',
    solution:
      'The proposed architecture connects device monitoring, access management and video analytics with reporting and notifications.',
    skills: [
      'Product architecture',
      'System analysis',
      'Data modeling',
      'Infrastructure management',
    ],
  },
  'business-process-mapping': {
    status: 'Solution Proposal',
    context:
      'Branches combined veterinary care, pet services and retail with manufacturing, distribution and inventory operations.',
    challenge:
      'A transaction in one module could affect stock or accounting elsewhere. The proposal needed to define which records each module would maintain.',
    scope: [
      'Reviewed existing applications, operating procedures and workflows to identify functional gaps.',
      'Mapped eight functional areas, including human resources, finance and accounting, and asset management.',
      'Clarified requirements and contributed to the ERP proposal.',
    ],
    analysis:
      'I mapped cross-module dependencies and identified where automated posting and real-time synchronization would be needed across branches.',
    solution:
      'The proposed ERP would give branches a shared source of business records and connect operational transactions to inventory and finance.',
    skills: [
      'ERP analysis',
      'Process mapping',
      'Functional requirements',
      'Business system integration',
    ],
  },
  'international-technology-proposal': {
    status: 'Solution Proposal',
    context:
      'The 2026 proposal for Malaysia explored how merchants could configure their own storefronts on a subscription platform.',
    challenge:
      'Merchants needed control over checkout and fulfillment while the platform needed common governance and integration rules.',
    scope: [
      'Defined target users, product value and the subscription model.',
      'Mapped capabilities to modules and specified extension and API requirements.',
      'Prepared a development scope, delivery roadmap and commercial proposal structure.',
    ],
    analysis:
      'I separated the customer experience, no-code templates and smart checkout forms from commerce operations, marketing, customer relationship management and platform governance.',
    solution:
      'The proposed architecture connects configurable storefronts to fulfillment, QR features and third-party services through APIs.',
    skills: [
      'SaaS architecture',
      'Product analysis',
      'Functional architecture',
      'Solution consulting',
    ],
  },
  'vessel-management-system': {
    status: 'Solution Proposal',
    context: 'A maritime operator was considering how to modernize its vessel monitoring platform.',
    challenge:
      'The proposal needed to address user experience, maintainability and integration with vessel tracking technologies.',
    scope: [
      'Assessed current workflows, the technology stack, performance considerations and data architecture.',
      'Documented functional gaps and high-level integration and security requirements.',
      'Prepared technical specifications, functional scope and a proposed implementation timeline.',
    ],
    analysis:
      'I compared existing capabilities with operational needs and documented where modular components and API boundaries could simplify future changes.',
    solution:
      'The proposal describes a modular monitoring application with API connections to vessel tracking systems. My role covered solution definition and documentation.',
    skills: [
      'System assessment',
      'Gap analysis',
      'Modernization planning',
      'Solution architecture',
    ],
  },
  dcim: {
    status: 'Architecture & Design',
    context:
      'Data center teams need to connect infrastructure monitoring with maintenance work, asset records and visitor access.',
    challenge:
      'The specifications had to explain how operators would act on monitoring information and track maintenance tasks.',
    scope: [
      'Prepared functional and technical specifications.',
      'Diagrammed infrastructure management and maintenance use cases.',
      'Defined asset and visitor management requirements.',
    ],
    analysis: 'I mapped operator actions to monitoring, reporting and notification requirements.',
    solution:
      'The design combines infrastructure dashboards with asset and visitor records, maintenance workflows and operational notifications.',
    skills: ['System design', 'Infrastructure monitoring', 'Functional specification'],
  },
  'data-center-management-system': {
    status: 'Architecture & Design',
    context:
      'BGN needed a central view of data center infrastructure assets and operational information.',
    challenge:
      'Each dashboard view needed a clear connection to the records that would supply its data.',
    scope: [
      'Prepared technical documentation and monitoring dashboard concepts.',
      'Contributed to the functional structure and database design.',
    ],
    analysis:
      'I identified the information operators needed and modeled the relationships between the underlying entities.',
    solution:
      'The specifications describe a central monitoring dashboard supported by a structured asset data model.',
    skills: ['System architecture', 'Dashboard design', 'Database modeling'],
  },
  'data-center-audit-certification-support': {
    status: 'Audit Support',
    context:
      'The Cikarang data center was preparing assessment documentation for TIA-942 Rated-4 requirements.',
    challenge:
      'Auditors needed traceable responses to information requests and assessment findings.',
    scope: [
      'Supported on-site assessment and audit preparation.',
      'Organized certification records and contributed to technical assessment reports.',
      'Coordinated technical questions and responses with Australian auditors.',
    ],
    analysis:
      'I helped relate requests for information to available evidence and documented findings and responses for review.',
    solution:
      'My role was to organize supporting records and technical correspondence for the assessment team.',
    skills: [
      'Infrastructure assessment',
      'Compliance support',
      'Technical reporting',
      'Stakeholder coordination',
    ],
  },
}
