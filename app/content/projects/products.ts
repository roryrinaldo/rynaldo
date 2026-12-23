import type { Product } from './model'

const initiatives: Pick<
  Product,
  | 'slug'
  | 'title'
  | 'initiative'
  | 'organization'
  | 'role'
  | 'overview'
  | 'area'
  | 'featuredSummary'
  | 'featured'
>[] = [
  {
    slug: 'visibel-ai',
    title: 'visibel.ai',
    organization: 'PT Visibel Ardaya Imaji',
    role: 'Solutions Architect',
    initiative: 'AI Video Analytics Platform',
    featured: 2,
    area: 'Artificial Intelligence, Computer Vision, Edge Computing, Enterprise Analytics',
    featuredSummary:
      'AI video analytics platform combining edge intelligence, enterprise integration, and business analytics, with contributions spanning product requirements, solution architecture, data modeling, and feature packaging.',
    overview:
      'I helped the product team design a platform that uses existing CCTV footage to analyze visitor traffic and store operations.',
  },
  {
    slug: 'sentrinel',
    title: 'SENTRINEL',
    area: 'Product & System Architecture',
    role: 'Software Architect / System Analyst',
    overview:
      'I designed modules and data structures for a platform combining device monitoring, visitor management, video analytics and environmental monitoring.',
    featured: 5,
  },
  {
    slug: 'dcim',
    title: 'DCIM',
    initiative: 'Data Center Infrastructure Management',
    area: 'Infrastructure Monitoring',
    role: 'System Architect / Solution Design',
    overview:
      'I specified a centralized system for monitoring infrastructure, managing assets and visitors, and scheduling maintenance.',
  },
  {
    slug: 'pjvms',
    title: 'PJVMS',
    area: 'Software Development & Technical Proposals',
    overview:
      'I helped prepare the visitor management proposal, developed features and fixed defects.',
  },
  {
    slug: 'vessel',
    title: 'Vessel',
    area: 'Product & Solution Development',
    overview: 'I helped define Vessel’s scope and prepare technical proposals for its development.',
  },
]

export const products: Product[] = initiatives.map((item) => ({
  ...item,
  id: item.slug,
  organization: item.organization ?? 'PT Digital Otoma Solusi',
  category: 'product',
  engagement: 'Product Development',
  visibility: 'public',
}))
