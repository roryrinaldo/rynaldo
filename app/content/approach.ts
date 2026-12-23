export const approach = {
  feedback:
    'Feedback can change the scope or reveal a missed requirement. When it does, I revisit the relevant decision with the team.',
  stages: [
    { id: 'discover', title: 'Discover' },
    { id: 'analyze', title: 'Analyze' },
    { id: 'design', title: 'Design' },
    { id: 'plan', title: 'Plan' },
    { id: 'deliver', title: 'Deliver' },
    { id: 'validate', title: 'Validate' },
    { id: 'improve', title: 'Improve' },
  ] as const,
}
