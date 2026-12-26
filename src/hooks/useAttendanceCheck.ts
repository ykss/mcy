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
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const retry = () => {
    setData(null)
    setAttempt(value => value + 1)
  }
  const date = currentDate.format("YYYY-MM-DD")
  const attendance = data?.date === date ? data : null
  const selectedCell = memberList.find(cell => cell.cell === cellName) ?? memberList[0]
  const isCurrentWeek = date === dayjs().day(0).format("YYYY-MM-DD")
  const rows = linkAttendance(attendance?.cellData ?? [], isCurrentWeek ? memberList : [])
  const checkedItems = new Set(rows.flatMap(row => row.checkedMemberIds).filter(Boolean))
  const known = new Set(memberList.flatMap(cell => cell.members.map(member => member.id)))
  const unmatched = rows.flatMap((row, rowIndex) =>
    row.checkedMember.flatMap((name, index) =>
      known.has(row.checkedMemberIds[index]) ? [] : [{ cell: row.cell, name, rowIndex, index }]
    )
  )
  const adultCount = attendance?.adultCount ?? 0
  const attendanceMember = attendance?.memberCount ?? 0
  const disabled = saving || !attendance

  useEffect(() => {
    let cancelled = false
    setData(null)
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

  const save = async (updated: AttendanceStatus) => {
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
    return save(updateAttendanceRow(attendance, rows, { type: "check", cell: selectedCell.cell, member }))
  }

  return {
    currentDate,
    handlePrevWeek: () => setCurrentDate(currentDate.subtract(7, "day")),
    canGoNext: currentDate.isBefore(dayjs().day(0), "day"),
    handleNextWeek: () => setCurrentDate(currentDate.add(7, "day")),
    memberList, selectedCell, handleCellChange: setCellName,
    saving, disabled, loading: !attendance && !failed, failed, retry,
    checkedItems, unmatched,
    currentCellCheckedCount: selectedCell?.members.filter(member => checkedItems.has(member.id)).length ?? 0,
    handleCheckChange, removeRecord,
    handleAdultPlusMember: () => handleAdultCountUpdate(adultCount + 1),
    handleAdultMinusMember: () => handleAdultCountUpdate(adultCount - 1),
    attendanceMember, totalMember: attendanceMember + adultCount, adultCount,
  }
}

export default useAttendanceCheck
