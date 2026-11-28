'use client'

import { useId, useState } from 'react'
import { cn } from '@/lib/utils'
import { PACKAGE_SECTIONS } from '@/lib/content'
import {
  COPY_DESTINATIONS,
  TEMPLATES,
  blockToPlainText,
  getCopyResult,
  getDraft,
  type CopyDestination,
  type DemoBlock,
  type DemoTab,
  type TemplateId,
} from '@/lib/demo-data'

const TABS: { id: DemoTab; label: string }[] = [
  { id: 'copy', label: 'Copy' },
  { id: 'create', label: 'Create' },
  { id: 'package', label: 'Package' },
]

type Props = {
  block: DemoBlock | null
  tab: DemoTab
  onTabChange: (tab: DemoTab) => void
  onPickSample: () => void
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { id: T; label: string }[]
  onChange: (id: T) => void
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            'min-h-11 rounded-full border px-4 text-sm font-medium transition-colors',
            value === o.id
              ? 'border-ink bg-ink text-paper'
              : 'border-line bg-white hover:border-ink/50',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function CopyPanel({ block }: { block: DemoBlock }) {
  const [destination, setDestination] = useState<CopyDestination>('sheet')
  const result = getCopyResult(block, destination)

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="eyebrow mb-3 text-mute">Destination</p>
        <Segmented
          label="Copy destination"
          value={destination}
          options={COPY_DESTINATIONS}
          onChange={setDestination}
        />
      </div>
      <div
        className="rounded-xl border border-line bg-paper p-4"
        aria-live="polite"
      >
        {result.kind === 'grid' ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-mono text-xs">
              <thead>
                <tr>
                  {result.headers.map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="border border-ink/25 bg-ink px-2.5 py-1.5 text-left font-medium text-paper"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td
                        key={ci}
                        className="border border-ink/25 bg-white px-2.5 py-1.5 align-top"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed">
            {result.text}
          </pre>
        )}
      </div>
    </div>
  )
}

function CreatePanel({ block }: { block: DemoBlock }) {
  const [template, setTemplate] = useState<TemplateId>('brief')
  const [edit, setEdit] = useState<{
    key: string
    title: string
    body: string
  } | null>(null)
  const titleId = useId()
  const bodyId = useId()

  const key = `${template}:${block.id}`
  const generated = getDraft(template, block)
  const current = edit?.key === key ? edit : { key, ...generated }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="eyebrow mb-3 text-mute">Template</p>
        <Segmented
          label="Template"
          value={template}
          options={TEMPLATES}
          onChange={setTemplate}
        />
      </div>
      <div className="flex flex-col gap-3">
        <div>
          <label htmlFor={titleId} className="eyebrow mb-1.5 block text-mute">
            Title
          </label>
          <input
            id={titleId}
            value={current.title}
            onChange={(e) => setEdit({ ...current, title: e.target.value })}
            className="min-h-12 w-full rounded-xl border border-line bg-white px-3.5 text-base"
          />
        </div>
        <div>
          <label htmlFor={bodyId} className="eyebrow mb-1.5 block text-mute">
            Editable draft
          </label>
          <textarea
            id={bodyId}
            value={current.body}
            onChange={(e) => setEdit({ ...current, body: e.target.value })}
            rows={9}
            className="w-full resize-y rounded-xl border border-line bg-white p-3.5 font-mono text-xs leading-relaxed"
          />
        </div>
      </div>
    </div>
  )
}

function PackagePanel({ block }: { block: DemoBlock }) {
  const [included, setIncluded] = useState<Set<string>>(
    () => new Set(PACKAGE_SECTIONS.map((s) => s.id)),
  )

  const toggle = (id: string) =>
    setIncluded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const sections = PACKAGE_SECTIONS.filter((s) => included.has(s.id))

  return (
    <div className="flex flex-col gap-5">
      <fieldset>
        <legend className="eyebrow mb-3 text-mute">Include in package</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {PACKAGE_SECTIONS.map((s) => (
            <label
              key={s.id}
              className={cn(
                'flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-3.5 text-sm transition-colors',
                included.has(s.id)
                  ? 'border-ink bg-white'
                  : 'border-line bg-transparent text-mute',
              )}
            >
              <input
                type="checkbox"
                checked={included.has(s.id)}
                onChange={() => toggle(s.id)}
                className="size-4 accent-ink"
              />
              {s.title}
            </label>
          ))}
        </div>
      </fieldset>

      <div
        className="rounded-xl border border-ink bg-white p-4"
        aria-live="polite"
      >
        <p className="eyebrow text-mute">Package preview</p>
        <div className="mt-3 rounded-lg bg-signal/45 p-3 text-sm">
          <p className="font-mono text-[0.66rem] uppercase tracking-wider text-ink/70">
            Pinned from your selection
          </p>
          <p className="mt-1 whitespace-pre-line leading-snug">
            {blockToPlainText(block)}
          </p>
        </div>
        {sections.length === 0 ? (
          <p className="mt-4 text-sm text-mute">
            No sections included. Tick a section to add it.
          </p>
        ) : (
          <dl className="mt-3 divide-y divide-line">
            {sections.map((s) => (
              <div key={s.id} className="py-2.5">
                <dt className="font-mono text-[0.66rem] uppercase tracking-wider text-mute">
                  {s.title}
                </dt>
                <dd className="mt-0.5 text-sm leading-snug">{s.text}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  )
}

export function DemoOutput({ block, tab, onTabChange, onPickSample }: Props) {
  const baseId = useId()

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next = index
    if (e.key === 'ArrowRight') next = (index + 1) % TABS.length
    else if (e.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = TABS.length - 1
    else return
    e.preventDefault()
    onTabChange(TABS[next].id)
    document.getElementById(`${baseId}-tab-${TABS[next].id}`)?.focus()
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white">
      <div
        role="tablist"
        aria-label="SELCT actions"
        className="flex gap-1 border-b border-line bg-paper-2/60 p-2"
      >
        {TABS.map((t, i) => (
          <button
            key={t.id}
            id={`${baseId}-tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            aria-controls={`${baseId}-panel`}
            tabIndex={tab === t.id ? 0 : -1}
            onClick={() => onTabChange(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              'min-h-11 flex-1 rounded-xl text-sm font-medium transition-colors',
              tab === t.id
                ? 'bg-ink text-paper'
                : 'text-mute hover:bg-ink/5 hover:text-ink',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${tab}`}
        tabIndex={0}
        className="min-h-[22rem] p-4 md:p-6"
      >
        {!block ? (
          <div className="flex h-full min-h-[18rem] flex-col items-center justify-center gap-4 text-center">
            <p className="max-w-xs text-pretty text-mute">
              Nothing selected yet. Select something in the sample document to
              see what SELCT could do with it.
            </p>
            <button
              type="button"
              onClick={onPickSample}
              className="min-h-11 rounded-full border border-ink px-5 text-sm font-medium hover:bg-ink hover:text-paper"
            >
              Select the key decision for me
            </button>
          </div>
        ) : tab === 'copy' ? (
          <CopyPanel block={block} />
        ) : tab === 'create' ? (
          <CreatePanel block={block} />
        ) : (
          <PackagePanel block={block} />
        )}
      </div>

      <p className="border-t border-line bg-paper-2/40 px-4 py-3 text-xs text-mute md:px-6">
        Simulation with sample content. Nothing is copied to your clipboard or
        sent anywhere.
      </p>
    </div>
  )
}
