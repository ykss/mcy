import { ChevronDown, Settings } from "lucide-react"
import { CELL_COLORS } from "../../constants/cellColors"
import type { McyMember } from "../../types/McyMember"

interface Props {
  cell: McyMember
  index: number
  isExpanded: boolean
  filtering: boolean
  visibleCount: number
  selectedCount: number
  onToggle: () => void
  onSettingsClick: () => void
  children: React.ReactNode
}

const CellCard = ({ cell, index, isExpanded, filtering, visibleCount, selectedCount, onToggle, onSettingsClick, children }: Props) => {
  const color = cell.color || CELL_COLORS[index % CELL_COLORS.length]
  const leaders = cell.members.filter(member => member.roles.includes("리더")).map(member => member.name)
  const expanded = filtering || isExpanded
  const summary = (
    <>
      <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-2xl text-lg font-bold" style={{ backgroundColor: color }}>
        {Array.from(cell.cell)[0]}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-2">
          <span className="break-all text-lg font-bold">{cell.cell}</span>
          <span className="text-sm font-medium text-[#51695b]">
            {filtering && visibleCount < cell.members.length ? `${visibleCount}/${cell.members.length}명` : `${visibleCount}명`}
          </span>
        </span>
        {!filtering && leaders.length > 0 && <span className="block truncate text-sm text-[#56685e]">리더 {leaders.join(", ")}</span>}
      </span>
      {selectedCount > 0 && <span className="shrink-0 rounded-full bg-[#e6f3e2] px-2 py-1 text-xs font-semibold text-[#194833]">{selectedCount}명 선택</span>}
    </>
  )
  const row = "flex min-h-18 min-w-0 flex-1 items-center gap-3 border-0 bg-transparent py-3 pl-3 pr-1 text-left text-[#15261e]"

  return (
    <article className="overflow-hidden rounded-[20px] border border-solid border-[#e1e9e1] bg-white shadow-[0_3px_10px_#24433109]">
      <div className="flex items-center pr-2">
        {filtering ? (
          <div className={row}>{summary}</div>
        ) : (
          <button aria-label={`${cell.cell} ${expanded ? "접기" : "펼치기"}`} aria-expanded={expanded} onClick={onToggle} className={row}>
            {summary}
            <ChevronDown size={18} className={`shrink-0 text-[#52695a] transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
        )}
        <button aria-label={`${cell.cell} 설정`} onClick={onSettingsClick} className="flex size-11 shrink-0 items-center justify-center rounded-full border-0 bg-transparent p-0 text-[#52695a] hover:bg-[#edf3ee]">
          <Settings size={18} />
        </button>
      </div>
      {expanded && (
        <div className="border-0 border-t border-solid border-[#e8eee8]">
          {visibleCount ? children : <p className="p-5 text-center text-sm text-[#52695a]">등록된 셀원이 없어요.</p>}
        </div>
      )}
    </article>
  )
}

export default CellCard
