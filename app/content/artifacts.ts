import type { StageId } from './process'

interface Artifact {
  id: string
  project: string
  title: string
  type: string
  group: string
  stages: StageId[]
  priority?: number
  contribution: string
  purpose: string
}

export type DraftArtifact = Artifact & {
  status: 'draft'
  source: string
  verification: 'verified' | 'unverified'
}

type ApprovedAsset = { status: 'approved'; src: `/artifacts/${string}` }
export type ApprovedArtifact = Artifact & {
  status: 'approved'
  representation: 'Original' | 'Redacted excerpt' | 'Retrospective reconstruction'
  preview?: ApprovedAsset & { alt: string }
  download?: ApprovedAsset
}

// Only independently cleared public records belong here. Never import the private index.
const approved: ApprovedArtifact[] = []
export function artifactsFor(project: string, stage?: StageId) {
  return approved
    .filter(
      (item) =>
        item.status === 'approved' &&
        item.project === project &&
        (!stage || item.stages.includes(stage)),
    )
    .sort((a, b) => (a.priority ?? Infinity) - (b.priority ?? Infinity))
}
