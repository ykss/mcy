import { ContactRound, Crown, Flag, Users } from "lucide-react"
import type { McyMember } from "../../types/McyMember"

const CellManagementStats = ({ cells }: { cells: McyMember[] }) => {
  const members = cells.flatMap(cell => cell.members)
  const stats = [
    { label: "전체 인원", value: members.length, icon: ContactRound, color: "bg-[#2b6bf2]" },
    { label: "셀", value: cells.length, icon: Users, color: "bg-[#08ae7c]" },
    { label: "리더", value: members.filter(m => m.roles.includes("리더")).length, icon: Flag, color: "bg-[#9270ec]" },
    { label: "임원", value: members.filter(m => m.roles.includes("임원")).length, icon: Crown, color: "bg-[#ec8539]" },
  ]

  return (
    <dl className="m-0 grid grid-cols-4 gap-2 bg-mcy-paper px-5 pb-4 pt-1 tabular-nums min-[768px]:px-0">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="flex flex-col items-start gap-1.5 rounded-[14px] border border-solid border-[#ecedef] bg-white px-2.5 py-2.5 min-[400px]:px-3.5 min-[600px]:flex-row min-[600px]:items-center min-[600px]:gap-1.5">
          <dt className="flex flex-col items-start gap-1.5 whitespace-nowrap text-xs font-medium text-[#65676c] min-[600px]:flex-row min-[600px]:items-center">
            <span aria-hidden className={`flex size-6 shrink-0 items-center justify-center rounded-[7px] text-white ${color}`}><Icon size={16} /></span>
            {label}
          </dt>
          <dd className="m-0 break-all text-xl font-semibold leading-6 min-[600px]:ml-auto">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default CellManagementStats
