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
      {!filtering && <ChevronDown size={16} className={`shrink-0 text-[#62646b] transition-transform ${expanded ? "" : "-rotate-90"}`} />}
      <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-[7px] text-xs font-bold" style={{ backgroundColor: color }}>
        {Array.from(cell.cell)[0]}
      </span>
      <span className="min-w-0 break-all font-semibold">{cell.cell}</span>
      <span className="shrink-0 text-sm text-[#62646b]">
        {filtering && visibleCount < cell.members.length ? `${visibleCount}/${cell.members.length}명` : `${visibleCount}명`}
      </span>
      {!filtering && leaders.length > 0 && <span className="min-w-0 truncate text-xs text-[#62646b]">리더 {leaders.join(", ")}</span>}
      {selectedCount > 0 && <span className="ml-auto shrink-0 rounded-lg bg-[#e1ebff] px-2 py-1 text-xs font-semibold text-[#1954a9]">{selectedCount}명 선택</span>}
    </>
  )
  const row = "flex min-h-12 min-w-0 flex-1 items-center gap-2 border-0 bg-transparent py-2 pl-4 pr-1 text-left text-[15px] text-[#27282c]"

  return (
    <article aria-label={cell.cell}>
      <div className="flex items-center border-0 border-b border-solid border-[#e6e7ea] bg-mcy-canvas pr-1">
        {filtering ? (
          <div className={row}>{summary}</div>
        ) : (
          <button aria-label={`${cell.cell} ${expanded ? "접기" : "펼치기"}`} aria-expanded={expanded} onClick={onToggle} className={row}>
            {summary}
          </button>
        )}
        <button aria-label={`${cell.cell} 설정`} onClick={onSettingsClick} className="flex size-11 shrink-0 items-center justify-center rounded-full border-0 bg-transparent p-0 text-[#63666b] hover:bg-[#e9ebee]">
          <Settings size={17} />
        </button>
      </div>
      {expanded && (visibleCount ? children : <p className="border-0 border-b border-solid border-[#ededf0] px-5 py-4 text-sm text-[#686a70]">등록된 셀원이 없어요.</p>)}
    </article>
  )
}

export default CellCard
