import { Clock, MapPin } from "lucide-react"
import { useUpcomingMeetings } from "../../hooks/useUpcomingMeetings"

const WeeklySection = () => {
  const meetings = useUpcomingMeetings()

  return (
    <section aria-labelledby="meetings">
      <h2 id="meetings" className="mb-3 text-xl font-semibold">
        다가오는 만남 <span className="ml-0.5 text-sm font-medium text-[#75777b]">{meetings.length}</span>
      </h2>
      <ul className="my-0 -mx-5 list-none flex snap-x gap-3 overflow-x-auto px-5 pb-3 scroll-px-5 [scrollbar-width:none] min-[768px]:mx-0 min-[768px]:grid min-[768px]:grid-cols-3 min-[768px]:px-0">
        {meetings.map(({ name, location, date, color }) => (
          <li key={name} className="w-[80%] shrink-0 snap-start rounded-[16px] border border-solid border-[#e9eaed] bg-white p-4 shadow-[0_2px_4px_#17191d06] min-[768px]:w-auto">
            <div className="mb-3 flex items-center gap-3">
              <time dateTime={date.format("YYYY-MM-DDTHH:mmZ")} className={`flex w-[52px] shrink-0 flex-col items-center rounded-xl py-2 font-bold ${color}`}>
                <span className="text-xs">{date.format("M월")}</span>
                <span className="text-2xl leading-7">{date.date()}</span>
              </time>
              <div>
                <p className="text-xs font-medium text-[#6b6e75]">{date.day() === 0 ? "주일" : "수요일"}</p>
                <h3 className="text-lg font-semibold">{name}</h3>
              </div>
            </div>
            <p className="flex items-center gap-2 text-sm text-[#55585e]">
              <Clock size={15} className="text-[#72757d]" aria-hidden />{date.format("M월 D일")} 오후 {date.format("h:mm")}
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm text-[#55585e]">
              <MapPin size={15} className="text-[#72757d]" aria-hidden />{location}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default WeeklySection
