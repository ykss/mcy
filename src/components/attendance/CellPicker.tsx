import { useRef } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { Check, ChevronDown, X } from "lucide-react"

interface CellPickerProps {
  options: { cell: string; checked: number; size: number }[]
  value: string
  disabled: boolean
  onChange: (cell: string) => void
}

function CellPicker({ options, value, disabled, onChange }: CellPickerProps) {
  const selected = options.find(option => option.cell === value)
  const selectedButton = useRef<HTMLButtonElement>(null)
  if (!selected) return null

  return (
    <Dialog.Root>
      <Dialog.Trigger
        disabled={disabled}
        className="group mb-4 flex min-h-14 w-full items-center gap-2 rounded-2xl border border-solid border-mcy-line bg-white px-4 py-2 text-left disabled:opacity-60"
      >
        <span className="sr-only">셀 선택</span>
        <span className="min-w-0 flex-1 break-all font-bold">{value}</span>
        <span className="shrink-0 rounded-full bg-mcy-selected px-3 py-1 text-sm font-semibold tabular-nums text-mcy-link">
          출석 {selected.checked}/{selected.size}명
        </span>
        <ChevronDown aria-hidden size={18} className="shrink-0 text-mcy-muted motion-safe:transition-transform motion-safe:group-aria-expanded:rotate-180" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-mcy-ink/40 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0 motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out-0 motion-safe:duration-150" />
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={event => {
            event.preventDefault()
            selectedButton.current?.focus()
          }}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[85dvh] max-w-md flex-col rounded-t-3xl bg-white pb-[max(0.75rem,env(safe-area-inset-bottom))] text-mcy-ink shadow-xl min-[640px]:bottom-auto min-[640px]:top-1/2 min-[640px]:-translate-y-1/2 min-[640px]:rounded-3xl motion-safe:data-[state=open]:animate-cell-picker-in motion-safe:data-[state=closed]:animate-cell-picker-out"
        >
          <div className="flex shrink-0 items-center justify-between px-5 py-3">
            <Dialog.Title className="text-xl font-bold">셀 선택</Dialog.Title>
            <Dialog.Close aria-label="닫기" className="flex size-11 items-center justify-center rounded-full border-0 bg-mcy-soft p-0 text-mcy-muted">
              <X size={20} />
            </Dialog.Close>
          </div>
          <div className="overflow-y-auto overscroll-contain px-3">
            {options.map(({ cell, checked, size }) => {
              const active = cell === value
              return (
                <Dialog.Close
                  key={cell}
                  ref={active ? selectedButton : undefined}
                  disabled={disabled}
                  aria-pressed={active}
                  onClick={() => onChange(cell)}
                  className="flex min-h-14 w-full items-center gap-3 rounded-xl border-0 bg-white px-3 py-3 text-left hover:bg-mcy-canvas focus-visible:outline-offset-[-2px] focus-visible:outline-mcy-blue aria-pressed:bg-mcy-selected aria-pressed:text-mcy-link"
                >
                  <span className="min-w-0 flex-1 break-all font-semibold">{cell}</span>
                  <span className="shrink-0 text-sm tabular-nums">
                    <span className="sr-only">출석 </span>
                    <strong>{checked}</strong>
                    <span className={active ? "text-mcy-link" : "text-mcy-muted"}> / {size}명</span>
                  </span>
                  <span className="flex size-5 shrink-0 items-center justify-center">
                    {active && <Check aria-hidden size={18} strokeWidth={3} />}
                  </span>
                </Dialog.Close>
              )
            })}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default CellPicker
