'use client'

import { Copy, FilePlus2, Layers, X } from 'lucide-react'
import { useEffect } from 'react'
import { cn } from '@/lib/utils'
import {
  DEMO_BLOCKS,
  DEMO_DOC_TITLE,
  type DemoBlock,
  type DemoTab,
} from '@/lib/demo-data'

const ACTIONS: { id: DemoTab; label: string; Icon: typeof Copy }[] = [
  { id: 'copy', label: 'Copy', Icon: Copy },
  { id: 'create', label: 'Create', Icon: FilePlus2 },
  { id: 'package', label: 'Package', Icon: Layers },
]

type Props = {
  selectedId: string | null
  popupOpen: boolean
  activeTab: DemoTab
  onSelect: (id: string) => void
  onAction: (tab: DemoTab) => void
  onClosePopup: () => void
}

function QuickAction({
  activeTab,
  onAction,
  onClose,
}: {
  activeTab: DemoTab
  onAction: (tab: DemoTab) => void
  onClose: () => void
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      role="group"
      aria-label="SELCT Quick Actions (simulated)"
      className="absolute left-3 top-[calc(100%-3.25rem)] z-20 w-[calc(100%-1.5rem)] max-w-sm animate-in fade-in zoom-in-95 duration-200"
    >
      <div className="rounded-2xl bg-ink p-1.5 text-paper shadow-[0_18px_40px_-12px_rgb(11_11_12/0.55)]">
        <div className="flex items-center gap-1">
          {ACTIONS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onAction(id)}
              aria-pressed={activeTab === id}
              className={cn(
                'flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl px-2 text-sm font-medium transition-colors',
                activeTab === id
                  ? 'bg-signal text-ink'
                  : 'hover:bg-paper/10',
              )}
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Quick Action"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl hover:bg-paper/10"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  )
}

export function DemoDocument({
  selectedId,
  popupOpen,
  activeTab,
  onSelect,
  onAction,
  onClosePopup,
}: Props) {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line bg-paper-2/60 px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden>
          <span className="size-2.5 rounded-full bg-ink/20" />
          <span className="size-2.5 rounded-full bg-ink/20" />
          <span className="size-2.5 rounded-full bg-ink/20" />
        </div>
        <p className="eyebrow text-mute">Sample document</p>
      </div>

      <div className="p-4 md:p-6">
        <h3 className="text-2xl font-semibold tracking-tight">
          {DEMO_DOC_TITLE}
        </h3>
        <p className="mt-1 text-sm text-mute">
          {selectedId
            ? 'Selected. Choose an action.'
            : 'Tap or click any line, or the table, to select it.'}
        </p>

        <div className="mt-5 flex flex-col gap-2">
          {DEMO_BLOCKS.map((block) => {
            const selected = block.id === selectedId
            return (
              <div
                key={block.id}
                className={cn('relative', selected && popupOpen && 'pb-14')}
              >
                <BlockButton
                  block={block}
                  selected={selected}
                  onClick={() => onSelect(block.id)}
                />
                {selected && popupOpen && (
                  <QuickAction
                    activeTab={activeTab}
                    onAction={onAction}
                    onClose={onClosePopup}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function BlockButton({
  block,
  selected,
  onClick,
}: {
  block: DemoBlock
  selected: boolean
  onClick: () => void
}) {
  return (
    block.kind === 'text' ? (
      <button
        type="button"
        id={`demo-select-${block.id}`}
        onClick={onClick}
        aria-pressed={selected}
        className={cn(
          'block w-full rounded-xl border p-3.5 text-left transition-colors md:p-4',
          selected
            ? 'border-ink bg-signal/45'
            : 'border-transparent hover:border-line hover:bg-paper-2/50',
        )}
      >
        <span className="block text-[0.98rem] leading-snug">
          <span className="font-semibold">{block.label}:</span> {block.value}
        </span>
      </button>
    ) : (
      <div
        onClick={onClick}
        className={cn(
          'w-full cursor-pointer rounded-xl border p-3.5 text-left transition-colors md:p-4',
          selected
            ? 'border-ink bg-signal/45'
            : 'border-transparent hover:border-line hover:bg-paper-2/50',
        )}
      >
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-sm font-semibold">{block.label}</span>
          <button
            type="button"
            id={`demo-select-${block.id}`}
            aria-pressed={selected}
            aria-label={`${selected ? 'Deselect' : 'Select'} ${block.label}`}
            className={cn(
              'min-h-9 shrink-0 rounded-full border px-3 text-xs font-medium transition-colors',
              selected
                ? 'border-ink bg-ink text-paper'
                : 'border-line bg-white text-ink hover:border-ink',
            )}
          >
            {selected ? 'Selected' : 'Select'}
          </button>
        </div>
        <div className="overflow-x-auto">
          <table
            aria-label={block.label}
            className="w-full min-w-[25rem] table-fixed border-collapse text-left text-[0.8rem] leading-snug sm:text-sm"
          >
            <thead>
              <tr>
                {block.headers.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="border-b border-ink/30 pb-1.5 pr-3 font-mono text-[0.68rem] font-medium uppercase tracking-wider text-mute"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className="border-b border-line py-1.5 pr-3 align-top"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  )
}
