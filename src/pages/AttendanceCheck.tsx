import { Link } from "react-router-dom"
import { Check, ChevronRight, Minus, Plus } from "lucide-react"
import { displayName } from "../utils/cellRoster"
import useAttendanceCheck from "../hooks/useAttendanceCheck"
import Layout from "../components/Layout/Layout"
import CellPicker from "../components/attendance/CellPicker"
import { DateSelector } from "../components/attendance/DateSelector"
import PAGE_PATH from "../constants/path"

const AttendanceCheck = () => {
  const {
    currentDate, handlePrevWeek, handleNextWeek, isCurrentWeek, isFuture, handleThisWeek, cellOptions, selectedCell, handleCellChange,
    saving, disabled, loading, failed, retry, checkedItems, unmatched,
    uncheckedOnly, handleFilterChange, visibleMembers, uncheckedCount, lastChecked,
    handleCheckChange, removeRecord, handleAdultPlusMember, handleAdultMinusMember,
    attendanceMember, totalMember, adultCount,
  } = useAttendanceCheck()

  const counterButton = "flex size-11 items-center justify-center rounded-xl border-0 bg-mcy-selected p-0 text-mcy-link motion-safe:transition-transform motion-safe:enabled:active:scale-95 enabled:hover:bg-[#dce8ff] disabled:opacity-40"

  return (
    <Layout>
      <div className="min-h-[calc(100dvh-4rem)] bg-mcy-canvas text-mcy-ink">
        <main className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-3xl flex-col gap-4 bg-mcy-paper px-4 min-[480px]:px-5 pt-5 pb-[calc(11rem+env(safe-area-inset-bottom))] tracking-tight">
          <div className="flex items-center justify-between">
            <h1 className="text-[28px] font-bold tracking-tight">출석 체크</h1>
            <Link to={PAGE_PATH.ATTENDANCE_STATUS} className="flex min-h-11 items-center gap-1 rounded-xl border border-solid border-mcy-line bg-white px-3.5 text-sm font-semibold text-mcy-link hover:bg-mcy-selected hover:text-mcy-link">
              전체 현황 <ChevronRight size={17} />
            </Link>
          </div>
          <DateSelector currentSunday={currentDate} onPrevWeek={handlePrevWeek} onNextWeek={handleNextWeek} disabled={saving} onThisWeek={handleThisWeek} />
          {isFuture && (
            <p role="note" className="rounded-xl bg-mcy-selected px-4 py-3 text-sm font-medium text-mcy-link">
              미리보기예요. {currentDate.format("M월 D일")} 주일부터 출석을 체크할 수 있어요.
            </p>
          )}
          {!isCurrentWeek && !isFuture && (
            <p role="note" className="rounded-xl bg-[#fff2e5] px-4 py-3 text-sm font-medium text-[#804418]">
              이전 주 출석표예요. 변경 사항은 {currentDate.format("M월 D일")} 기록에 저장돼요.
            </p>
          )}
          {loading && <p role="status" className="py-8 text-center">출석표를 불러오는 중이에요.</p>}
          {failed && (
            <div role="alert" className="py-8 text-center">
              출석표를 불러오지 못했어요.
              <button onClick={retry} className="mx-auto mt-4 block rounded-xl border-0 bg-mcy-blue px-5 py-3 font-semibold text-white">다시 시도</button>
            </div>
          )}
          {unmatched.length > 0 && (
            <div className="rounded-2xl bg-[#fff2e5] p-4">
              <h2 className="font-semibold">현재 명단과 연결되지 않은 출석 {unmatched.length}명</h2>
              <p className="text-sm text-gray-600">전체 출석에 포함돼요. 같은 사람을 다시 체크하지 않도록 확인해주세요.</p>
              {unmatched.map(({ cell, name, rowIndex, index }) => (
                <div key={`${rowIndex}-${index}`} className="flex items-center justify-between">
                  <span>{cell} · {name}</span>
                  <button
                    disabled={disabled}
                    className="border-0 bg-transparent p-3 text-red-700 disabled:opacity-50"
                    onClick={() => {
                      if (window.confirm(`${cell} · ${name} 님의 출석을 취소할까요?`)) removeRecord(rowIndex, index)
                    }}
                  >
                    출석 취소
                  </button>
                </div>
              ))}
            </div>
          )}

          {!loading && !failed && (selectedCell ? (
            <section>
              <CellPicker
                options={cellOptions}
                value={selectedCell.cell}
                disabled={saving}
                onChange={handleCellChange}
              />
              <div role="group" aria-label="출석 필터" className="mb-4 grid grid-cols-2 gap-1 rounded-2xl bg-mcy-soft p-1">
                {[
                  { label: "전체", count: selectedCell.members.length, pending: false },
                  { label: "미체크", count: uncheckedCount, pending: true },
                ].map(({ label, count, pending }) => (
                  <button
                    key={label}
                    aria-pressed={uncheckedOnly === pending}
                    disabled={saving}
                    onClick={() => handleFilterChange(pending)}
                    className="min-h-11 rounded-[10px] border-0 bg-transparent p-1 text-sm font-semibold text-[#555860] aria-pressed:bg-white aria-pressed:text-mcy-ink aria-pressed:shadow-sm"
                  >
                    {label} {count}명
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2.5 min-[600px]:grid-cols-3">
                {visibleMembers.map(person => {
                  const checked = checkedItems.has(person.id)
                  return (
                    <button
                      key={person.id}
                      aria-pressed={checked}
                      disabled={disabled}
                      onClick={() => handleCheckChange(person)}
                      className="flex min-h-14 min-w-0 items-center gap-2 rounded-xl border border-solid border-mcy-line bg-white px-3 py-3 text-left font-semibold text-mcy-ink motion-safe:transition-[background-color,border-color,color,transform] motion-safe:duration-150 motion-safe:enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 aria-pressed:border-[#92b5fb] aria-pressed:bg-mcy-selected aria-pressed:text-[#154594]"
                    >
                      <span className={`flex size-6 shrink-0 items-center justify-center rounded-full motion-safe:transition-colors motion-safe:duration-150 ${checked ? "bg-mcy-blue text-white" : "border border-solid border-[#c2c6cd]"}`}>
                        <Check aria-hidden size={16} strokeWidth={3} className={`motion-safe:transition-transform motion-safe:duration-150 ${checked ? "scale-100" : "scale-0"}`} />
                      </span>
                      <span className="break-all">{displayName(selectedCell.members, person)}</span>
                    </button>
                  )
                })}
              </div>
              {!visibleMembers.length && (
                <p role="status" className="py-8 text-center text-mcy-muted">
                  {selectedCell.members.length ? "이 셀은 모두 출석했어요." : "등록된 셀원이 없어요."}
                </p>
              )}
            </section>
          ) : <p className="py-8 text-center">등록된 셀이 없어요.</p>)}
        </main>
        {!loading && !failed && (
          <div className="fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] mx-auto flex w-[calc(100%-2rem)] max-w-lg items-center justify-between rounded-[20px] border border-solid border-mcy-line bg-white p-3 shadow-[0_4px_20px_#141b291a] tabular-nums">
            {uncheckedOnly && selectedCell && lastChecked && (
              <div className="absolute inset-x-0 bottom-full mb-2 flex items-center justify-between gap-2 rounded-2xl bg-mcy-ink pl-4 text-sm text-white motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-150">
                <span role="status" className="truncate">{displayName(selectedCell.members, lastChecked)} 출석 완료</span>
                <button
                  disabled={disabled}
                  onClick={() => handleCheckChange(lastChecked)}
                  className="min-h-11 shrink-0 border-0 bg-transparent px-4 font-bold text-[#bbd6ff]"
                >
                  실행 취소
                </button>
              </div>
            )}
            <div className="pl-1">
              <span role="status" className="block text-xs font-semibold text-mcy-muted">{saving ? "저장 중…" : `셀원 ${attendanceMember}명`}</span>
              <strong className="text-lg text-mcy-link">총 {totalMember}명</strong>
            </div>
            <div className="flex items-center gap-2">
              <button aria-label="기타 인원 줄이기" disabled={disabled || adultCount === 0} onClick={handleAdultMinusMember} className={counterButton}>
                <Minus size={19} />
              </button>
              <div className="text-center">
                <span className="block text-xs text-mcy-muted">기타</span>
                <strong>{adultCount}명</strong>
              </div>
              <button aria-label="기타 인원 늘리기" disabled={disabled} onClick={handleAdultPlusMember} className={counterButton}>
                <Plus size={19} />
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default AttendanceCheck
