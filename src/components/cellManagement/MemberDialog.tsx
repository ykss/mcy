import { displayName } from "../../utils/cellRoster"
import { useState } from "react"
import { nanoid } from "nanoid"
import { Check, X } from "lucide-react"
import RosterDialog from "./RosterDialog"
import toast from "react-hot-toast"
import type { McyMember, SaveRoster } from "../../types/McyMember"
import type { CellMember, MemberRole } from "../../types/CellMember"

interface Props {
  initialCell: string
  target: { member: CellMember; cellName: string } | null
  onClose: () => void
  cells: McyMember[]
  onSave: SaveRoster
}

const ROLES: MemberRole[] = ["임원", "리더", "셀원", "사역자", "군인"]

const DEFAULT_POSITIONS = ["회장", "부회장", "총무", "서기", "대표리더"]

const field = "min-w-0 w-full rounded-xl border border-solid border-[#dedfe4] bg-white px-4 py-3 text-base text-mcy-ink focus:outline-[#286df0]"

const MemberDialog = ({ onClose, target, cells, onSave, initialCell }: Props) => {
  const member = target?.member
  const cellName = target?.cellName ?? (initialCell || cells[0]?.cell || "")
  const [name, setName] = useState(member?.name ?? "")
  const [selectedCell, setSelectedCell] = useState(cellName)
  const [selectedRoles, setSelectedRoles] = useState(new Set(member?.roles ?? []))
  const [selectedPosition, setSelectedPosition] = useState(member?.position ?? null)
  const [positions, setPositions] = useState(() => {
    const position = member?.position
    return position && !DEFAULT_POSITIONS.includes(position) ? [...DEFAULT_POSITIONS, position] : DEFAULT_POSITIONS
  })
  const [newPosition, setNewPosition] = useState("")
  const [addingPosition, setAddingPosition] = useState(false)
  const [loading, setLoading] = useState(false)

  const toggleRole = (role: MemberRole) => {
    const next = new Set(selectedRoles)
    if (next.has(role)) {
      next.delete(role)
      if (role === "임원") setSelectedPosition(null)
    } else {
      next.add(role)
    }
    setSelectedRoles(next)
  }

  const handleAddPosition = () => {
    const trimmed = newPosition.trim()
    if (!trimmed || positions.includes(trimmed)) return
    setPositions(prev => [...prev, trimmed])
    setSelectedPosition(trimmed)
    setNewPosition("")
    setAddingPosition(false)
  }

  const handleDeletePosition = (pos: string) => {
    setPositions(prev => prev.filter(p => p !== pos))
    if (selectedPosition === pos) setSelectedPosition(null)
  }

  const handleSave = async () => {
    const trimmedName = name.trim()
    if (!trimmedName) return toast.error("이름을 입력해주세요.")
    if (!selectedRoles.size) return toast.error("역할을 선택해주세요.")
    if (!selectedCell) return toast.error("소속 셀을 선택해주세요.")

    const destination = cells.find(cell => cell.cell === selectedCell)
    const duplicate = destination?.members.some(item => item.name === trimmedName && item.id !== member?.id)
    const changedIdentity = !member || member.name !== trimmedName || selectedCell !== cellName
    if (duplicate && changedIdentity && !window.confirm(`${selectedCell}에 같은 이름이 있어요. 동명이인으로 저장할까요?`)) return

    const updated: CellMember = { ...(member ?? { id: nanoid() }), name: trimmedName, roles: Array.from(selectedRoles) }
    if (selectedPosition) updated.position = selectedPosition
    else delete updated.position
    setLoading(true)
    try {
      const saved = await onSave({ type: member ? "editMember" : "addMember", target: selectedCell, member: updated })
      if (!saved) return
      toast.success(member ? "셀원을 수정했어요." : "셀원을 추가했어요.", { id: "roster-saved" })
      onClose()
    } finally {
      setLoading(false)
    }
  }

  const label = member ? displayName(cells.find(c => c.cell === cellName)?.members ?? [], member) : ""

  const handleDelete = async () => {
    if (!member) return
    if (!window.confirm(`${cellName}의 ${label} 님을 명단에서 삭제할까요? 출석 기록은 유지됩니다.`)) return
    setLoading(true)
    try {
      if (!await onSave({ type: "deleteMember", id: member.id })) return
      toast.success("셀원이 삭제됐습니다.", { id: "roster-saved" })
      onClose()
    } catch {
      toast.error("삭제에 실패했습니다.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <RosterDialog
      title={member ? "셀원 수정" : "셀원 추가"}
      description={member ? `${cellName} · ${label}` : "이름과 소속 셀, 역할을 선택해주세요."}
      loading={loading}
      onClose={onClose}
    >
      <label className="flex flex-col gap-2 text-sm font-semibold">
        이름
        <input className={field} placeholder="이름" value={name} onChange={event => setName(event.target.value)} />
      </label>
      <label className="flex flex-col gap-2 text-sm font-semibold">
        소속 셀
        <select className={field} value={selectedCell} onChange={event => setSelectedCell(event.target.value)}>
          {cells.map(({ cell }) => <option key={cell} value={cell}>{cell}</option>)}
        </select>
      </label>
      <div role="group" aria-label="역할" className="flex flex-col gap-2">
        <p className="text-sm font-semibold">역할 <span className="font-normal text-[#5c5f65]">· 여러 개 선택 가능</span></p>
        <div className="grid grid-cols-3 gap-2">
          {ROLES.map(role => (
            <button
              key={role}
              aria-pressed={selectedRoles.has(role)}
              onClick={() => toggleRole(role)}
              className="flex min-h-12 items-center justify-center gap-1 rounded-xl border border-solid border-mcy-line bg-white p-0 text-sm font-semibold text-[#35373c] aria-pressed:border-[#286df0] aria-pressed:bg-[#e8efff] aria-pressed:text-[#164a9d]"
            >
              {selectedRoles.has(role) && <Check size={15} />} {role}
            </button>
          ))}
        </div>
      </div>
      {selectedRoles.has("임원") && (
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold">임원 직책 <span className="font-normal text-[#5c5f65]">· 하나 선택</span></p>
          <div className="flex flex-wrap gap-2">
            {positions.map(pos => (
              <div key={pos} className="flex max-w-full rounded-xl border border-solid border-mcy-line bg-white">
                <button
                  aria-pressed={selectedPosition === pos}
                  onClick={() => setSelectedPosition(prev => prev === pos ? null : pos)}
                  className="min-h-11 break-all rounded-xl border-0 bg-transparent px-3 text-sm font-semibold text-[#35373c] aria-pressed:bg-[#286df0] aria-pressed:text-white"
                >
                  {pos}
                </button>
                <button aria-label={`${pos} 직책 삭제`} onClick={() => handleDeletePosition(pos)} className="flex w-9 shrink-0 items-center justify-center rounded-xl border-0 bg-transparent p-0 text-[#686a71]">
                  <X size={15} />
                </button>
              </div>
            ))}
            <button
              className="min-h-11 rounded-xl border border-dashed border-[#a0b3d6] bg-transparent px-3 text-sm font-semibold text-[#286df0]"
              aria-expanded={addingPosition}
              onClick={() => setAddingPosition(prev => !prev)}
            >
              + 직책 추가
            </button>
          </div>
          {addingPosition && (
            <div className="flex gap-2">
              <input
                autoFocus
                className={field}
                aria-label="새 직책"
                placeholder="새 직책"
                value={newPosition}
                onChange={event => setNewPosition(event.target.value)}
                onKeyDown={event => {
                  if (event.key === "Enter" && !event.nativeEvent.isComposing) handleAddPosition()
                }}
              />
              <button className="shrink-0 rounded-xl border-0 bg-[#e8efff] px-4 font-semibold text-[#286df0]" onClick={handleAddPosition}>추가</button>
            </div>
          )}
        </div>
      )}
      <div className="flex gap-2">
        {member && (
          <button className="min-h-12 rounded-xl border-0 bg-[#fbe8e9] px-5 font-semibold text-[#903939]" onClick={handleDelete}>삭제</button>
        )}
        <button className="min-h-12 flex-1 rounded-xl border-0 bg-mcy-blue font-semibold text-white disabled:opacity-50" onClick={handleSave}>
          {loading ? "저장 중…" : "저장"}
        </button>
      </div>
    </RosterDialog>
  )
}

export default MemberDialog
