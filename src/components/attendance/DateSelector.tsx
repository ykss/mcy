import { ChevronLeft, ChevronRight } from "lucide-react"
import dayjs from "dayjs"

interface DateSelectorProps {
  currentSunday: dayjs.Dayjs
  onThisWeek: () => void
  onPrevWeek: () => void
  onNextWeek: () => void
  disabled?: boolean
  canGoNext?: boolean
}

export const DateSelector = ({ currentSunday, onPrevWeek, onNextWeek, onThisWeek, disabled, canGoNext = true }: DateSelectorProps) => {
  const arrow = "flex size-11 shrink-0 items-center justify-center rounded-xl border border-solid border-mcy-line bg-white p-0 text-mcy-link enabled:hover:bg-mcy-selected disabled:opacity-40"

  return (
    <div className="rounded-2xl border border-solid border-mcy-line bg-white px-3 py-4 text-mcy-ink">
      <div className="flex items-center justify-between">
        <button aria-label="이전 주" data-html2canvas-ignore disabled={disabled} onClick={onPrevWeek} className={arrow}>
          <ChevronLeft size={21} />
        </button>
        <time dateTime={currentSunday.format("YYYY-MM-DD")} aria-live="polite" className="mx-auto text-center">
          <span className="mb-0.5 block text-sm font-medium text-mcy-muted">{currentSunday.year()}년</span>
          <span className="block text-[22px] font-bold tracking-tight min-[375px]:text-2xl">{currentSunday.format("M월 D일")} 주일</span>
        </time>
        <button aria-label="다음 주" data-html2canvas-ignore disabled={disabled || !canGoNext} onClick={onNextWeek} className={arrow}>
          <ChevronRight size={21} />
        </button>
      </div>
      {!currentSunday.isSame(dayjs().day(0), "day") && (
        <button
          data-html2canvas-ignore
          disabled={disabled}
          onClick={onThisWeek}
          className="mx-auto mt-2 block min-h-11 rounded-xl border-0 bg-mcy-selected px-5 py-2 text-sm font-semibold text-mcy-link"
        >
          이번 주
        </button>
      )}
    </div>
  )
}
