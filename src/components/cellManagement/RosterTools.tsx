import { useState } from "react"
import {
  ArrowDown, ArrowUp, ArrowUpNarrowWide, Check, ChevronDown, CircleUserRound, Folder,
  Grid2x2, IdCard, ListFilter, Search, SlidersHorizontal, Users, X,
} from "lucide-react"
import type { McyMember } from "../../types/McyMember"
import { defaultSort, rosterFilters, type FilterType, type RosterSort } from "../../hooks/useCellManagement"
import RosterDialog from "./RosterDialog"

interface Props {
  cells: McyMember[]
  selectedCell: string
  onSelectCell: (cell: string) => void
  activeFilter: FilterType
  onFilter: (value: FilterType) => void
  query: string
  onQuery: (value: string) => void
  sort: RosterSort
  onSort: (value: RosterSort) => void
}

const options = [
  { by: "편성 순서", icon: ListFilter },
  { by: "셀 이름", icon: Folder },
  { by: "셀원 수", icon: Users },
  { by: "셀원 이름", icon: IdCard },
] as const

const tool = "relative flex size-11 shrink-0 items-center justify-center rounded-xl border border-solid border-[#ebebee] bg-white p-0 text-[#313338] shadow-[0_1px_2px_#0000000d] hover:bg-[#f7f8fa]"
const choice = "flex min-h-14 items-center gap-3 border-0 bg-transparent px-1 py-2 text-left text-base text-[#292b30] hover:bg-[#f7f8fa]"
const badge = "absolute -right-0.5 -top-1.5 flex size-[18px] items-center justify-center rounded-md bg-[#e4edff] text-xs font-semibold text-[#1954a9]"

