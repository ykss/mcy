import { ChevronLeft, ChevronRight, RefreshCw } from "lucide-react"
import Layout from "../components/Layout/Layout"
import { useAnnualAttendance } from "../hooks/useAnnualAttendance"

const percent = (value: number | null) => value === null ? "—" : `${value.toFixed(1)}%`

const AnnualAttendance = () => {
  const { year, stats, selected, failed, setMonth, previous, next, first, latest, retry, beforeStart } = useAnnualAttendance()
  const month = stats?.months[selected]

  return (
    <Layout>
      <main className="mx-auto min-h-full max-w-3xl bg-[#FFFCF6] px-5 pb-16 pt-5 text-[#2C2722] tabular-nums">
        <header className="mb-5 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">연간 출석률</h1>
          <div className="flex items-center gap-1">
            <button aria-label="이전 연도" disabled={first} className="p-2.5 disabled:opacity-25" onClick={previous}>
              <ChevronLeft size={19} />
            </button>
            <strong className="text-lg">{year}년</strong>
            <button aria-label="다음 연도" className="p-2.5 disabled:opacity-25" disabled={latest} onClick={next}>
              <ChevronRight size={19} />
            </button>
          </div>
        </header>

        {beforeStart ? (
          <section className="rounded-3xl bg-white p-7 text-center">
            <h2 className="text-lg font-bold">{year}년부터 출석률을 집계해요</h2>
            <p className="mt-2 text-sm text-gray-600">첫 주일 출석표를 저장하면 월별 출석률과 주별 인원이 표시돼요.</p>
          </section>
        ) : failed ? (
          <div role="alert" className="py-14 text-center">
            <p>연간 출석 기록을 불러오지 못했어요. 연결을 확인해주세요.</p>
            <button onClick={retry} className="mt-4 rounded-xl bg-[#5B4FCF] px-5 py-3 text-white">다시 시도</button>
          </div>
        ) : !stats || !month ? (
          <p role="status" className="py-14 text-center">출석 기록을 불러오는 중이에요.</p>
        ) : !stats.weeks.length ? (
          <div className="rounded-3xl border border-black/10 bg-white py-14 text-center">
            <p className="font-semibold">{year}년에 기록된 주일 출석표가 없어요.</p>
            <p className="mt-2 px-4 text-sm text-gray-600">주일 출석을 저장하면 월별 통계가 여기에 표시돼요.</p>
            <button onClick={retry} className="mt-3 p-2 font-semibold text-[#5B4FCF]">새로고침</button>
          </div>
        ) : (
          <>
            <section className="rounded-3xl bg-[#5B4FCF] p-5 text-white">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium">전체 셀원 출석률</h2>
                <button onClick={retry} aria-label="최신 기록 불러오기" className="rounded-full bg-white/15 p-2">
                  <RefreshCw size={16} />
                </button>
              </div>
              <p className="mt-1 text-5xl font-bold tracking-tight">{percent(stats.rate)}</p>
              <p className="mt-2 text-sm text-white/90">
                {stats.registered ? `누적 출석 ${stats.attended.toLocaleString()}명 / 누적 등록 ${stats.registered.toLocaleString()}명` : "등록 인원 확인 필요"}
              </p>
              <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/25 pt-4 text-sm">
                <div><dt>기록한 주</dt><dd className="mt-1 text-lg font-bold sm:text-xl">{stats.weeks.length}주</dd></div>
                <div><dt>평균 출석</dt><dd className="mt-1 text-lg font-bold sm:text-xl">{stats.average?.toFixed(1)}명</dd></div>
                <div><dt>기타 누계</dt><dd className="mt-1 text-lg font-bold sm:text-xl">{stats.visitors.toLocaleString()}명</dd></div>
              </dl>
            </section>

            <section className="mt-4 rounded-3xl border border-black/10 bg-white p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold">월별 출석률</h2>
                <span className="text-xs text-gray-500">월을 누르면 주별 기록이 보여요</span>
              </div>
              <div className="mt-4 grid grid-cols-6 gap-x-1 gap-y-3 sm:grid-cols-12">
                {stats.months.map((item, index) => (
                  <button
                    key={index}
                    aria-pressed={selected === index}
                    disabled={!item.weeks.length}
                    onClick={() => setMonth(index)}
                    className="flex flex-col items-center gap-1.5 rounded-xl py-2 text-xs font-semibold aria-pressed:bg-[#F1EEFF] aria-pressed:text-[#5143BA] disabled:text-gray-400"
                  >
                    <span className="text-[11px]">{percent(item.rate)}</span>
                    <span className="flex h-16 w-4 items-end overflow-hidden rounded-md bg-[#F3F1ED]">
                      <span
                        className={`w-full rounded-md ${selected === index ? "bg-[#5B4FCF]" : "bg-[#AFA4EA]"}`}
                        style={{ height: `${item.rate ?? 0}%` }}
                      />
                    </span>
                    <span>{index + 1}월</span>
                  </button>
                ))}
              </div>
              <div className="mt-5 flex items-baseline justify-between border-t border-black/10 pt-5" aria-live="polite">
                <h3 className="font-bold">{selected + 1}월 · {month.weeks.length}주</h3>
                <span className="font-bold text-[#5B4FCF]">{percent(month.rate)}</span>
              </div>
              <table className="mt-3 w-full text-right text-sm">
                <thead className="text-xs text-gray-500">
                  <tr><th className="text-left">주일</th><th>출석 / 등록</th><th>기타</th><th>출석률</th></tr>
                </thead>
                <tbody>
                  {month.weeks.map(week => (
                    <tr key={week.date} className="border-b border-black/5 last:border-0">
                      <th className="py-3 text-left font-medium">{week.date.slice(5).replace("-", ".")}</th>
                      <td>{week.memberCount} / {week.size || "—"}</td>
                      <td>{week.adultCount}명</td>
                      <td className="font-semibold">{percent(week.rate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <div className="mt-4 space-y-2 px-1 text-xs leading-5 text-gray-600">
              <p>출석률은 주일별 셀원 출석 인원 합계를 등록 인원 합계로 나눈 값이에요. 기타 인원과 기록이 없는 주는 제외해요.</p>
              {stats.excluded > 0 && <p>등록 인원을 확인할 수 없거나 출석 인원이 등록 인원보다 많은 {stats.excluded}주는 출석률 계산에서 제외했어요.</p>}
            </div>
          </>
        )}
      </main>
    </Layout>
  )
}

export default AnnualAttendance
