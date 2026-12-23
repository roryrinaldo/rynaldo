import type { approach } from './approach'

export type StageId = (typeof approach.stages)[number]['id']

interface ProcessDetail {
  question: string
  practice: string
  examples: string[]
}

export const processDetails: Record<StageId, ProcessDetail> = {
  discover: {
    question: 'Where does the work get difficult?',
    practice:
      'I ask stakeholders to walk me through a real task. I compare their account with existing systems, meeting notes and operating procedures to understand who makes decisions and where handoffs break down.',
    examples: ['project-context', 'erp-review', 'vessel-review'],
  },
  analyze: {
    question: 'What must the system do?',
    practice:
      'I translate business needs into workflows, rules and acceptance criteria. I check exceptions and information gaps with the people who will use the system.',
    examples: ['management-needs', 'erp-scope', 'service-rules'],
  },
  design: {
    question: 'How should the parts fit together?',
    practice:
      'I trace each user action through its business rules, data and integrations. This helps me decide where one module ends and another begins.',
    examples: ['use-cases', 'dcim-flows', 'commerce-map', 'vessel-concept', 'monitoring-view'],
  },
  plan: {
    question: 'What should the team build first?',
    practice:
      'I separate essential capabilities from later extensions, check dependencies and document the proposed scope and delivery sequence for review.',
    examples: ['commerce-plan', 'vessel-plan', 'port-scope', 'building-review'],
  },
  deliver: {
    question: 'How will people start using the system?',
    practice:
      'I work with engineers on development and deployment, then help users practice their daily tasks. For operational handover, I document how to use and maintain the application.',
    examples: ['rollout', 'visitor-docs'],
  },
  validate: {
    question: 'What evidence shows the requirements are met?',
    practice:
      'For applications, I compare features with agreed requirements and support user acceptance tests. For infrastructure assessments, I help the audit team organize evidence and respond to questions.',
    examples: ['acceptance', 'assessment'],
  },
  improve: {
    question: 'What needs to change after release?',
    practice:
      'I review reported issues against expected behavior, support fixes and document changes. I also look for recurring issues that point to a missing requirement.',
    examples: ['issues', 'visitor-fixes'],
  },
}
