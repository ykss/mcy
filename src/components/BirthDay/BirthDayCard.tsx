import { PartyPopper } from "lucide-react"

interface BirthDayCardProps {
  name: string
  day: number
  weekday: string
  isToday: boolean
}

const BirthDayCard = ({ name, day, weekday, isToday }: BirthDayCardProps) => (
  <li className={`flex items-center gap-4 rounded-[20px] border border-solid p-3.5 shadow-[0_3px_10px_#24433109] ${isToday ? "border-[#b9d9bb] bg-[#eaf5e7]" : "border-[#e5eae5] bg-white"}`}>
    <div className={`flex size-14 shrink-0 flex-col items-center justify-center rounded-2xl font-bold ${isToday ? "bg-[#194833] text-white" : "bg-[#fdf0f1] text-[#8a3e50]"}`}>
      <span className="text-xl leading-6">{day}일</span>
      {weekday && <span className="text-xs font-medium">{weekday}요일</span>}
    </div>
    <span className="min-w-0 break-all text-lg font-bold">{name}</span>
    {isToday && (
      <span className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-2 text-sm font-bold text-[#194833]">
        <PartyPopper size={16} aria-hidden />오늘
      </span>
    )}
  </li>
)

export default BirthDayCard
