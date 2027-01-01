import CellFields from "./CellFields"
import RosterDialog from "./RosterDialog"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import type { McyMember, SaveRoster } from "../../types/McyMember"
import { CELL_COLORS } from "../../constants/cellColors"

interface Props {
  open: boolean
  onClose: () => void
  cell: McyMember | null
  cells: McyMember[]
  onSave: SaveRoster
}

const EditCellDialog = ({ open, onClose, cell, cells, onSave }: Props) => {
  const [cellName, setCellName] = useState("")
  const [selectedColor, setSelectedColor] = useState(CELL_COLORS[0])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (cell) {
      setCellName(cell.cell)
      setSelectedColor(cell.color || CELL_COLORS[0])
    }
  }, [cell])

  const handleSave = async () => {
    if (!cell) return
    if (!cellName.trim()) {
      toast.error("셀 이름을 입력해주세요.")
      return
    }
    setLoading(true)
    const trimmedName = cellName.trim()
    if (trimmedName !== cell.cell && cells.some(c => c.cell === trimmedName)) {
      toast.error("이미 존재하는 셀 이름입니다.")
      setLoading(false)
      return
    }
    try {
      if (!await onSave({ type: "editCell", source: cell.cell, name: trimmedName, color: selectedColor })) return
      toast.success("셀이 수정됐습니다.", { id: "roster-saved" })
      onClose()
    } catch {
      toast.error("수정에 실패했습니다.")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!cell || cell.members.length) return
    if (!window.confirm(`‘${cell.cell}’ 셀을 삭제할까요?`)) return
    setLoading(true)
    try {
      if (!await onSave({ type: "deleteCell", source: cell.cell })) return
      toast.success("셀이 삭제됐습니다.", { id: "roster-saved" })
      onClose()
    } catch {
      toast.error("삭제에 실패했습니다.")
    } finally {
      setLoading(false)
    }
  }

  if (!open || !cell) return null

  return (
    <RosterDialog title="셀 수정" description="셀 이름과 색상을 정해주세요." loading={loading} onClose={onClose}>
      <CellFields name={cellName} color={selectedColor} onNameChange={setCellName} onColorChange={setSelectedColor} />
      {cell.members.length > 0 && (
        <p className="text-sm text-[#62656b]">셀원 {cell.members.length}명을 모두 이동한 후 셀을 삭제할 수 있어요.</p>
      )}
      <div className="flex items-center gap-3 mt-2">
        <button
          className="border-0 bg-[#fbe8e9] text-[#903939] font-semibold text-[15px] px-4 py-4 disabled:opacity-50"
          onClick={handleDelete}
          disabled={loading || cell.members.length > 0}
        >
          삭제
        </button>
        <button
          className="flex-1 border-0 bg-mcy-blue text-white font-semibold py-4 rounded-xl text-[16px] disabled:opacity-50"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? "저장 중..." : "저장"}
        </button>
      </div>
    </RosterDialog>
  )
}

export default EditCellDialog
