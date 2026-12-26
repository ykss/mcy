import dayjs from "dayjs"
import { FIRST_ATTENDANCE_YEAR } from "../constants/attendance"
import type { CellData, WeeklyCount } from "../types/CheckedMember"
import type { McyMember } from "../types/McyMember"
import { linkAttendance } from "./cellRoster"

// 주중 이동·탈퇴 후에도 이미 체크된 사람은 그 주의 등록 인원에 포함한다.
export const weeklyRosterSize = (rosterIds: string[], rows: CellData[]) => {
  const registered = new Set(rosterIds)
  let unresolved = 0
  for (const row of rows) {
    row.checkedMember.forEach((_, index) => {
      const id = row.checkedMemberIds?.[index]
      if (id) registered.add(id)
      else unresolved++
    })
  }
  return registered.size + unresolved
}

export const weeklyRosterSnapshot = (cells: McyMember[], rows: CellData[]) => {
  const rosterMemberIds = cells.flatMap(cell => cell.members.map(member => member.id))
  const cellData = linkAttendance(rows, cells)
  return { cellData, rosterMemberIds, rosterCount: weeklyRosterSize(rosterMemberIds, cellData) }
}

const validCount = (count: number) => Number.isSafeInteger(count) && count >= 0

export const selectAttendanceMonth = (weeks: { month: number }[], preferred: number | null) => {
  if (preferred !== null && weeks.some(week => week.month === preferred)) return preferred
  return weeks[weeks.length - 1]?.month ?? 0
}

export const annualAttendance = (weeks: WeeklyCount[], year: number, today: string) => {
  const records = weeks.filter(week => {
    const date = dayjs(week.date)
    return year >= FIRST_ATTENDANCE_YEAR && date.year() === year && date.day() === 0 && date.format("YYYY-MM-DD") === week.date &&
      week.date <= today && validCount(week.memberCount)
  }).map(week => {
    const size = week.rosterCount ?? 0
    const eligible = validCount(size) && size > 0 && size >= week.memberCount
    return {
      ...week,
      month: dayjs(week.date).month(),
      size: validCount(size) ? size : 0,
      rate: eligible ? 100 * week.memberCount / size : null,
    }
  }).sort((a, b) => a.date.localeCompare(b.date))

  const summarize = (items: typeof records) => {
    const included = items.filter(item => item.rate !== null)
    const registered = included.reduce((sum, item) => sum + item.size, 0)
    const attended = included.reduce((sum, item) => sum + item.memberCount, 0)
    const count = items.reduce((sum, item) => sum + item.memberCount, 0)
    return {
      weeks: items,
      rate: registered ? 100 * attended / registered : null,
      excluded: items.length - included.length,
      average: items.length ? count / items.length : null,
      visitors: items.reduce((sum, item) => sum + (validCount(item.adultCount) ? item.adultCount : 0), 0),
      attended, registered,
    }
  }
  const months = Array.from({ length: 12 }, (_, month) =>
    summarize(records.filter(record => record.month === month))
  )
  return { ...summarize(records), months }
}