const RosterTools = ({ cells, selectedCell, onSelectCell, activeFilter, onFilter, query, onQuery, sort, onSort }: Props) => {
  const [sheet, setSheet] = useState<"cells" | "roles" | "sort" | null>(null)
  const [showSearch, setShowSearch] = useState(false)
  const [draft, setDraft] = useState(sort)
  const close = () => setSheet(null)
  const searching = showSearch || Boolean(query)
  const closeSearch = () => {
    onQuery("")
    setShowSearch(false)
  }
  const sorted = sort.by !== defaultSort.by || sort.descending !== defaultSort.descending

  return (
    <div className="sticky top-16 z-30 bg-white px-4 py-3">
      <div className="flex items-center gap-1.5">
        <button
          aria-label={`셀 선택: ${selectedCell || "전체 셀"}`}
          aria-haspopup="dialog"
          onClick={() => setSheet("cells")}
          className="mr-auto flex min-h-11 min-w-0 items-center gap-2 rounded-xl border border-solid border-[#e7e8eb] bg-white px-3 py-1 text-sm font-semibold text-[#232426] shadow-[0_1px_2px_#0000000d]"
        >
          <Grid2x2 size={19} strokeWidth={3} className="shrink-0 text-[#09ae78]" />
          <span className="truncate">{selectedCell || "전체 셀"}</span>
          <ChevronDown size={15} className="shrink-0" />
        </button>
        <button className={tool} aria-label="검색" aria-expanded={searching} onClick={searching ? closeSearch : () => setShowSearch(true)}>
          <Search size={19} />
        </button>
        <button className={tool} aria-label="역할 필터" aria-haspopup="dialog" onClick={() => setSheet("roles")}>
          <SlidersHorizontal size={19} />
          {activeFilter !== "전체" && <span className={badge}>1</span>}
        </button>
        <button className={tool} aria-label="정렬" aria-haspopup="dialog" onClick={() => {
          setDraft(sort)
          setSheet("sort")
        }}>
          <ArrowUpNarrowWide size={21} />
          {sorted && <span className={badge}>1</span>}
        </button>
      </div>
      {searching && (
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#f3f4f6] pl-3 text-[#666970]">
          <Search size={18} />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={event => onQuery(event.target.value)}
            onKeyDown={event => {
              if (event.key === "Escape") closeSearch()
            }}
            aria-label="셀 이름 또는 셀원 이름 검색"
            placeholder="셀 이름 또는 셀원 이름 검색"
            className="h-11 min-w-0 flex-1 border-0 bg-transparent p-0 text-base text-mcy-ink"
          />
          <button aria-label="검색 닫기" className="flex size-11 items-center justify-center border-0 bg-transparent p-0 text-[#575961]" onClick={closeSearch}><X size={17} /></button>
        </div>
      )}
      {(sorted || activeFilter !== "전체") && (
        <div className="mt-2 flex flex-wrap gap-2">
          {activeFilter !== "전체" && (
            <button aria-label={`${activeFilter} 역할 필터 해제`} onClick={() => onFilter("전체")} className="flex items-center gap-2 rounded-lg border-0 bg-[#e9f6eb] px-3 py-2 text-sm text-[#206748]">
              {activeFilter}<X size={14} />
            </button>
          )}
          {sorted && (
            <button aria-label={`${sort.by} ${sort.descending ? "내림차순" : "오름차순"} 정렬 해제`} onClick={() => onSort(defaultSort)} className="flex items-center gap-1.5 rounded-lg border-0 bg-[#e6eeff] px-3 py-2 text-sm text-[#194f9b]">
              {sort.descending ? <ArrowDown size={14} /> : <ArrowUp size={14} />}{sort.by}<X size={14} />
            </button>
          )}
        </div>
      )}
      {sheet === "cells" && (
        <RosterDialog title="셀 선택" description="확인할 셀을 선택해주세요." onClose={close}>
          <div className="grid">
            {["", ...cells.map(item => item.cell)].map(name => (
              <button key={name} className={choice} aria-pressed={selectedCell === name} onClick={() => {
                onSelectCell(name)
                close()
              }}>
                <Grid2x2 size={18} className="shrink-0 text-[#0ba879]" />
                <span className="break-all">{name || "전체 셀"}</span>
                {selectedCell === name && <Check size={19} className="ml-auto shrink-0 text-[#286ef1]" />}
              </button>
            ))}
          </div>
        </RosterDialog>
      )}
      {sheet === "roles" && (
        <RosterDialog title="역할 필터" description="명단에 표시할 역할을 선택해주세요." onClose={close}>
          <div className="grid">
            {rosterFilters.map(filter => (
              <button key={filter} className={choice} aria-pressed={activeFilter === filter} onClick={() => {
                onFilter(filter)
                close()
              }}>
                <CircleUserRound size={19} />{filter}
                {activeFilter === filter && <Check size={19} className="ml-auto text-[#286ef1]" />}
              </button>
            ))}
          </div>
        </RosterDialog>
      )}
      {sheet === "sort" && (
        <RosterDialog title="정렬" description="셀원 이름은 각 셀 안에서 정렬합니다." onClose={close} onApply={() => {
          onSort(draft)
          close()
        }}>
          <div role="group" aria-label="정렬 방향" className="grid grid-cols-2 rounded-xl bg-[#f3f4f5] p-1">
            {[false, true].map(descending => (
              <button
                key={String(descending)}
                aria-pressed={draft.descending === descending}
                className="flex min-h-10 items-center justify-center gap-1 rounded-lg border-0 bg-transparent px-0 text-sm font-semibold text-[#232529] aria-pressed:bg-white aria-pressed:shadow-sm"
                onClick={() => setDraft({ ...draft, descending })}
              >
                {descending ? <ArrowDown size={16} /> : <ArrowUp size={16} />}
                {descending ? "내림차순" : "오름차순"}
              </button>
            ))}
          </div>
          <div role="group" aria-label="정렬 기준" className="grid">
            <p className="mb-1 text-sm font-medium text-[#6a6c72]">정렬 기준</p>
            {options.map(({ by, icon: Icon }) => (
              <button key={by} className={choice} aria-pressed={by === draft.by} onClick={() => setDraft({ ...draft, by })}>
                <Icon size={19} strokeWidth={1.7} />{by}
                {by === draft.by && <Check size={19} className="ml-auto rounded-full bg-[#286ef1] p-0.5 text-white" />}
              </button>
            ))}
          </div>
        </RosterDialog>
      )}
    </div>
  )
}

export default RosterTools
