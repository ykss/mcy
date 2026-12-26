import Layout from "../components/Layout/Layout"
import BirthDayBanner from "../components/BirthDay/BirthDayBanner"
import MonthChips from "../components/BirthDay/MonthChips"
import BirthDayCard from "../components/BirthDay/BirthDayCard"
import useBirthDay from "../hooks/useBirthDay"

const BirthDay = () => {
  const { selectedMonth, currentMonth, setMonth, selectedData, loading, failed, retry } = useBirthDay()

  return (
    <Layout>
      <main className="min-h-[calc(100dvh-4rem)] bg-[#edf3ee] text-[#15261e]">
        <div className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-2xl flex-col gap-4 bg-[#fafbf8] px-5 pt-6 pb-[calc(3rem+env(safe-area-inset-bottom))] tracking-tight">
          <div className="flex min-h-11 items-center justify-between">
            <h1 className="text-3xl font-extrabold">생일</h1>
            {selectedMonth !== currentMonth && (
              <button onClick={() => setMonth(null)} className="min-h-11 rounded-full border-0 bg-[#e6f3e2] px-4 text-sm font-semibold text-[#194833]">
                이번 달
              </button>
            )}
          </div>
          <BirthDayBanner month={selectedMonth} count={loading || failed ? undefined : selectedData.length} onSelect={setMonth} />
          <MonthChips selectedMonth={selectedMonth} onSelect={setMonth} />
          {loading ? (
            <p role="status" className="py-10 text-center text-[#53665b]">생일 명단을 불러오는 중이에요.</p>
          ) : failed ? (
            <div role="alert" className="py-10 text-center">
              생일 명단을 불러오지 못했어요.
              <button onClick={retry} className="mx-auto mt-4 block rounded-full border-0 bg-[#194833] px-5 py-3 text-white">다시 시도</button>
            </div>
          ) : selectedData.length > 0 && (
            <ul aria-label={`${selectedMonth}월 생일 명단`} className="m-0 mt-2 grid list-none gap-3 p-0">
              {selectedData.map((person, index) => (
                <BirthDayCard key={`${person.day}-${person.name}-${index}`} {...person} />
              ))}
            </ul>
          )}
        </div>
      </main>
    </Layout>
  )
}

export default BirthDay
