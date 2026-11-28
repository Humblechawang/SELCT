export const NAV_LINKS = [
  { label: 'Problem', href: '#problem' },
  { label: 'Concept', href: '#concept' },
  { label: 'Package', href: '#package' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'FAQ', href: '#faq' },
] as const

export const PROBLEM_POINTS = [
  {
    title: 'Context gets re-explained',
    body: 'Every new chat, document or teammate starts from zero. The goal, the decisions and the last status all have to be typed out again.',
  },
  {
    title: 'Structure gets lost',
    body: 'A tidy table becomes a wall of text the moment it crosses from one tool to the next. You spend the saved time reformatting.',
  },
  {
    title: 'Work gets scattered',
    body: 'Notes live in one place, drafts in another and decisions in a third. Picking the work back up means hunting for the thread.',
  },
] as const

export const CONTINUITY_STOPS = [
  { id: 'notes', label: 'Notes', caption: 'Where the idea starts' },
  { id: 'chat', label: 'AI chat', caption: 'Where it gets shaped' },
  { id: 'sheet', label: 'Spreadsheet', caption: 'Where it gets structured' },
] as const

export const CONTEXT_TAGS = ['Goal', 'Decision', 'Status'] as const

export const PILLARS = [
  {
    name: 'Copy',
    line: 'Move content in the shape the destination expects.',
    body: 'Select something and carry it across with its structure intact: tables stay tables, lists stay lists.',
  },
  {
    name: 'Create',
    line: 'Turn a selection into a starting point.',
    body: 'Choose a template and get an editable draft that already knows what you selected.',
  },
  {
    name: 'Package',
    line: 'Bundle the context, not just the content.',
    body: 'Gather background, goals, decisions, progress and next actions into one portable package.',
  },
] as const

export const PACKAGE_SECTIONS = [
  {
    id: 'background',
    title: 'Project background',
    text: 'Research report on how teams carry context between the tools they use.',
  },
  {
    id: 'goals',
    title: 'Goals',
    text: 'Prepare a structured report that a new reader can follow without a call.',
  },
  {
    id: 'decisions',
    title: 'Decisions',
    text: 'Use a consistent table structure across every section.',
  },
  {
    id: 'progress',
    title: 'Progress',
    text: 'Status: drafting. Three sources summarised in the comparison table.',
  },
  {
    id: 'open',
    title: 'Open questions',
    text: 'Which export format should the final table use?',
  },
  {
    id: 'next',
    title: 'Next actions',
    text: 'Review the table with the team, then draft the executive summary.',
  },
] as const

export type PackageSectionId = (typeof PACKAGE_SECTIONS)[number]['id']

export const PACKAGE_HANDOFFS: {
  id: string
  label: string
  summary: string
  sections: PackageSectionId[]
}[] = [
  {
    id: 'chat',
    label: 'Start a fresh AI chat',
    summary:
      'Open a new conversation with everything it needs to be useful from the first message.',
    sections: ['background', 'goals', 'decisions', 'progress', 'next'],
  },
  {
    id: 'teammate',
    label: 'Hand off to a teammate',
    summary:
      'Give someone the full picture, including what is still undecided, without a catch-up call.',
    sections: ['background', 'decisions', 'progress', 'open'],
  },
  {
    id: 'later',
    label: 'Resume next week',
    summary:
      'Return to the work and see where you left off, what is blocked and what comes next.',
    sections: ['goals', 'progress', 'open', 'next'],
  },
]

export const DIFFERENCES = [
  {
    title: 'Context travels with content',
    body: 'Copy and paste moves text. We are designing SELCT to move the goal, the decisions and the status along with it.',
  },
  {
    title: 'Shaped for the destination',
    body: 'The same selection can become spreadsheet rows, an email paragraph or a chat message, without manual cleanup.',
  },
  {
    title: 'You stay in control',
    body: 'You choose what to select and what goes into a package. Nothing is meant to leave your hands unless you send it.',
  },
  {
    title: 'Works between tools',
    body: 'The vision is a layer that sits between the tools you already use, rather than another place to keep work.',
  },
] as const

export const WORKFLOW_STEPS = [
  {
    id: 'research',
    title: 'Research in one place',
    body: 'Mara is gathering findings for a report. Notes, a survey draft and a comparison table are spread across three tools.',
    visual: ['Interview notes', 'Survey draft', 'Comparison table'],
  },
  {
    id: 'select',
    title: 'Select what matters',
    body: 'She selects the comparison table and the key decision about structure. SELCT would offer Copy, Create or Package.',
    visual: ['Selected: comparison table', 'Selected: structure decision'],
  },
  {
    id: 'package',
    title: 'Package the context',
    body: 'A package gathers the background, goals, decisions, progress, open questions and next actions around her selection.',
    visual: ['Background', 'Goals', 'Decisions', 'Progress', 'Open questions', 'Next actions'],
  },
  {
    id: 'move',
    title: 'Continue somewhere new',
    body: 'She opens a fresh AI chat and a teammate opens the same package. Neither starts from zero.',
    visual: ['Fresh AI chat', 'Teammate review'],
  },
] as const

export const FAQS = [
  {
    q: 'Is SELCT available to download?',
    a: 'Not yet. SELCT is in development and this website is a pre-launch concept. There is no download, and nothing on this page controls any real application.',
  },
  {
    q: 'What is the interactive demo?',
    a: 'It is a self-contained simulation that shows what we are designing. It runs entirely in your browser, uses sample content and does not connect to any other app or to your clipboard.',
  },
  {
    q: 'Which tools will SELCT work with?',
    a: 'We have not published a list of supported tools or integrations. Our vision is to work between the tools people already use, and we will be specific about support once it exists.',
  },
  {
    q: 'Will SELCT capture my conversations automatically?',
    a: 'We are not promising that. The design centres on you choosing what to select and what to include in a package.',
  },
  {
    q: 'What happens to my email if I sign up?',
    a: 'The early-access form is optional. Right now it is a prototype: unless a mailing backend has been configured for this deployment, nothing is stored and the form will tell you so.',
  },
  {
    q: 'When is the launch?',
    a: 'We have not announced a date. We would rather share real progress than guess.',
  },
] as const
