import { Pencil } from "lucide-react"
import { Checkbox } from "../ui/checkbox"
import type { CellMember, MemberRole } from "../../types/CellMember"

interface Props {
  label: string
  member: CellMember
  checked?: boolean
  onCheck: () => void
  onEditClick: () => void
}

const roleStyles: Record<MemberRole, string> = {
  리더: "bg-[#f1ecfb] text-[#694891]",
  셀원: "bg-[#edf3ee] text-[#465e50]",
  임원: "bg-[#e6f3e2] text-[#24563a]",
  사역자: "bg-[#fff0df] text-[#935520]",
  군인: "bg-[#e7f4f7] text-[#176875]",
}

const MemberRow = ({ member, label, checked = false, onCheck, onEditClick }: Props) => (
  <div className={`flex items-center gap-1 px-2 py-1.5 [&+div]:border-0 [&+div]:border-t [&+div]:border-solid [&+div]:border-[#edf1ed] ${checked ? "bg-[#edf7eb]" : ""}`}>
    <label className="flex size-11 shrink-0 cursor-pointer items-center justify-center">
      <Checkbox
        aria-label={`${label} 선택`}
        checked={checked}
        onCheckedChange={onCheck}
        className="size-[22px] rounded-lg border-solid border-[#bdcebf] bg-white focus-visible:ring-2 focus-visible:ring-[#70967a] data-[state=checked]:border-[#194833] data-[state=checked]:bg-[#194833]"
      />
    </label>
    <button
      aria-label={`${label} 수정`}
      onClick={onEditClick}
      className="flex min-h-12 min-w-0 flex-1 items-center gap-2 border-0 bg-transparent py-2 pl-0 pr-3 text-left text-[#21392c]"
    >
      <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
        <span className="mr-1 break-all text-base font-semibold">{label}</span>
        {member.position && <span className="break-all rounded-lg bg-[#fbe8e9] px-2 py-1 text-xs font-semibold text-[#93464c]">{member.position}</span>}
        {member.roles.map(role => (
          <span key={role} className={`rounded-lg px-2 py-1 text-xs font-medium ${roleStyles[role]}`}>{role}</span>
        ))}
      </span>
      <Pencil size={16} className="shrink-0 text-[#627469]" />
    </button>
  </div>
)

export default MemberRow
