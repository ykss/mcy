import CellFields from "./CellFields"
import RosterDialog from "./RosterDialog"
import { useState } from "react"
import toast from "react-hot-toast"
import type { McyMember, SaveRoster } from "../../types/McyMember"
import { CELL_COLORS } from "../../constants/cellColors"

interface Props {
  open: boolean
  onClose: () => void
  cells: McyMember[]
  onSave: SaveRoster
}

const AddCellDialog = ({ open, onClose, cells, onSave }: Props) => {
  const [cellName, setCellName] = useState("")
  const [selectedColor, setSelectedColor] = useState(CELL_COLORS[0])
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    const trimmedName = cellName.trim()
    if (!trimmedName) {
      toast.error("셀 이름을 입력해주세요.")
      return
    }
    if (cells.some(c => c.cell === trimmedName)) {
      toast.error("이미 존재하는 셀 이름입니다.")
      return
    }
    setLoading(true)
    try {
      if (!await onSave({ type: "addCell", cell: { cell: trimmedName, color: selectedColor, members: [], history: "99" } })) return
      toast.success("셀이 추가됐습니다.", { id: "roster-saved" })
      setCellName("")
      setSelectedColor(CELL_COLORS[0])
      onClose()
    } catch {
      toast.error("추가에 실패했습니다.")
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <RosterDialog title="셀 추가" description="셀 이름과 색상을 정해주세요." loading={loading} onClose={onClose}>
      <CellFields name={cellName} color={selectedColor} onNameChange={setCellName} onColorChange={setSelectedColor} />
      <button
        className="w-full border-0 bg-mcy-blue text-white font-semibold py-4 rounded-xl text-[16px] disabled:opacity-50 mt-2"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "저장 중..." : "저장"}
      </button>
    </RosterDialog>
  )
}

export default AddCellDialog
