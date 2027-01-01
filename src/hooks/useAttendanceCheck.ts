import { useEffect, useState } from "react"
import dayjs from "dayjs"
import toast from "react-hot-toast"
import { AttendanceConflict, getAttendanceStatusApi, updateAttendanceApi } from "../api/mcyAttendanceDataApi"
import { getMcyMemberApi } from "../api/mcyMemberApi"
import type { AttendanceStatus } from "../types/CheckedMember"
import type { CellMember } from "../types/CellMember"
import type { McyMember } from "../types/McyMember"
import { linkAttendance, updateAttendanceRow } from "../utils/cellRoster"

const useAttendanceCheck = () => {
  const [currentDate, setCurrentDate] = useState(() => dayjs().locale("ko").day(0))
  const [memberList, setMemberList] = useState<McyMember[]>([])
  const [cellName, setCellName] = useState("")
  const [data, setData] = useState<AttendanceStatus | null>(null)
  const [uncheckedOnly, setUncheckedOnly] = useState(false)
  const [lastCheckedId, setLastCheckedId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const retry = () => {
    setLastCheckedId(null)
    setData(null)
    setAttempt(value => value + 1)
  }
  const date = currentDate.format("YYYY-MM-DD")
  const attendance = data?.date === date ? data : null
  const selectedCell = memberList.find(cell => cell.cell === cellName) ?? memberList[0]
  const sunday = dayjs().day(0).format("YYYY-MM-DD")
  const isCurrentWeek = date === sunday
  const isFuture = date > sunday
  const rows = linkAttendance(attendance?.cellData ?? [], isCurrentWeek ? memberList : [])
  const checkedItems = new Set(rows.flatMap(row => row.checkedMemberIds).filter(Boolean))
  const cellOptions = memberList.map(({ cell, members }) => ({
    cell,
    checked: members.filter(member => checkedItems.has(member.id)).length,
    size: members.length,
  }))
  const members = selectedCell?.members ?? []
  const unchecked = members.filter(member => !checkedItems.has(member.id))
  const lastChecked = members.find(member => member.id === lastCheckedId && checkedItems.has(member.id))
  const known = new Set(memberList.flatMap(cell => cell.members.map(member => member.id)))
  const unmatched = rows.flatMap((row, rowIndex) =>
    row.checkedMember.flatMap((name, index) =>
      known.has(row.checkedMemberIds[index]) ? [] : [{ cell: row.cell, name, rowIndex, index }]
    )
  )
  const adultCount = attendance?.adultCount ?? 0
  const attendanceMember = attendance?.memberCount ?? 0
  const disabled = isFuture || saving || !attendance

  useEffect(() => {
    let cancelled = false
    setData(null)
    setLastCheckedId(null)
    setFailed(false)
    const load = async () => {
      try {
        const [cells, result] = await Promise.all([getMcyMemberApi(), getAttendanceStatusApi(date)])
        if (cancelled) return
        setMemberList(cells)
        setData(Array.isArray(result)
          ? { date, cellData: [], adultCount: 0, memberCount: 0, totalCount: 0 }
          : { ...result, date, adultCount: result.adultCount ?? 0 })
      } catch {
        if (!cancelled) setFailed(true)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [date, attempt])

  const save = async (updated: AttendanceStatus, checkedId: string | null = null) => {
    if (disabled || !attendance) return
    if (isCurrentWeek !== (date === dayjs().day(0).format("YYYY-MM-DD"))) {
      toast.error("주가 바뀌었어요. 출석표를 다시 불러와주세요.")
      retry()
      return
    }
    setSaving(true)
    try {
      const saved = await updateAttendanceApi(date, updated, attendance, memberList)
      setData(saved)
      setLastCheckedId(checkedId)
    } catch (error) {
      if (error instanceof AttendanceConflict) retry()
      toast.error(error instanceof Error ? error.message : "출석 저장에 실패했어요.")
    } finally {
      setSaving(false)
    }
  }

  const handleAdultCountUpdate = (count: number) => {
    if (!attendance || count < 0) return
    return save({ ...attendance, adultCount: count, totalCount: attendanceMember + count })
  }

  const removeRecord = (rowIndex: number, index: number) => {
    if (!attendance) return
    return save(updateAttendanceRow(attendance, rows, { type: "uncheck", rowIndex, memberIndex: index }))
  }

  const handleCheckChange = (member: CellMember) => {
    if (!attendance || !selectedCell) return
    const index = rows.findIndex(row => row.checkedMemberIds.includes(member.id))
    if (index >= 0) return removeRecord(index, rows[index].checkedMemberIds.indexOf(member.id))
    const updated = updateAttendanceRow(attendance, rows, { type: "check", cell: selectedCell.cell, member })
    return save(updated, uncheckedOnly ? member.id : null)
  }

  return {
    currentDate,
    handlePrevWeek: () => setCurrentDate(currentDate.subtract(7, "day")),
    isCurrentWeek, isFuture,
    handleNextWeek: () => setCurrentDate(currentDate.add(7, "day")),
    handleThisWeek: () => setCurrentDate(dayjs().day(0)),
    cellOptions, selectedCell,
    handleCellChange: (cell: string) => {
      setLastCheckedId(null)
      setCellName(cell)
    },
    uncheckedOnly, lastChecked,
    handleFilterChange: (onlyPending: boolean) => {
      if (onlyPending === uncheckedOnly) return
      setLastCheckedId(null)
      setUncheckedOnly(onlyPending)
    },
    visibleMembers: uncheckedOnly ? unchecked : members,
    uncheckedCount: unchecked.length,
    saving, disabled, loading: !attendance && !failed, failed, retry,
    checkedItems, unmatched,
    handleCheckChange, removeRecord,
    handleAdultPlusMember: () => handleAdultCountUpdate(adultCount + 1),
    handleAdultMinusMember: () => handleAdultCountUpdate(adultCount - 1),
    attendanceMember, totalMember: attendanceMember + adultCount, adultCount,
  }
}

export default useAttendanceCheck
