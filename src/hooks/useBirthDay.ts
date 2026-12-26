import { useState, useEffect } from "react"
import { McyBirthdayApi } from "../api/mcyBirthdayApi"
import type { BirthdayInfo } from "../types/BirthdayInfo"
import { birthdaysForMonth, koreaToday } from "../utils/birthday"

const useBirthDay = () => {
  const [birthdays, setBirthdays] = useState<BirthdayInfo[] | null>(null)
  const [month, setMonth] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [today, setToday] = useState(koreaToday)
  const currentMonth = Number(today.slice(5, 7))
  const selectedMonth = month ?? currentMonth

  useEffect(() => {
    const refreshDate = () => setToday(koreaToday())
    const now = Date.now()
    const nextMidnight = Date.parse(today + "T00:00:00+09:00") + 24 * 60 * 60 * 1000
    const timer = window.setTimeout(refreshDate, Math.max(0, nextMidnight - now))
    document.addEventListener("visibilitychange", refreshDate)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener("visibilitychange", refreshDate)
    }
  }, [today])

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const data = await McyBirthdayApi()
        if (!cancelled) setBirthdays(data)
      } catch {
        if (!cancelled) setFailed(true)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [attempt])

  const retry = () => {
    setFailed(false)
    setAttempt(value => value + 1)
  }

  return {
    selectedMonth, currentMonth, setMonth, retry, failed,
    loading: !birthdays && !failed,
    selectedData: birthdaysForMonth(birthdays ?? [], selectedMonth, today),
  }
}

export default useBirthDay
