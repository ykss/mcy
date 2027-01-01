import { Cake, ChevronLeft, ChevronRight } from "lucide-react"

interface BirthDayBannerProps {
  month: number
  count?: number
  onSelect: (month: number) => void
}

const BirthDayBanner = ({ month, count, onSelect }: BirthDayBannerProps) => {
  const arrow = "flex size-11 shrink-0 items-center justify-center rounded-xl border border-solid border-mcy-line bg-white p-0 text-mcy-link hover:bg-mcy-selected"

  return (
    <div className="flex items-center justify-between rounded-2xl border border-solid border-mcy-line bg-white px-3 py-4 text-mcy-ink">
      <button aria-label="이전 달" onClick={() => onSelect(month === 1 ? 12 : month - 1)} className={arrow}>
        <ChevronLeft size={21} />
      </button>
      <div aria-live="polite" aria-atomic="true" className="text-center">
        <h2 className="flex items-center justify-center gap-2 text-[22px] font-bold tracking-tight">
          <Cake className="text-[#bd4767]" size={22} aria-hidden />{month}월의 생일
        </h2>
        {count !== undefined && (
          <p className="mt-1 text-sm font-medium text-mcy-muted">{count ? `${count}명의 생일을 축하해요` : "등록된 생일이 없어요"}</p>
        )}
      </div>
      <button aria-label="다음 달" onClick={() => onSelect(month === 12 ? 1 : month + 1)} className={arrow}>
        <ChevronRight size={21} />
      </button>
    </div>
  )
}

export default BirthDayBanner
