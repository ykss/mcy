import { ChevronRight } from "lucide-react"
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
  리더: "border-[#d6e3ff] bg-[#e6eeff] text-[#16438d]",
  셀원: "border-[#c7eed6] bg-[#dff9e8] text-[#12643d]",
  임원: "border-[#ebdfff] bg-[#f4efff] text-[#603397]",
  사역자: "border-[#ffe0bf] bg-[#ffefdf] text-[#8a400a]",
  군인: "border-[#cfeff8] bg-[#def6fc] text-[#155b70]",
}

const chip = "min-w-0 break-all rounded-lg border border-solid px-2 py-1 text-[13px] font-medium leading-4"

const MemberRow = ({ member, label, checked = false, onCheck, onEditClick }: Props) => (
  <div className={`relative flex border-0 border-b border-solid border-[#ededf0] ${checked ? "bg-[#edf4ff]" : "bg-white"}`}>
    <label className="absolute inset-y-0 left-0 z-10 flex w-11 cursor-pointer items-center justify-center">
      <Checkbox
        aria-label={`${label} 선택`}
        checked={checked}
        onCheckedChange={onCheck}
        className="size-[18px] rounded-[5px] border border-solid border-[#c5c7cb] bg-white focus-visible:ring-2 focus-visible:ring-[#296cf4] data-[state=checked]:border-[#296cf4] data-[state=checked]:bg-[#296cf4]"
      />
    </label>
    <button
      aria-label={`${label} 수정`}
      onClick={onEditClick}
      className="grid min-h-[52px] min-w-0 flex-1 grid-cols-[46%_54%] border-0 bg-transparent p-0 text-left text-[#242629] hover:bg-[#f5f8ff] focus-visible:outline-offset-[-3px]"
    >
      <span className="flex min-w-0 items-center break-all py-2 pl-11 pr-2 text-[15px] font-medium">{label}</span>
      <span className={`flex min-w-0 items-center gap-1 border-0 border-l border-solid border-[#ededf0] py-2 pl-2.5 pr-2 ${checked ? "bg-[#e6efff]" : "bg-[#fafafc]"}`}>
        <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
          {member.position && <span className={`${chip} border-[#f9d6db] bg-[#ffe9eb] text-[#963542]`}>{member.position}</span>}
          {member.roles.map(role => (
            <span key={role} className={`${chip} ${roleStyles[role]}`}>{role}</span>
          ))}
        </span>
        <ChevronRight size={15} aria-hidden className="shrink-0 text-[#94969a]" />
      </span>
    </button>
  </div>
)

export default MemberRow
