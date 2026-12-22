import { useEffect, useId, useRef } from 'react'
import { INFO_DIALOGS } from '../data/portalData'
import type { InfoDialogId } from '../types'

interface InfoDialogProps {
  activeDialog: InfoDialogId | null
  onClose: () => void
}

export function InfoDialog({ activeDialog, onClose }: InfoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const content = activeDialog ? INFO_DIALOGS[activeDialog] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (activeDialog && !dialog.open) {
      dialog.showModal()
    } else if (!activeDialog && dialog.open) {
      dialog.close()
    }
  }, [activeDialog])

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
    }

    let pressedOutside = false
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close()
      }
    }

    dialog.addEventListener('pointerdown', onDown)
    dialog.addEventListener('pointerup', onUp)
    return () => {
      dialog.removeEventListener('pointerdown', onDown)
      dialog.removeEventListener('pointerup', onUp)
    }
  }, [])

  function handleClose() {
    if (dialogRef.current) {
      dialogRef.current.returnValue = ''
    }
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleClose}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[min(92vw,520px)] rounded-lg border border-border-subtle border-t-4 border-t-brand-magenta bg-surface-white p-0 text-ink-primary shadow-2xl"
    >
      {content && (
        <div className="p-6">
          <span className="mb-1.5 block font-mono text-[0.76rem] font-medium text-brand-magenta">
            {content.kicker}
          </span>
          <h1
            id={titleId}
            className="mb-3 font-heading text-2xl font-bold leading-snug text-ink-primary"
          >
            {content.title}
          </h1>
          <div className="space-y-3 text-[0.98rem] text-ink-secondary">
            {content.paragraphs.map((text) => (
              <p key={text} className="m-0">
                {text}
              </p>
            ))}
          </div>
          {content.highlight && (
            <div className="mt-4 rounded-md border-l-4 border-l-water-blue bg-water-blue-tint px-4 py-3 text-[0.92rem] font-medium text-ink-primary">
              {content.highlight}
            </div>
          )}
          <form method="dialog" className="mt-6 flex justify-end">
            <button
              type="submit"
              autoFocus
              className="min-h-[44px] cursor-pointer rounded-md bg-brand-magenta px-5 py-2.5 font-heading text-[0.94rem] font-semibold text-white transition-colors hover:bg-brand-magenta-dark"
            >
              Sluiten
            </button>
          </form>
        </div>
      )}
    </dialog>
  )
}
