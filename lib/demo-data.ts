export type DemoTab = 'copy' | 'create' | 'package'
export type CopyDestination = 'sheet' | 'email' | 'chat'
export type TemplateId = 'brief' | 'status' | 'notes'

export type DemoBlock =
  | { id: string; kind: 'text'; label: string; value: string }
  | {
      id: string
      kind: 'table'
      label: string
      headers: string[]
      rows: string[][]
    }

export const DEMO_DOC_TITLE = 'Research report'

export const DEMO_BLOCKS: DemoBlock[] = [
  { id: 'project', kind: 'text', label: 'Project', value: 'Research report' },
  {
    id: 'goal',
    kind: 'text',
    label: 'Goal',
    value: 'Prepare a structured report',
  },
  { id: 'status', kind: 'text', label: 'Status', value: 'Drafting' },
  {
    id: 'decision',
    kind: 'text',
    label: 'Important decision',
    value: 'Use a consistent table structure',
  },
  {
    id: 'table',
    kind: 'table',
    label: 'Source comparison',
    headers: ['Source', 'Finding', 'Confidence'],
    rows: [
      ['Interview notes', 'Context is re-explained at each handoff', 'High'],
      ['Survey draft', 'Copy and paste loses table structure', 'Medium'],
      ['Desk research', 'People switch tools many times a day', 'Medium'],
    ],
  },
]

export const COPY_DESTINATIONS: { id: CopyDestination; label: string }[] = [
  { id: 'sheet', label: 'Spreadsheet' },
  { id: 'email', label: 'Email' },
  { id: 'chat', label: 'Chat message' },
]

export type CopyResult =
  | { kind: 'grid'; headers: string[]; rows: string[][] }
  | { kind: 'text'; text: string }

export function getCopyResult(
  block: DemoBlock,
  destination: CopyDestination,
): CopyResult {
  if (block.kind === 'text') {
    if (destination === 'sheet') {
      return {
        kind: 'grid',
        headers: ['Field', 'Value'],
        rows: [[block.label, block.value]],
      }
    }
    if (destination === 'email') {
      return {
        kind: 'text',
        text: `Hi team,\n\nQuick update on the report. ${block.label.toLowerCase()}: ${block.value.toLowerCase()}.\n\nThanks`,
      }
    }
    return { kind: 'text', text: `• ${block.label} — ${block.value}` }
  }

  if (destination === 'sheet') {
    return { kind: 'grid', headers: block.headers, rows: block.rows }
  }
  if (destination === 'email') {
    const lines = block.rows
      .map(([source, finding, confidence]) => `- ${source}: ${finding} (${confidence.toLowerCase()} confidence)`)
      .join('\n')
    return {
      kind: 'text',
      text: `Hi team,\n\nHere is the source summary so far:\n\n${lines}\n\nThanks`,
    }
  }
  return {
    kind: 'text',
    text: block.rows.map(([source, finding]) => `• ${source} — ${finding}`).join('\n'),
  }
}

export const TEMPLATES: { id: TemplateId; label: string }[] = [
  { id: 'brief', label: 'Brief' },
  { id: 'status', label: 'Status update' },
  { id: 'notes', label: 'Meeting notes' },
]

export function blockToPlainText(block: DemoBlock): string {
  if (block.kind === 'text') return `${block.label}: ${block.value}`
  return block.rows.map(([a, b]) => `${a} — ${b}`).join('\n')
}

export function getDraft(template: TemplateId, block: DemoBlock) {
  const selected = blockToPlainText(block)
  switch (template) {
    case 'brief':
      return {
        title: 'Research report: brief',
        body: `Background\nThis report explores how context moves between tools.\n\nFrom your selection\n${selected}\n\nGoal\nPrepare a structured report.\n\nNext step\nConfirm the structure with the team.`,
      }
    case 'status':
      return {
        title: 'Research report: status update',
        body: `Status\nDrafting.\n\nFrom your selection\n${selected}\n\nBlockers\nNone so far.\n\nNext\nShare the draft for review.`,
      }
    case 'notes':
      return {
        title: 'Research report: meeting notes',
        body: `Attendees\nAdd names here.\n\nDiscussed\n${selected}\n\nDecisions\nUse a consistent table structure.\n\nActions\nAssign an owner for each open question.`,
      }
  }
}
