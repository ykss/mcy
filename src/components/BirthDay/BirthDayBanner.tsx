import { Cake, ChevronLeft, ChevronRight } from "lucide-react"

interface BirthDayBannerProps {
  month: number
  count?: number
  onSelect: (month: number) => void
}

const BirthDayBanner = ({ month, count, onSelect }: BirthDayBannerProps) => {
  const arrow = "flex size-11 shrink-0 items-center justify-center rounded-full border-0 bg-white p-0 text-[#904151] hover:bg-[#fff9f8]"

  return (
    <div className="flex items-center justify-between rounded-[22px] bg-[#fbe8e9] px-3 py-4 text-[#843647]">
      <button aria-label="이전 달" onClick={() => onSelect(month === 1 ? 12 : month - 1)} className={arrow}>
        <ChevronLeft size={21} />
      </button>
      <div aria-live="polite" aria-atomic="true" className="text-center">
        <h2 className="flex items-center justify-center gap-2 text-2xl font-bold">
          <Cake size={23} aria-hidden />{month}월의 생일
        </h2>
        {count !== undefined && (
          <p className="mt-1 text-sm font-medium">{count ? `${count}명의 생일을 축하해요` : "등록된 생일이 없어요"}</p>
        )}
      </div>
      <button aria-label="다음 달" onClick={() => onSelect(month === 12 ? 1 : month + 1)} className={arrow}>
        <ChevronRight size={21} />
      </button>
    </div>
  )
}

export default BirthDayBanner
