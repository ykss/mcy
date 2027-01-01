import { useEffect, useMemo, useState } from "react"
import dayjs from "dayjs"
import { getAnnualAttendanceApi } from "../api/mcyAttendanceDataApi"
import { FIRST_ATTENDANCE_YEAR } from "../constants/attendance"
import type { WeeklyCount } from "../types/CheckedMember"
import { annualAttendance, selectAttendanceMonth } from "../utils/annualAttendance"

export const useAnnualAttendance = () => {
  const today = dayjs()
  const actualYear = today.year()
  const currentYear = Math.max(FIRST_ATTENDANCE_YEAR, today.year())
  const [year, setYear] = useState(currentYear)
  const [month, setMonth] = useState<number | null>(null)
  const [records, setRecords] = useState<WeeklyCount[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const date = today.format("YYYY-MM-DD")

  useEffect(() => {
    if (year > actualYear) return
    let cancelled = false
    const load = async () => {
      try {
        const result = await getAnnualAttendanceApi(year)
        if (!cancelled) setRecords(result)
      } catch {
        if (!cancelled) setFailed(true)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [year, attempt, actualYear])

  const stats = useMemo(() => records && annualAttendance(records, year, date), [records, year, date])
  const selected = selectAttendanceMonth(stats?.weeks ?? [], month)
  const loadYear = (value: number) => {
    if (value < FIRST_ATTENDANCE_YEAR || value > currentYear) return
    setFailed(false)
    setRecords(null)
    if (value === year) setAttempt(n => n + 1)
    else {
      setMonth(null)
      setYear(value)
    }
  }

  return {
    year, stats, selected, failed, setMonth,
    beforeStart: today.year() < FIRST_ATTENDANCE_YEAR,
    previous: () => loadYear(year - 1),
    next: () => loadYear(year + 1),
    first: year === FIRST_ATTENDANCE_YEAR,
    latest: year >= currentYear,
    retry: () => loadYear(year),
  }
}
