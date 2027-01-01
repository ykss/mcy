import * as Dialog from "@radix-ui/react-dialog"
import { ChevronLeft, X } from "lucide-react"
import type { ReactNode } from "react"
import toast from "react-hot-toast"

interface Props {
  title: string
  description: string
  loading?: boolean
  onClose: () => void
  onApply?: () => void
  children: ReactNode
}

const RosterDialog = ({ title, description, loading = false, onClose, onApply, children }: Props) => (
  <Dialog.Root open onOpenChange={open => { if (!open && !loading) onClose() }}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
      <Dialog.Content
        onOpenAutoFocus={() => toast.remove("roster-saved")}
        className="roster-sheet fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[92dvh] max-w-lg overflow-y-auto overscroll-contain rounded-t-[20px] bg-white pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-mcy-ink tracking-tight min-[640px]:bottom-1/2 min-[640px]:translate-y-1/2 min-[640px]:rounded-[20px]"
      >
        <div className="sticky top-0 z-10 bg-white px-3 pt-2">
          <span aria-hidden className="mx-auto block h-1 w-10 rounded-full bg-[#e6e7e9]" />
          <div className="grid grid-cols-[3.25rem_1fr_3.25rem] items-center py-1">
            <Dialog.Close disabled={loading} aria-label="닫기" className="flex size-11 items-center justify-center rounded-xl border-0 bg-transparent p-0 text-[#525458] hover:bg-[#f5f5f6]">
              {onApply ? <ChevronLeft size={23} /> : <X size={21} />}
            </Dialog.Close>
            <Dialog.Title className="text-center text-lg font-semibold">{title}</Dialog.Title>
            {onApply && <button onClick={onApply} className="min-h-11 border-0 bg-transparent p-0 text-base font-semibold text-[#2368e5]">적용</button>}
          </div>
        </div>
        <Dialog.Description className={onApply ? "sr-only" : "mb-4 break-all px-5 text-sm text-[#60636a]"}>{description}</Dialog.Description>
        <fieldset disabled={loading} className="m-0 flex min-w-0 flex-col gap-5 border-0 px-5 py-0">
          {children}
        </fieldset>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
)

export default RosterDialog
