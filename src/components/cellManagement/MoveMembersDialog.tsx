import { Check } from "lucide-react"
import { displayName } from "../../utils/cellRoster"
import RosterDialog from "./RosterDialog"
import toast from "react-hot-toast"
import { useState } from "react"
import type { McyMember, SaveRoster } from "../../types/McyMember"
import { CELL_COLORS } from "../../constants/cellColors"

interface Props {
  onAddCell: () => void
  onClose: () => void
  checkedMembers: Map<string, Set<string>>
  cells: McyMember[]
  onSave: SaveRoster
}

const MoveMembersDialog = ({ onClose, checkedMembers, cells, onSave, onAddCell }: Props) => {
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const ids = Array.from(checkedMembers.values()).flatMap(group => Array.from(group))
  const totalCount = ids.length
  const destinations = cells.flatMap((cell, index) =>
    checkedMembers.has(cell.cell) ? [] : [{ cell, color: cell.color || CELL_COLORS[index % CELL_COLORS.length] }]
  )

  const handleMove = async () => {
    if (!selectedTarget) {
      toast.error("이동할 셀을 선택해주세요.")
      return
    }
    setLoading(true)
    try {
      if (!await onSave({ type: "move", target: selectedTarget, ids })) return
      toast.success(`${totalCount}명을 이동했습니다.`, { id: "roster-saved" })
      onClose()
    } catch {
      toast.error("이동에 실패했습니다.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <RosterDialog title="셀 이동" description={`${totalCount}명을 이동할 셀을 선택해주세요.`} loading={loading} onClose={onClose}>
      <ul className="m-0 grid list-none gap-2 rounded-xl bg-mcy-canvas p-4 text-sm text-[#1954a9]">
        {cells.filter(({ cell }) => checkedMembers.has(cell)).map(({ cell, members }) => (
          <li key={cell} className="break-all">
            <strong>{cell} · </strong>
            {members.filter(member => checkedMembers.get(cell)?.has(member.id)).map(member => displayName(members, member)).join(", ")}
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2">
        {!destinations.length && (
          <div className="text-center">
            <p className="text-sm text-[#62656b]">이동할 셀이 없어요. 선택을 줄이거나 셀을 추가해주세요.</p>
            <button onClick={onAddCell} className="mt-2 min-h-11 rounded-xl border-0 bg-[#ebf2ff] text-[#1656b9]">셀 추가</button>
          </div>
        )}
        {destinations.map(({ cell, color }) => (
          <button
            key={cell.cell}
            aria-pressed={selectedTarget === cell.cell}
            className="flex min-h-14 items-center gap-3 rounded-xl border border-solid border-mcy-line bg-white px-4 text-left text-[#27282c] aria-pressed:border-[#286df0] aria-pressed:bg-[#e8efff]"
            onClick={() => setSelectedTarget(cell.cell)}
          >
            <span className="size-5 shrink-0 rounded-md" style={{ backgroundColor: color }} />
            <span className="break-all font-semibold">{cell.cell}</span>
            <span className="ml-auto shrink-0 text-sm">{cell.members.length}명</span>
            {selectedTarget === cell.cell && <Check size={18} className="shrink-0" />}
          </button>
        ))}
      </div>
      <button
        className="min-h-12 rounded-xl border-0 bg-mcy-blue font-semibold text-white disabled:opacity-50"
        onClick={handleMove}
        disabled={loading || !selectedTarget}
      >
        {loading ? "이동 중…" : "이동하기"}
      </button>
    </RosterDialog>
  )
}

export default MoveMembersDialog
