import { ChevronLeft, ChevronRight, RefreshCw } from "lucide-react"
import Layout from "../components/Layout/Layout"
import { useAnnualAttendance } from "../hooks/useAnnualAttendance"

const percent = (value: number | null) => value === null ? "—" : `${value.toFixed(1)}%`

const AnnualAttendance = () => {
  const { year, stats, selected, failed, setMonth, previous, next, first, latest, retry, beforeStart } = useAnnualAttendance()
  const month = stats?.months[selected]

  return (
    <Layout>
      <main className="mx-auto min-h-[calc(100dvh-4rem)] max-w-3xl bg-mcy-paper px-4 pb-16 pt-5 text-mcy-ink tabular-nums min-[480px]:px-5">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-bold tracking-tight">연간 출석률</h1>
          <div className="flex items-center gap-0.5 rounded-xl border border-solid border-mcy-line bg-white">
            <button aria-label="이전 연도" disabled={first} className="flex size-11 items-center justify-center rounded-xl border-0 bg-transparent p-0 text-mcy-link disabled:opacity-30" onClick={previous}>
              <ChevronLeft size={19} />
            </button>
            <strong className="text-base">{year}년</strong>
            <button aria-label="다음 연도" className="flex size-11 items-center justify-center rounded-xl border-0 bg-transparent p-0 text-mcy-link disabled:opacity-30" disabled={latest} onClick={next}>
              <ChevronRight size={19} />
            </button>
          </div>
        </header>

        {beforeStart ? (
          <section className="rounded-2xl border border-solid border-mcy-line bg-white p-7 text-center">
            <h2 className="text-lg font-bold">{year}년부터 출석률을 집계해요</h2>
            <p className="mt-2 text-sm text-mcy-muted">첫 주일 출석표를 저장하면 월별 출석률과 주별 인원이 표시돼요.</p>
          </section>
        ) : failed ? (
          <div role="alert" className="py-14 text-center">
            <p>연간 출석 기록을 불러오지 못했어요. 연결을 확인해주세요.</p>
            <button onClick={retry} className="mt-4 rounded-xl border-0 bg-mcy-blue px-5 py-3 text-white">다시 시도</button>
          </div>
        ) : !stats || !month ? (
          <p role="status" className="py-14 text-center">출석 기록을 불러오는 중이에요.</p>
        ) : !stats.weeks.length ? (
          <div className="rounded-2xl border border-solid border-mcy-line bg-white py-14 text-center">
            <p className="font-semibold">{year}년에 기록된 주일 출석표가 없어요.</p>
            <p className="mt-2 px-4 text-sm text-mcy-muted">주일 출석을 저장하면 월별 통계가 여기에 표시돼요.</p>
            <button onClick={retry} className="mt-3 min-h-11 border-0 bg-transparent p-2 font-semibold text-mcy-link">새로고침</button>
          </div>
        ) : (
          <>
            <section className="rounded-2xl border border-solid border-mcy-line bg-white p-4 min-[460px]:p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium">전체 셀원 출석률</h2>
                <button onClick={retry} aria-label="최신 기록 불러오기" className="flex size-11 items-center justify-center rounded-xl border-0 bg-mcy-selected p-0 text-mcy-link">
                  <RefreshCw size={16} />
                </button>
              </div>
              <p className="mt-1 text-5xl font-bold tracking-tight text-mcy-blue">{percent(stats.rate)}</p>
              <p className="mt-2 text-sm text-mcy-muted">
                {stats.registered ? `누적 출석 ${stats.attended.toLocaleString()}명 / 누적 등록 ${stats.registered.toLocaleString()}명` : "등록 인원 확인 필요"}
              </p>
              <dl className="m-0 mt-5 grid grid-cols-3 gap-2 border-0 border-t border-solid border-mcy-line pt-4 text-sm">
                <div><dt>기록한 주</dt><dd className="m-0 mt-1 break-all text-base font-bold min-[420px]:text-xl">{stats.weeks.length}주</dd></div>
                <div><dt>평균 출석</dt><dd className="m-0 mt-1 break-all text-base font-bold min-[420px]:text-xl">{stats.average?.toFixed(1)}명</dd></div>
                <div><dt>기타 누계</dt><dd className="m-0 mt-1 break-all text-base font-bold min-[420px]:text-xl">{stats.visitors.toLocaleString()}명</dd></div>
              </dl>
            </section>

            <section className="mt-4 rounded-2xl border border-solid border-mcy-line bg-white p-4 min-[640px]:p-6">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <h2 className="text-base font-bold">월별 출석률</h2>
                <span className="text-xs text-mcy-muted">월을 누르면 주별 기록이 보여요</span>
              </div>
              <div className="mt-4 grid grid-cols-6 gap-x-0.5 gap-y-3 min-[390px]:gap-x-1 min-[680px]:grid-cols-12">
                {stats.months.map((item, index) => (
                  <button
                    key={index}
                    aria-pressed={selected === index}
                    disabled={!item.weeks.length}
                    onClick={() => setMonth(index)}
                    className="flex flex-col items-center gap-1.5 min-w-0 rounded-xl border-0 bg-transparent px-0 py-2 text-xs font-semibold text-[#4e5057] aria-pressed:bg-mcy-selected aria-pressed:text-mcy-link disabled:text-[#767980]"
                  >
                    <span className="text-[11px] min-[420px]:text-xs">{percent(item.rate)}</span>
                    <span className="flex h-16 w-4 items-end overflow-hidden rounded-md bg-mcy-soft">
                      <span
                        className={`w-full rounded-md ${selected === index ? "bg-mcy-blue" : "bg-[#9dbbf4]"}`}
                        style={{ height: `${item.rate ?? 0}%` }}
                      />
                    </span>
                    <span>{index + 1}월</span>
                  </button>
                ))}
              </div>
              <div className="mt-5 flex items-baseline justify-between border-0 border-t border-solid border-mcy-line pt-5" aria-live="polite">
                <h3 className="font-bold">{selected + 1}월 · {month.weeks.length}주</h3>
                <span className="font-bold text-mcy-link">{percent(month.rate)}</span>
              </div>
              <table className="mt-3 w-full border-collapse text-right text-[13px] min-[375px]:text-sm">
                <thead className="bg-mcy-soft text-xs text-[#53565e] [&_th]:px-1 [&_th]:py-2.5">
                  <tr><th className="text-left">주일</th><th>출석 / 등록</th><th>기타</th><th>출석률</th></tr>
                </thead>
                <tbody className="[&_td]:px-1 [&_th]:px-1">
                  {month.weeks.map(week => (
                    <tr key={week.date} className="border-0 border-b border-solid border-mcy-line last:border-0">
                      <th className="py-3 text-left font-medium">{week.date.slice(5).replace("-", ".")}</th>
                      <td>{week.memberCount} / {week.size || "—"}</td>
                      <td>{week.adultCount}명</td>
                      <td className="font-semibold">{percent(week.rate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <div className="mt-4 space-y-2 px-1 text-xs leading-5 text-mcy-muted">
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
