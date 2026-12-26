import { useEffect, useState } from "react"
import { upcomingMeetings } from "../utils/weeklySchedule"

export const useUpcomingMeetings = () => {
  const [meetings, setMeetings] = useState(() => upcomingMeetings())

  useEffect(() => {
    const refresh = () => setMeetings(upcomingMeetings())
    const nextStart = meetings[0].date.valueOf()
    const timer = window.setTimeout(refresh, Math.max(0, nextStart - Date.now() + 1))
    document.addEventListener("visibilitychange", refresh)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener("visibilitychange", refresh)
    }
  }, [meetings])

  return meetings
}
