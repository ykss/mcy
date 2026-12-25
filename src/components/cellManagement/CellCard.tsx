import { Settings, ChevronRight, ChevronDown } from "lucide-react"
import { Button } from "../ui/button"
import { CELL_COLORS } from "../../constants/cellColors"
import { McyMember } from "../../types/McyMember"

interface Props {
  cell: McyMember
  index: number
  isExpanded: boolean
  onToggle: () => void
  onSettingsClick?: () => void
  children?: React.ReactNode
}

const CellCard = ({ cell, index, isExpanded, onToggle, onSettingsClick, children }: Props) => {
  const color = cell.color || CELL_COLORS[index % CELL_COLORS.length]
  const memberCount = cell.members?.length ?? 0

  return (
    <div className="w-full rounded-2xl overflow-hidden">
      <div
        className="flex items-center gap-3 px-4 py-4 cursor-pointer select-none"
        style={{ backgroundColor: color }}
      >
        <button
          className="flex-1 break-all text-left font-bold text-[17px] text-gray-800"
          aria-expanded={isExpanded}
          onClick={onToggle}
        >
          {cell.cell}
          <span className="ml-2 text-sm font-semibold text-[#5B4FCF]">{memberCount}명</span>
        </button>
        <Button
          aria-label={`${cell.cell} 설정`}
          variant="ghost"
          size="icon"
          className="rounded-xl bg-white/50 text-gray-600 shrink-0 hover:bg-white/70"
          onClick={onSettingsClick}
        >
          <Settings strokeWidth={1.5} />
        </Button>
        <button
          aria-label={`${cell.cell} ${isExpanded ? "접기" : "펼치기"}`}
          aria-expanded={isExpanded}
          onClick={onToggle}
          className="p-2"
        >
          {isExpanded ? (
            <ChevronDown className="size-5 text-gray-600 shrink-0" />
          ) : (
            <ChevronRight className="size-5 text-gray-600 shrink-0" />
          )}
        </button>
      </div>

      {isExpanded && (
        <div className="bg-white rounded-b-2xl border-x border-b border-black/5">
          {memberCount ? children : <p className="p-4 text-sm text-gray-500">등록된 셀원이 없어요.</p>}
        </div>
      )}
    </div>
  )
}

export default CellCard
