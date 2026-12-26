import { Clock, MapPin } from "lucide-react"
import { useUpcomingMeetings } from "../../hooks/useUpcomingMeetings"

const WeeklySection = () => {
  const meetings = useUpcomingMeetings()

  return (
    <section aria-labelledby="meetings">
      <h2 id="meetings" className="mb-3 text-xl font-bold">
        다가오는 만남 <span className="text-base text-[#627469]">{meetings.length}</span>
      </h2>
      <ul className="my-0 -mx-5 list-none flex snap-x gap-3 overflow-x-auto px-5 pb-3 scroll-px-5 [scrollbar-width:none] min-[768px]:mx-0 min-[768px]:grid min-[768px]:grid-cols-3 min-[768px]:px-0">
        {meetings.map(({ name, location, date, color }) => (
          <li key={name} className="w-[80%] shrink-0 snap-start rounded-[20px] border border-solid border-[#e5eae5] bg-white p-4 shadow-[0_3px_10px_#24433109] min-[768px]:w-auto">
            <div className="mb-3 flex items-center gap-3">
              <time dateTime={date.format("YYYY-MM-DDTHH:mmZ")} className={`flex w-14 flex-col items-center rounded-2xl py-2 font-bold ${color}`}>
                <span className="text-xs">{date.format("M월")}</span>
                <span className="text-2xl leading-7">{date.date()}</span>
              </time>
              <div>
                <p className="text-xs font-medium text-[#627469]">{date.day() === 0 ? "주일" : "수요일"}</p>
                <h3 className="text-lg font-bold">{name}</h3>
              </div>
            </div>
            <p className="flex items-center gap-2 text-sm text-[#516259]">
              <Clock size={15} aria-hidden />{date.format("M월 D일")} 오후 {date.format("h:mm")}
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm text-[#516259]">
              <MapPin size={15} aria-hidden />{location}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default WeeklySection
