import { useEffect, useMemo, useState } from "react"
import toast from "react-hot-toast"
import { getMcyMemberApi, saveRosterApi } from "../api/mcyMemberApi"
import type { McyMember, SaveRoster } from "../types/McyMember"
import type { CellMember } from "../types/CellMember"

export const rosterFilters = ["전체", "사역자", "군인", "임원 & 리더"] as const
export type FilterType = typeof rosterFilters[number]

export type RosterSort = {
  by: "편성 순서" | "셀 이름" | "셀원 수" | "셀원 이름"
  descending: boolean
}

export const defaultSort: RosterSort = { by: "편성 순서", descending: false }
const collator = new Intl.Collator("ko", { numeric: true })

const useCellManagement = () => {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading")
  const [cells, setCells] = useState<McyMember[]>([])
  const [activeFilter, setActiveFilter] = useState<FilterType>('전체')
  const [selectedCell, setSelectedCell] = useState("")
  const [sort, setSort] = useState<RosterSort>(defaultSort)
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
      const roster = await getMcyMemberApi()
      setCells(roster)
      setExpandedCells(new Set(roster.map(cell => cell.cell)))
      setStatus("ready")
    } catch {
      setStatus("error")
    }
  }

  useEffect(() => {
    fetchCells()
  }, [])

  const filtering = Boolean(selectedCell) || activeFilter !== "전체" || Boolean(query.trim())
  const filteredCells = useMemo(() => {
    const search = query.trim().toLowerCase()
    const direction = sort.descending ? -1 : 1
    const groups = cells.flatMap((cell, index) => {
      if (selectedCell && cell.cell !== selectedCell) return []
      const matchesCell = cell.cell.toLowerCase().includes(search)
      const visibleMembers = cell.members.filter(member => {
        if (!matchesCell && !member.name.toLowerCase().includes(search)) return false
        if (activeFilter === "전체") return true
        if (activeFilter === "임원 & 리더") return member.roles.some(role => role === "임원" || role === "리더")
        return member.roles.includes(activeFilter)
      })
      if (!visibleMembers.length && !(matchesCell && activeFilter === "전체")) return []
      if (sort.by === "셀원 이름") {
        visibleMembers.sort((a, b) => direction * collator.compare(a.name, b.name))
      }
      return [{ cell, index, visibleMembers }]
    })
    if (sort.by === "셀 이름") return groups.sort((a, b) => direction * collator.compare(a.cell.cell, b.cell.cell))
    if (sort.by === "셀원 수") return groups.sort((a, b) => direction * (a.cell.members.length - b.cell.members.length))
    if (sort.by === "편성 순서" && sort.descending) groups.reverse()
    return groups
  }, [cells, activeFilter, query, selectedCell, sort])

  const resetFilters = () => {
    setQuery("")
    setSelectedCell("")
    setActiveFilter("전체")
  }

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

  const allExpanded = cells.length > 0 && cells.every(cell => expandedCells.has(cell.cell))
  const toggleAllCells = () => {
    setExpandedCells(allExpanded ? new Set() : new Set(cells.map(cell => cell.cell)))
  }

  const renameSelectedCell = (source: string, name: string) => {
    setCheckedMembers(prev => {
      const selected = prev.get(source)
      if (!selected) return prev
      const next = new Map(prev)
      next.delete(source)
      next.set(name, selected)
      return next
    })
  }

  const save: SaveRoster = async change => {
    try {
      const updated = await saveRosterApi(cells, change)
      setCells(updated)
      if ("target" in change) {
        clearChecked()
        resetFilters()
        setExpandedCells(prev => new Set(prev).add(change.target))
      } else if (change.type === "editCell" || change.type === "deleteCell") {
        if (change.type === "editCell" && change.source !== change.name) {
          renameSelectedCell(change.source, change.name)
          if (query.trim()) resetFilters()
        }
        if (selectedCell === change.source) setSelectedCell(change.type === "editCell" ? change.name : "")
        setExpandedCells(prev => {
          const next = new Set(prev)
          if (next.delete(change.source) && change.type === "editCell") next.add(change.name)
          return next
        })
      } else if (change.type === "deleteMember") {
        clearChecked()
      } else if (change.type === "addCell") {
        resetFilters()
      }
      return true
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "명단을 저장하지 못했습니다.")
      return false
    }
  }

  return {
    cells,
    filteredCells, filtering, resetFilters,
    selectedCell, setSelectedCell, sort, setSort,
    activeFilter,
    setActiveFilter,
    expandedCells,
    allExpanded, toggleAllCells,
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
