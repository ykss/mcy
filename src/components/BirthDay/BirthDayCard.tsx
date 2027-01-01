import { PartyPopper } from "lucide-react"

interface BirthDayCardProps {
  name: string
  day: number
  weekday: string
  isToday: boolean
}

const BirthDayCard = ({ name, day, weekday, isToday }: BirthDayCardProps) => (
  <li className={`flex items-center gap-3.5 border-0 border-solid border-mcy-line px-4 py-3.5 [&+li]:border-t ${isToday ? "bg-mcy-selected" : "bg-white"}`}>
    <div className={`flex size-[52px] shrink-0 flex-col items-center justify-center rounded-xl font-bold ${isToday ? "bg-mcy-blue text-white" : "bg-[#ffedf1] text-[#89384d]"}`}>
      <span className="text-xl leading-6">{day}일</span>
      {weekday && <span className="text-xs font-medium">{weekday}요일</span>}
    </div>
    <span className="min-w-0 break-all text-base font-semibold">{name}</span>
    {isToday && (
      <span className="ml-auto flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-sm font-semibold text-mcy-link">
        <PartyPopper size={16} aria-hidden />오늘
      </span>
    )}
  </li>
)

export default BirthDayCard
