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
  const arrow = "flex size-11 shrink-0 items-center justify-center rounded-full border-0 bg-white p-0 text-[#593b80] enabled:hover:bg-[#faf7ff] disabled:opacity-40"

  return (
    <div className="rounded-[22px] bg-[#f1ecfb] px-3 py-4 text-[#593b80]">
      <div className="flex items-center justify-between">
        <button aria-label="이전 주" data-html2canvas-ignore disabled={disabled} onClick={onPrevWeek} className={arrow}>
          <ChevronLeft size={21} />
        </button>
        <time dateTime={currentSunday.format("YYYY-MM-DD")} aria-live="polite" className="mx-auto text-center">
          <span className="block text-xs font-medium text-[#694891]">{currentSunday.year()}년</span>
          <span className="block text-2xl font-bold tracking-tight">{currentSunday.format("M월 D일")} 주일</span>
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
          className="mx-auto mt-2 block min-h-11 rounded-full border-0 bg-white px-5 py-2 text-sm font-semibold text-[#593b80]"
        >
          이번 주
        </button>
      )}
    </div>
  )
}
