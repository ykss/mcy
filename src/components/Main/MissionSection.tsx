import { BookOpen } from "lucide-react"

const goals = [
  { title: "예배", desc: "온전한 신앙을 회복하자", color: "border-[#e4dcfc] bg-[#f1edff] text-[#60439b]" },
  { title: "기도", desc: "상한 마음을 회복하자", color: "border-[#c6edf7] bg-[#dff6fc] text-[#135c70]" },
  { title: "교제", desc: "셀 모임으로 관계를 회복하자", color: "border-[#c8efd6] bg-[#dff8e9] text-[#186342]" },
]

const MissionSection = () => (
  <section aria-labelledby="mission" className="mt-5">
    <h2 id="mission" className="mb-3 text-xl font-semibold">오늘의 말씀</h2>
    <div className="overflow-hidden rounded-[18px] border border-solid border-[#e9eaed] bg-white">
      <div className="px-4 py-5 min-[480px]:px-5">
        <div className="mb-3 flex items-center gap-2 text-[13px] font-medium text-[#5e6067]">
          <span className="flex size-6 items-center justify-center rounded-[7px] bg-[#286df0] text-white">
            <BookOpen size={16} aria-hidden />
          </span>
          시 51:10 · 겔 23:25 · 슥 4:6
        </div>
        <p className="text-xl font-bold leading-snug text-[#242529]">
          예수그리스도의 영이 <br className="min-[768px]:hidden" />다시 살아나게 하소서
        </p>
      </div>
      <ul className="m-0 list-none p-0">
        {goals.map(goal => (
          <li key={goal.title} className="flex min-h-16 items-center gap-3 border-0 border-t border-solid border-[#eeeeef] px-4 py-2.5 min-[480px]:px-5">
            <span className={`shrink-0 rounded-lg border border-solid px-2.5 py-1 text-sm font-semibold ${goal.color}`}>
              {goal.title}
            </span>
            <p className="text-[15px] font-medium leading-snug text-[#303137]">{goal.desc}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default MissionSection
