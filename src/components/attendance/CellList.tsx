import { Star } from "lucide-react"
import type { CellData } from "../../types/CheckedMember"

const accents = [
  "bg-mcy-selected text-mcy-link",
  "bg-[#f1ecfb] text-[#694891]",
  "bg-[#e7f4f7] text-[#176875]",
  "bg-[#fff0df] text-[#935520]",
  "bg-[#fbe8e9] text-[#92474b]",
]

export const CellList = ({ cellData }: { cellData: CellData[] }) => (
  <section aria-labelledby="cell-summary">
    <h2 id="cell-summary" className="mb-3 text-xl font-bold">
      셀별 출석 <span className="text-base text-mcy-muted">{cellData.length}</span>
    </h2>
    <div className="grid gap-3">
      {cellData.map(({ cell, checkedMember }, index) => {
        const leader = cell.endsWith(" 셀") ? cell.slice(0, -2) : null
        const accent = accents[index % accents.length]
        return (
          <article key={cell + index} className="rounded-2xl border border-solid border-mcy-line bg-white p-4">
            <div className="flex items-center gap-3">
              <span aria-hidden className={`flex size-9 shrink-0 items-center justify-center rounded-[10px] font-bold ${accent}`}>
                {leader?.[0] ?? "+"}
              </span>
              <h3 className="break-all text-base font-bold">{cell}</h3>
              <span className="ml-auto shrink-0 text-sm font-semibold text-mcy-link">{checkedMember.length}명</span>
            </div>
            <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
              {checkedMember.map((name, i) => (
                <li key={i} className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium break-all ${name === leader ? accent : "bg-mcy-soft text-[#474950]"}`}>
                  {name === leader && <Star size={13} fill="currentColor" aria-label="셀장" />}
                  {name}
                </li>
              ))}
            </ul>
          </article>
        )
      })}
    </div>
  </section>
)
