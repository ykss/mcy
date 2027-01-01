import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import "dayjs/locale/ko"
import type { BirthdayInfo } from "../types/BirthdayInfo"

dayjs.extend(utc)

export const koreaToday = () => dayjs.utc().utcOffset(9).format("YYYY-MM-DD")

export const birthdaysForMonth = (entries: BirthdayInfo[], month: number, today: string) => {
  const year = today.slice(0, 4)
  return entries.flatMap(({ name, date }) => {
    const match = /^(\d{1,2})-(\d{1,2})$/.exec(date)
    if (!match || Number(match[1]) !== month) return []
    const day = Number(match[2])
    const monthDay = `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    const isoDate = `${year}-${monthDay}`
    const birthday = dayjs.utc(isoDate).locale("ko")
    const exists = birthday.format("YYYY-MM-DD") === isoDate
    // 평년에도 2월 29일 생일을 표시하되 다른 날짜의 요일을 붙이지 않는다.
    if (!exists && monthDay !== "02-29") return []
    return [{ name, day, weekday: exists ? birthday.format("ddd") : "", isToday: isoDate === today }]
  }).sort((a, b) => a.day - b.day)
}
