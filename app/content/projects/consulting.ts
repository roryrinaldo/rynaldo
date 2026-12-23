import type { Consulting } from './model'

// Keep client identities out of all public fields, including slugs and metadata.
const briefs: Omit<Consulting, 'id' | 'category' | 'organization' | 'visibility'>[] = [
  {
    slug: 'business-process-mapping',
    title: 'Multi-Branch ERP Analysis',
    area: 'Business Process & ERP Analysis',
    role: 'Business & System Analysis / Solution Design',
    engagement: 'Technical Proposal',
    overview:
      'I assessed workflows across a multi-branch pet care and retail business and defined the scope of a proposed ERP system.',
  },
  {
    slug: 'international-technology-proposal',
    title: 'SaaS Commerce Platform',
    year: 2026,
    area: 'Commerce & SaaS',
    role: 'Solution & Product Architecture',
    engagement: 'Technical Proposal',
    overview:
      'I defined the product architecture and development roadmap for a proposed subscription platform with configurable storefronts and checkout.',
  },
  {
    slug: 'ai-solution-proposal',
    title: 'Aviation AI Proposal',
    area: 'Aviation',
    engagement: 'Technical Proposal',
    overview: 'I helped prepare an AI solution proposal for the aviation sector.',
  },
  {
    slug: 'port-operations-ai',
    title: 'Worker Safety in Port Operations',
    area: 'Maritime & Port Operations',
    engagement: 'Technical Proposal',
    overview:
      'I helped propose how computer vision could support worker safety in port operations.',
  },
  {
    slug: 'customer-service-proposal',
    title: 'Customer Service Management',
    area: 'Service Operations',
    engagement: 'Solution Consulting',
    overview:
      'I defined ticketing requirements and how the proposed system would track service-level commitments.',
  },
  {
    slug: 'technology-proposal-a',
    title: 'Video Visitor Management',
    area: 'Physical Security & Access',
    engagement: 'Technical Proposal',
    overview: 'I helped prepare a proposal for AI-assisted video visitor management.',
  },
  {
    slug: 'technology-proposal-b',
    title: 'Technology Solution Proposal',
    area: 'Technology Consulting',
    engagement: 'Technical Proposal',
    overview:
      'I supported the solution proposal and prepared materials for the product presentation.',
  },
  {
    slug: 'smart-building-consulting',
    title: 'Smart Building & Visitor Management',
    area: 'Smart Buildings',
    engagement: 'Solution Consulting',
    overview:
      'I assessed existing systems and proposed how AI visitor management could integrate with access controls and elevators.',
  },
]

export const consulting: Consulting[] = briefs.map((brief) => ({
  ...brief,
  id: brief.slug,
  category: 'consulting',
  organization: 'DGOS',
  visibility: 'anonymized',
}))
