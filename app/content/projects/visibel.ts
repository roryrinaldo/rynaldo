import type { StageId } from '../process'

export const contributions = [
  {
    id: 'requirements',
    title: 'Product requirements',
    text: 'I translated client needs into use cases, functional requirements and product modules.',
  },
  {
    id: 'architecture',
    title: 'Solution architecture',
    text: 'I designed how on-site video processing would connect to centralized analytics and enterprise systems.',
  },
  {
    id: 'interfaces',
    title: 'Dashboards & data',
    text: 'I created wireframes, modeled the database and defined metrics for retail and mall dashboards.',
  },
  {
    id: 'packaging',
    title: 'Feature packaging',
    text: 'I mapped features to retail and mall packages based on the decisions each customer needed to make.',
  },
  {
    id: 'enablement',
    title: 'Consulting & documentation',
    text: 'I assessed hardware needs and prepared technical proposals, user guides and product presentations.',
  },
] as const

export const workExamples: Partial<
  Record<StageId, { target: (typeof contributions)[number]['id']; text: string }>
> = {
  discover: {
    target: 'requirements',
    text: 'I worked with clients to identify use cases for video analytics.',
  },
  analyze: {
    target: 'packaging',
    text: 'I grouped features into packages for retailers and mall operators.',
  },
  design: {
    target: 'architecture',
    text: 'I mapped how stores could share locally processed analytics across sites.',
  },
  deliver: {
    target: 'enablement',
    text: 'I wrote a guide to help users access services through MyVisibel.',
  },
  improve: {
    target: 'interfaces',
    text: 'I reviewed dashboard workflows and planned interface improvements.',
  },
}
