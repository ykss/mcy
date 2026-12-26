import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"

dayjs.extend(utc)

const schedule = [
  { name: "청년예배", location: "본당 3층", weekday: 0, hour: 14, minute: 0, color: "bg-[#f4effa] text-[#784ca0]" },
  { name: "셀 모임", location: "청년부실", weekday: 0, hour: 15, minute: 30, color: "bg-[#eaf6f7] text-[#137181]" },
  { name: "수요 기도회", location: "소예배실", weekday: 3, hour: 19, minute: 30, color: "bg-[#fff2e5] text-[#99561e]" },
]

export const upcomingMeetings = (timestamp = Date.now()) => {
  const now = dayjs.utc(timestamp).utcOffset(9)
  return schedule.map(({ weekday, hour, minute, ...meeting }) => {
    const start = now.day(weekday).startOf("day").hour(hour).minute(minute)
    return { ...meeting, date: start.isBefore(now) ? start.add(1, "week") : start }
  }).sort((a, b) => a.date.valueOf() - b.date.valueOf())
}
