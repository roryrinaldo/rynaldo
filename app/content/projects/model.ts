export const categories = {
  enterprise: 'Enterprise Projects',
  consulting: 'Solution Consulting',
  product: 'Product Development',
  independent: 'Freelance Projects',
  other: 'Other Projects',
} as const

export type Category = keyof typeof categories

export const consultingIntroduction =
  'I worked with clients to clarify requirements, assess options, and prepare technical proposals. Client names are omitted for confidentiality.'

interface ProjectImage {
  src: string
  alt: string
}

interface ProjectBase {
  id: string
  slug: string
  title: string
  overview: string
  visibility: 'public' | 'anonymized'
  featured?: number
  featuredSummary?: string
  client?: string
  initiative?: string
  organization?: string
  year?: number
  role?: string
  responsibilities?: string[]
  contributions?: string[]
  context?: string
  design?: string
  deliverables?: string[]
  stack?: string[]
  cover?: ProjectImage
  gallery?: ProjectImage[]
  related?: string[]
  repository?: string
  demo?: string
}

export interface Enterprise extends ProjectBase {
  category: 'enterprise'
  engagement: 'Client Implementation' | 'Solution Design' | 'Audit Support'
  clientShort?: string
  role: string
  phases?: { title: string; text: string }[]
}

export interface Consulting extends ProjectBase {
  category: 'consulting'
  engagement: 'Technical Proposal' | 'Solution Consulting'
  area: string
  proposalScope?: string
  visibility: 'anonymized'
  client?: never
}

export interface Product extends ProjectBase {
  category: 'product'
  engagement: 'Product Development'
  area: string
}

export interface Independent extends ProjectBase {
  category: 'independent' | 'other'
  engagement: 'Freelance Development' | 'Independent Development'
  classification: string
  features: string[]
}

export type Project = Enterprise | Consulting | Product | Independent
