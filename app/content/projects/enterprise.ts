import type { Enterprise } from './model'

const engagements: Omit<Enterprise, 'id' | 'category' | 'organization' | 'visibility'>[] = [
  {
    slug: 'project-management-system',
    title: 'Project+ — Project Management System',
    client: 'Ministry of Communication and Digital Affairs (KOMDIGI)',
    clientShort: 'KOMDIGI',
    year: 2024,
    role: 'Software Engineer / System Analysis & Delivery',
    engagement: 'Client Implementation',
    featured: 1,
    overview:
      'I worked with project teams to define workflows, develop and deploy Project+, and support users through acceptance testing and handover.',
  },
  {
    slug: 'vessel-management-system',
    title: 'Vessel Monitoring System',
    year: 2026,
    role: 'Solution Analysis & Technical Proposal',
    engagement: 'Solution Design',
    featured: 3,
    overview:
      'I assessed an existing vessel monitoring platform and documented a proposal for modernizing its architecture and integrations.',
  },
  {
    slug: 'data-center-management-system',
    title: 'Data Center Management System',
    client: 'National Nutrition Agency (BGN)',
    clientShort: 'BGN',
    year: 2025,
    role: 'System Architect',
    engagement: 'Solution Design',
    featured: 4,
    overview:
      'I translated data center operations requirements into dashboard concepts, functional specifications and a database design.',
  },
  {
    slug: 'data-center-audit-certification-support',
    title: 'Data Center Audit & Certification Support',
    client: 'National Data Center Cikarang (PDNC)',
    clientShort: 'PDNC',
    year: 2024,
    role: 'Data Center Audit Support',
    engagement: 'Audit Support',
    featured: 6,
    overview:
      'I supported an on-site assessment against TIA-942 Rated-4 requirements and coordinated technical communication with Australian auditors.',
  },
  {
    slug: 'visitor-management-system',
    title: 'Visitor Management System',
    client: 'National Data Center Cikarang (PDNC)',
    clientShort: 'PDNC',
    year: 2024,
    role: 'System Architect',
    engagement: 'Solution Design',
    overview:
      'I helped design and document a proposed visitor management system for a data center.',
    deliverables: ['Solution proposal', 'System design documentation'],
  },
  {
    slug: 'visitor-management-system-kemenkeu',
    title: 'Visitor Management System',
    client: 'Ministry of Finance (Kemenkeu)',
    clientShort: 'Kemenkeu',
    year: 2024,
    role: 'Software Engineer',
    engagement: 'Client Implementation',
    overview: 'I helped design, extend and maintain a visitor management application.',
    responsibilities: [
      'Contributed to new features and resolved defects.',
      'Prepared technical documentation.',
    ],
  },
  {
    slug: 'asset-management-system',
    title: 'Asset Management System',
    client: 'Jakarta City Hall',
    clientShort: 'Jakarta City Hall',
    year: 2023,
    role: 'Software Engineer',
    engagement: 'Client Implementation',
    overview:
      'I developed features and fixed defects in a government asset management application.',
    responsibilities: ['Developed new features, improved existing ones, and fixed defects.'],
  },
]

export const enterprise: Enterprise[] = engagements.map((item) => ({
  ...item,
  id: item.slug,
  category: 'enterprise',
  organization: 'DGOS',
  visibility: item.client ? 'public' : 'anonymized',
}))
