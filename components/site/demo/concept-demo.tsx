'use client'

import { useCallback, useRef, useState } from 'react'
import { DEMO_BLOCKS, type DemoTab } from '@/lib/demo-data'
import { DemoDocument } from './demo-document'
import { DemoOutput } from './demo-output'

export function ConceptDemo() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [popupOpen, setPopupOpen] = useState(false)
  const [tab, setTab] = useState<DemoTab>('copy')
  const outputRef = useRef<HTMLDivElement>(null)

  const block = DEMO_BLOCKS.find((b) => b.id === selectedId) ?? null

  const select = useCallback((id: string) => {
    if (selectedId === id) {
      setSelectedId(null)
      setPopupOpen(false)
      return
    }
    setSelectedId(id)
    setPopupOpen(true)
  }, [selectedId])

  const handleAction = (next: DemoTab) => {
    setTab(next)
    const mobile = window.matchMedia('(max-width: 1023px)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() => {
      const output = outputRef.current
      if (!output) return
      if (mobile) {
        output.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      }
      output
        .querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
        ?.focus({ preventScroll: true })
    })
  }

  const closePopup = useCallback(() => {
    setPopupOpen(false)
    if (selectedId) {
      requestAnimationFrame(() =>
        document.getElementById(`demo-select-${selectedId}`)?.focus(),
      )
    }
  }, [selectedId])

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2 lg:gap-6">
      <DemoDocument
        selectedId={selectedId}
        popupOpen={popupOpen}
        activeTab={tab}
        onSelect={select}
        onAction={handleAction}
        onClosePopup={closePopup}
      />
      <div ref={outputRef} className="scroll-mt-24 lg:sticky lg:top-24">
        <DemoOutput
          block={block}
          tab={tab}
          onTabChange={setTab}
          onPickSample={() => {
            setSelectedId('decision')
            setPopupOpen(true)
          }}
        />
      </div>
    </div>
  )
}
