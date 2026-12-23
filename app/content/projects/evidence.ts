import type { ApprovedArtifact } from '../artifacts'

export interface Evidence {
  id: string
  project: string
  title: string
  category: string
  purpose: string
  preview?: ApprovedArtifact['preview']
  download?: ApprovedArtifact['download']
}

// Public descriptions only. An entry describes the work, not ownership of the source material.
function entry(
  id: string,
  project: string,
  category: string,
  title: string,
  purpose: string,
): Evidence {
  return { id, project, category, title, purpose }
}
const management = 'project-management-system'
const erp = 'business-process-mapping'
const commerce = 'international-technology-proposal'
const vessel = 'vessel-management-system'
const audit = 'data-center-audit-certification-support'
export const evidence = [
  entry(
    'project-context',
    management,
    'Discovery',
    'Project overview',
    'Identify who plans work, assigns staff and reviews progress.',
  ),
  entry(
    'management-needs',
    management,
    'Analysis',
    'Business requirements & process diagrams',
    'Connect stakeholder needs to planning, workforce coordination and reporting workflows.',
  ),
  entry(
    'management-data',
    management,
    'Design',
    'Business context & database design',
    'Show the project actors, system boundaries and data relationships behind progress reporting.',
  ),
  entry(
    'rollout',
    management,
    'Delivery',
    'Installation report & user manual',
    'Describe deployment steps and guide staff through application features.',
  ),
  entry(
    'acceptance',
    management,
    'Validation',
    'Feature compliance & user acceptance records',
    'Compare installed features with the Terms of Reference and document acceptance checks.',
  ),
  entry(
    'issues',
    management,
    'Maintenance',
    'Bug reports',
    'Record unexpected behavior and track fixes during operational support.',
  ),
  entry(
    'use-cases',
    'sentrinel',
    'Analysis',
    'Product structure & use case specifications',
    'Define actors, main and alternative flows, business rules and functional modules.',
  ),
  entry(
    'sent-data',
    'sentrinel',
    'Data design',
    'Database design & entity–relationship diagram',
    'Document the tables and relationships that support the proposed services.',
  ),
  entry(
    'sent-architecture',
    'sentrinel',
    'Architecture',
    'Solution diagram & dashboard design',
    'Show how device, access and video events could feed shared monitoring views.',
  ),
  entry(
    'sent-proposal',
    'sentrinel',
    'Communication',
    'Whitepaper, pitch deck & technical proposal',
    'Explain the product concept and its intended infrastructure management capabilities.',
  ),
  entry(
    'erp-review',
    erp,
    'Reviewed references',
    'Existing application assessment',
    'Compare the applications with operating procedures, API references and meeting notes to identify gaps.',
  ),
  entry(
    'erp-scope',
    erp,
    'Analysis',
    'Functional requirements & module map',
    'Describe responsibilities across eight business areas and identify cross-module data exchanges.',
  ),
  entry(
    'erp-proposal',
    erp,
    'Planning',
    'ERP solution proposal',
    'Summarize the proposed scope and integration principles for review.',
  ),
  entry(
    'commerce-map',
    commerce,
    'Design',
    'Functional architecture & capability map',
    'Organize storefront, checkout, fulfillment and platform administration into modules with defined responsibilities.',
  ),
  entry(
    'commerce-plan',
    commerce,
    'Planning',
    'Development proposal & delivery roadmap',
    'Translate module specifications into a scope of work and a proposed delivery sequence.',
  ),
  entry(
    'vessel-review',
    vessel,
    'Discovery',
    'Existing system assessment',
    'Compare current vessel monitoring workflows with operational needs and identify modernization priorities.',
  ),
  entry(
    'vessel-concept',
    vessel,
    'Architecture',
    'Solution architecture concept',
    'Define the proposed modules and API boundaries for vessel tracking integrations.',
  ),
  entry(
    'vessel-plan',
    vessel,
    'Planning',
    'Technical proposal & timeline',
    'Set out the functional scope and sequence of proposed modernization work.',
  ),
  entry(
    'dcim-flows',
    'dcim',
    'Design',
    'Infrastructure & maintenance use cases',
    'Show how operators monitor equipment and manage maintenance activities.',
  ),
  entry(
    'dcim-spec',
    'dcim',
    'Specification',
    'DCIM technical specifications',
    'Define monitoring, visitor management, asset records and notification requirements.',
  ),
  entry(
    'monitoring-view',
    'data-center-management-system',
    'Design',
    'Dashboard design & technical specifications',
    'Connect the information operators need to the proposed monitoring views.',
  ),
  entry(
    'monitoring-erd',
    'data-center-management-system',
    'Data design',
    'Entity–relationship diagram',
    'Describe relationships between asset records and operational data.',
  ),
  entry(
    'assessment',
    audit,
    'Audit support',
    'Assessment reports & certification records',
    'Organize technical evidence for the on-site assessment and auditor review.',
  ),
  entry(
    'audit-requests',
    audit,
    'Audit support',
    'Information requests & responses',
    'Track auditor questions, findings and supporting responses.',
  ),
  entry(
    'service-rules',
    'customer-service-proposal',
    'Analysis',
    'Ticketing requirements',
    'Clarify ticket workflows and how to monitor service-level commitments.',
  ),
  entry(
    'port-scope',
    'port-operations-ai',
    'Planning',
    'Worker safety proposal',
    'Explain the proposed use of computer vision in port operations.',
  ),
  entry(
    'building-review',
    'smart-building-consulting',
    'Planning',
    'Integration scope',
    'Identify dependencies between visitor management, access controls and elevators.',
  ),
  entry(
    'visitor-docs',
    'visitor-management-system-kemenkeu',
    'Delivery',
    'Application documentation',
    'Explain visitor management features for ongoing use and maintenance.',
  ),
  entry(
    'visitor-fixes',
    'pjvms',
    'Maintenance',
    'Feature updates & defect fixes',
    'Address reported behavior in visitor management workflows.',
  ),
]
