import { useEffect, useMemo, useState } from "react"
import toast from "react-hot-toast"
import { getMcyMemberApi, saveRosterApi } from "../api/mcyMemberApi"
import type { McyMember, SaveRoster } from "../types/McyMember"
import { CellMember } from "../types/CellMember"

export type FilterType = '전체' | '사역자' | '군인' | '임원 & 리더'

const useCellManagement = () => {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading")
  const [cells, setCells] = useState<McyMember[]>([])
  const [activeFilter, setActiveFilter] = useState<FilterType>('전체')
  const [expandedCells, setExpandedCells] = useState<Set<string>>(new Set())
  const [addCellOpen, setAddCellOpen] = useState(false)
  const [addMemberOpen, setAddMemberOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<{ cellName: string; member: CellMember } | null>(null)
  const [editCellTarget, setEditCellTarget] = useState<McyMember | null>(null)
  const [moveOpen, setMoveOpen] = useState(false)
  const [checkedMembers, setCheckedMembers] = useState<Map<string, Set<string>>>(new Map())

  const fetchCells = async () => {
    try {
      setStatus("loading")
      setCells(await getMcyMemberApi())
      setStatus("ready")
    } catch {
      setStatus("error")
    }
  }

  useEffect(() => {
    fetchCells()
  }, [])

  const filteredCells = useMemo(() => {
    const search = query.trim().toLowerCase()
    if (activeFilter === "전체" && !search) return cells
    return cells
      .map(cell => ({
        ...cell,
        members: (cell.members ?? []).filter(m => {
          if (!m.name.toLowerCase().includes(search)) return false
          if (activeFilter === "전체") return true
          if (activeFilter === '임원 & 리더') return m.roles.some(r => r === '임원' || r === '리더')
          return m.roles.includes(activeFilter)
        }),
      }))
      .filter(cell => cell.members.length > 0)
  }, [cells, activeFilter, query])

  const totalChecked = Array.from(checkedMembers.values()).reduce((acc, s) => acc + s.size, 0)

  const toggleCell = (cellName: string) => {
    setExpandedCells(prev => {
      const next = new Set(prev)
      next.has(cellName) ? next.delete(cellName) : next.add(cellName)
      return next
    })
  }

  const toggleMemberCheck = (cellName: string, memberId: string) => {
    setCheckedMembers(prev => {
      const next = new Map(prev)
      const cellSet = new Set(next.get(cellName) ?? [])
      cellSet.has(memberId) ? cellSet.delete(memberId) : cellSet.add(memberId)
      cellSet.size > 0 ? next.set(cellName, cellSet) : next.delete(cellName)
      return next
    })
  }

  const clearChecked = () => setCheckedMembers(new Map())

  const save: SaveRoster = async change => {
    try {
      const updated = await saveRosterApi(cells, change)
      setCells(updated)
      clearChecked()
      if ("target" in change) {
        setQuery("")
        setActiveFilter("전체")
        setExpandedCells(prev => new Set(prev).add(change.target))
      } else if (change.type === "editCell" || change.type === "deleteCell") {
        setExpandedCells(prev => {
          const next = new Set(prev)
          if (next.delete(change.source) && change.type === "editCell") next.add(change.name)
          return next
        })
      } else if (change.type === "addCell") {
        setQuery("")
        setActiveFilter("전체")
      }
      return true
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "명단을 저장하지 못했습니다.")
      return false
    }
  }

  return {
    cells,
    filteredCells,
    activeFilter,
    setActiveFilter,
    expandedCells,
    addCellOpen,
    setAddCellOpen,
    addMemberOpen,
    setAddMemberOpen,
    editTarget,
    setEditTarget,
    editCellTarget,
    setEditCellTarget,
    moveOpen,
    setMoveOpen,
    checkedMembers,
    totalChecked,
    fetchCells,
    toggleCell,
    toggleMemberCheck,
    clearChecked,
    status, query, setQuery, save,
  }
}

export default useCellManagement
