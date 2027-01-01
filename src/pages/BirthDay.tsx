import Layout from "../components/Layout/Layout"
import BirthDayBanner from "../components/BirthDay/BirthDayBanner"
import MonthChips from "../components/BirthDay/MonthChips"
import BirthDayCard from "../components/BirthDay/BirthDayCard"
import useBirthDay from "../hooks/useBirthDay"

const BirthDay = () => {
  const { selectedMonth, currentMonth, setMonth, selectedData, loading, failed, retry } = useBirthDay()

  return (
    <Layout
      title="생일"
      action={
        selectedMonth !== currentMonth && (
          <button onClick={() => setMonth(null)} className="min-h-11 rounded-xl border border-solid border-mcy-line bg-white px-3.5 text-sm font-semibold text-mcy-link hover:bg-mcy-selected hover:text-mcy-link">
            이번 달
          </button>
        )
      }
    >
      <div className="mt-4 flex flex-col gap-4 pb-[calc(3rem+env(safe-area-inset-bottom))]">
        <BirthDayBanner month={selectedMonth} count={loading || failed ? undefined : selectedData.length} onSelect={setMonth} />
        <MonthChips selectedMonth={selectedMonth} onSelect={setMonth} />
        {loading ? (
          <p role="status" className="py-10 text-center text-mcy-muted">생일 명단을 불러오는 중이에요.</p>
        ) : failed ? (
          <div role="alert" className="py-10 text-center">
            생일 명단을 불러오지 못했어요.
            <button onClick={retry} className="mx-auto mt-4 block rounded-xl border-0 bg-mcy-blue px-5 py-3 font-semibold text-white">다시 시도</button>
          </div>
        ) : selectedData.length > 0 && (
          <ul aria-label={`${selectedMonth}월 생일 명단`} className="m-0 mt-2 list-none overflow-hidden rounded-2xl border border-solid border-mcy-line bg-white p-0">
            {selectedData.map((person, index) => (
              <BirthDayCard key={`${person.day}-${person.name}-${index}`} {...person} />
            ))}
          </ul>
        )}
      </div>
    </Layout>
  )
}

export default BirthDay
