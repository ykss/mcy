const MonthChips = ({ selectedMonth, onSelect }: { selectedMonth: number; onSelect: (month: number) => void }) => (
  <div role="group" aria-label="생일 월 선택" className="grid grid-cols-6 gap-1.5 min-[640px]:grid-cols-12">
    {Array.from({ length: 12 }, (_, index) => index + 1).map(month => (
      <button
        key={month}
        aria-pressed={month === selectedMonth}
        onClick={() => onSelect(month)}
        className="min-h-11 whitespace-nowrap rounded-2xl border-0 bg-[#edf3ee] p-0 text-sm font-semibold text-[#45594e] enabled:active:scale-95 aria-pressed:bg-[#194833] aria-pressed:text-white"
      >
        {month}월
      </button>
    ))}
  </div>
)

export default MonthChips
