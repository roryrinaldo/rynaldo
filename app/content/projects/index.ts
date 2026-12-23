import { consulting } from './consulting'
import { enterprise } from './enterprise'
import { independent } from './independent'
import { products } from './products'
import type { Project } from './model'

export const projects: Project[] = [...enterprise, ...consulting, ...products, ...independent]

export const featuredProjects = projects
  .filter((project) => project.featured !== undefined)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0))

export function projectLabel(project: Project) {
  switch (project.category) {
    case 'enterprise':
      return project.year?.toString() ?? project.engagement
    case 'independent':
    case 'other':
      return project.classification
    case 'consulting':
      return project.engagement
    case 'product':
      return project.area
  }
}
