import { displayName } from "../utils/cellRoster"
import dayjs from "dayjs"
import { hasAdminSession } from "../api/mcyMasterIdApi"
import { Navigate } from "react-router-dom"
import Layout from "../components/Layout/Layout"
import { ArrowRight, Plus, Search, UserPlus } from "lucide-react"
import useCellManagement, { type FilterType } from "../hooks/useCellManagement"
import PAGE_PATH from "../constants/path"
import CellManagementStats from "../components/cellManagement/CellManagementStats"
import CellCard from "../components/cellManagement/CellCard"
import MemberRow from "../components/cellManagement/MemberRow"
import AddCellDialog from "../components/cellManagement/AddCellDialog"
import MemberDialog from "../components/cellManagement/MemberDialog"
import EditCellDialog from "../components/cellManagement/EditCellDialog"
import MoveMembersDialog from "../components/cellManagement/MoveMembersDialog"

const CellManagement = () => hasAdminSession() ? <RosterPage /> : <Navigate to={PAGE_PATH.MAIN} replace />

const filters: FilterType[] = ["전체", "사역자", "군인", "임원 & 리더"]

const RosterPage = () => {
  const year = dayjs().year()
  const {
    cells,
    filteredCells, filtering, resetFilters,
    activeFilter,
    setActiveFilter,
    expandedCells, allExpanded, toggleAllCells,
    addCellOpen, setAddCellOpen,
    addMemberOpen, setAddMemberOpen,
    editTarget, setEditTarget,
    editCellTarget, setEditCellTarget,
    moveOpen, setMoveOpen,
    checkedMembers,
    totalChecked,
    fetchCells,
    toggleCell,
    toggleMemberCheck,
    clearChecked,
    status, query, setQuery, save,
  } = useCellManagement()

  const visibleCount = filteredCells.reduce((sum, item) => sum + item.visibleMembers.length, 0)
  const action = "flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-solid px-3 py-2 text-sm font-semibold disabled:opacity-45"

  return (
    <Layout>
      <main className="min-h-[calc(100dvh-4rem)] bg-[#edf3ee] text-[#15261e]">
        <div className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-2xl flex-col gap-4 bg-[#fafbf8] px-5 pt-6 pb-[calc(8rem+env(safe-area-inset-bottom))] tracking-tight">
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
            <h1 className="text-[clamp(1.55rem,7vw,1.875rem)] font-extrabold">셀·셀원 관리</h1>
            <span className="rounded-full bg-[#f1ecfb] px-3 py-1.5 text-sm font-semibold text-[#65458b]">{year}년 편성</span>
          </div>
          {status === "loading" && <p role="status" className="py-10 text-center">명단을 불러오는 중이에요.</p>}
          {status === "error" && (
            <div role="alert" className="py-10 text-center">
              명단을 불러오지 못했어요.
              <button onClick={fetchCells} className="mx-auto mt-4 block rounded-full border-0 bg-[#194833] px-5 py-3 text-white">다시 시도</button>
            </div>
          )}
          {status === "ready" && (
            <>
              <CellManagementStats cells={cells} />
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  className={`${action} border-[#194833] bg-[#194833] text-white`}
                  disabled={!cells.length}
                  onClick={() => setAddMemberOpen(true)}
                >
                  <UserPlus size={18} />셀원 추가
                </button>
                <button className={`${action} border-[#cedfd1] bg-white text-[#194833]`} onClick={() => setAddCellOpen(true)}>
                  <Plus size={18} />셀 추가
                </button>
              </div>
              {!cells.length ? (
                <p className="py-10 text-center text-[#506658]">먼저 셀을 추가해주세요.</p>
              ) : (
                <>
                  <div className="relative mt-1">
                    <Search aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-[#587062]" size={19} />
                    <input
                      type="search"
                      aria-label="셀 이름 또는 셀원 이름 검색"
                      placeholder="셀 이름 또는 셀원 이름 검색"
                      value={query}
                      onChange={event => setQuery(event.target.value)}
                      className="h-12 w-full rounded-2xl border border-solid border-[#e2ebe1] bg-[#eef4ed] pl-11 pr-3 text-base text-[#194833] placeholder:text-[#56685c] focus:outline-[#194833]"
                    />
                  </div>
                  <div role="group" aria-label="역할 필터" className="grid grid-cols-[1fr_1.1fr_1fr_1.65fr] gap-1.5">
                    {filters.map(filter => (
                      <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        aria-pressed={activeFilter === filter}
                        className="min-h-11 rounded-full border-0 bg-[#edf3ee] p-0 text-sm font-semibold text-[#43584b] aria-pressed:bg-[#194833] aria-pressed:text-white"
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                  <section aria-labelledby="cell-list">
                    <div className="mb-2 flex min-h-11 items-center justify-between">
                      <h2 id="cell-list" className="text-xl font-bold">
                        {filtering ? "검색 결과" : "셀 목록"}{" "}
                        <span aria-live="polite" className="text-base text-[#576e60]">{filtering ? `${visibleCount}명` : cells.length}</span>
                      </h2>
                      <button
                        className="min-h-11 border-0 bg-transparent px-1 text-sm font-semibold text-[#28553d]"
                        onClick={filtering ? resetFilters : toggleAllCells}
                      >
                        {filtering ? "조건 초기화" : allExpanded ? "모두 접기" : "모두 펼치기"}
                      </button>
                    </div>
                    {!filteredCells.length && <p role="status" className="py-8 text-center text-[#52695a]">조건에 맞는 셀원이 없어요.</p>}
                    <div className="grid gap-3">
                      {filteredCells.map(({ cell, index, visibleMembers }) => (
                        <CellCard
                          key={cell.cell}
                          cell={cell}
                          index={index}
                          isExpanded={expandedCells.has(cell.cell)}
                          filtering={filtering}
                          visibleCount={visibleMembers.length}
                          selectedCount={checkedMembers.get(cell.cell)?.size ?? 0}
                          onToggle={() => toggleCell(cell.cell)}
                          onSettingsClick={() => setEditCellTarget(cell)}
                        >
                          {visibleMembers.map(member => (
                            <MemberRow
                              key={member.id}
                              label={displayName(cell.members, member)}
                              member={member}
                              checked={checkedMembers.get(cell.cell)?.has(member.id)}
                              onCheck={() => toggleMemberCheck(cell.cell, member.id)}
                              onEditClick={() => setEditTarget({ cellName: cell.cell, member })}
                            />
                          ))}
                        </CellCard>
                      ))}
                    </div>
                  </section>
                </>
              )}
            </>
          )}
        </div>
      </main>

      {totalChecked > 0 && (
        <div className="fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto flex w-[calc(100%-2rem)] max-w-lg items-center gap-2 rounded-3xl border border-solid border-[#dce6dd] bg-white p-3 shadow-[0_4px_22px_#193d2921]">
          <strong role="status" className="mr-auto pl-1 text-[#194833]">{totalChecked}명 선택</strong>
          <button className="min-h-11 rounded-2xl border-0 bg-[#edf3ee] px-3 text-sm font-semibold text-[#385543]" onClick={clearChecked}>
            취소
          </button>
          <button className="flex min-h-11 items-center gap-1.5 rounded-2xl border-0 bg-[#194833] px-4 text-sm font-bold text-white" onClick={() => setMoveOpen(true)}>
            이동하기 <ArrowRight size={17} />
          </button>
        </div>
      )}

      <AddCellDialog
        open={addCellOpen}
        onClose={() => setAddCellOpen(false)}
        cells={cells}
        onSave={save}
      />
      {(addMemberOpen || editTarget) && (
        <MemberDialog
          target={editTarget}
          onClose={() => {
            setAddMemberOpen(false)
            setEditTarget(null)
          }}
          cells={cells}
          onSave={save}
        />
      )}
      <EditCellDialog
        open={!!editCellTarget}
        onClose={() => setEditCellTarget(null)}
        cell={editCellTarget}
        cells={cells}
        onSave={save}
      />
      {moveOpen && (
        <MoveMembersDialog
          onClose={() => setMoveOpen(false)}
          checkedMembers={checkedMembers}
          cells={cells}
          onSave={save}
        />
      )}
    </Layout>
  )
}

export default CellManagement
