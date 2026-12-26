import { useState, useEffect } from "react"
import type { Dayjs } from "dayjs"
import type { AttendanceStatus } from "../types/CheckedMember"
import { getAttendanceStatusApi } from "../api/mcyAttendanceDataApi"

export const useWeeklyAttendance = (currentSunday: Dayjs) => {
  const date = currentSunday.format("YYYY-MM-DD")
  const [result, setResult] = useState<{ date: string, record: AttendanceStatus | null } | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const response = await getAttendanceStatusApi(date)
        if (cancelled) return
        const data: Partial<AttendanceStatus> = Array.isArray(response) ? {} : response
        const { memberCount = 0, adultCount = 0, cellData = [], totalCount = memberCount + adultCount } = data
        setResult({ date, record: { date, cellData, memberCount, adultCount, totalCount } })
      } catch {
        if (!cancelled) setResult({ date, record: null })
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [date, attempt])

  const retry = () => {
    setResult(null)
    setAttempt(value => value + 1)
  }
  const current = result?.date === date ? result : undefined
  return { record: current?.record, failed: current?.record === null, retry }
}
