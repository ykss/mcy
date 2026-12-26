const goals = [
  { title: "예배", desc: "온전한 신앙을 회복하자", color: "bg-[#f4effa] text-[#784ca0]" },
  { title: "기도", desc: "상한 마음을 회복하자", color: "bg-[#eaf6f7] text-[#137181]" },
  { title: "교제", desc: "셀 모임으로 관계를 회복하자", color: "bg-[#fff2e5] text-[#99561e]" },
]

const MissionSection = () => (
  <section aria-labelledby="mission" className="mt-6">
    <h2 id="mission" className="mb-3 text-xl font-bold">오늘의 말씀</h2>
    <div className="rounded-[20px] bg-[#eaf3e8] px-5 py-5 text-[#194833]">
      <p className="text-xl font-bold leading-snug">
        예수그리스도의 영이 <br className="min-[768px]:hidden" />다시 살아나게 하소서
      </p>
      <p className="mt-2 text-xs text-[#486650]">시 51:10 · 겔 23:25 · 슥 4:6</p>
    </div>
    <ul className="mx-0 mb-0 mt-3 list-none p-0 grid gap-2.5">
      {goals.map(goal => (
        <li key={goal.title} className="flex items-center gap-4 rounded-2xl border border-solid border-[#e5eae5] bg-white p-3.5 shadow-[0_3px_10px_#24433109]">
          <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${goal.color}`}>
            {goal.title}
          </span>
          <p className="font-semibold">{goal.desc}</p>
        </li>
      ))}
    </ul>
  </section>
)

export default MissionSection
