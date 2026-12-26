import toast from "react-hot-toast"
import * as Dialog from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import type { ReactNode } from "react"

interface Props {
  title: string
  description: string
  loading: boolean
  onClose: () => void
  children: ReactNode
}

const RosterDialog = ({ title, description, loading, onClose, children }: Props) => (
  <Dialog.Root open onOpenChange={open => { if (!open && !loading) onClose() }}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-[#11291f]/45" />
      <Dialog.Content
        onOpenAutoFocus={() => toast.remove("roster-saved")}
        className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[92dvh] max-w-lg overflow-y-auto overscroll-contain rounded-t-[28px] bg-[#fafbf8] px-5 pt-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-[#15261e] tracking-tight min-[640px]:bottom-1/2 min-[640px]:translate-y-1/2 min-[640px]:rounded-[28px]"
      >
        <div className="mb-5 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Dialog.Title className="text-2xl font-bold">{title}</Dialog.Title>
            <Dialog.Description className="mt-1 break-all text-sm text-[#53665b]">{description}</Dialog.Description>
          </div>
          <Dialog.Close disabled={loading} aria-label="닫기" className="flex size-11 shrink-0 items-center justify-center rounded-full border-0 bg-[#eaf3e8] p-0 text-[#194833]">
            <X size={20} />
          </Dialog.Close>
        </div>
        <fieldset disabled={loading} className="m-0 flex min-w-0 flex-col gap-5 border-0 p-0">
          {children}
        </fieldset>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
)

export default RosterDialog
