import { useAdminSession } from "../hooks/useAdminSession"
import { displayName } from "../utils/cellRoster"
import { useState } from "react"
import dayjs from "dayjs"
import { Navigate } from "react-router-dom"
import Layout from "../components/Layout/Layout"
import { ArrowRight, ChevronRight, ContactRound, FolderPlus, Plus, Tag, UserPlus } from "lucide-react"
import RosterDialog from "../components/cellManagement/RosterDialog"
import RosterTools from "../components/cellManagement/RosterTools"
import useCellManagement from "../hooks/useCellManagement"
import PAGE_PATH from "../constants/path"
import CellManagementStats from "../components/cellManagement/CellManagementStats"
import CellCard from "../components/cellManagement/CellCard"
import MemberRow from "../components/cellManagement/MemberRow"
import AddCellDialog from "../components/cellManagement/AddCellDialog"
import MemberDialog from "../components/cellManagement/MemberDialog"
import EditCellDialog from "../components/cellManagement/EditCellDialog"
import MoveMembersDialog from "../components/cellManagement/MoveMembersDialog"

const CellManagement = () => useAdminSession() ? <RosterPage /> : <Navigate to={PAGE_PATH.MAIN} replace />

const RosterPage = () => {
  const [addOpen, setAddOpen] = useState(false)
  const {
    cells,
    filteredCells, filtering, resetFilters,
    selectedCell, setSelectedCell, sort, setSort,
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

  return (
    <Layout title="셀·셀원 관리">
      <main className="min-h-[calc(100dvh-4rem)] bg-mcy-canvas text-[#232427]">
        <div className="mx-auto min-h-[calc(100dvh-4rem)] max-w-3xl bg-white pb-[calc(7rem+env(safe-area-inset-bottom))] tracking-tight">
          {status === "loading" && <p role="status" className="py-12 text-center">명단을 불러오는 중이에요.</p>}
          {status === "error" && (
            <div role="alert" className="py-12 text-center">
              명단을 불러오지 못했어요.
              <button onClick={fetchCells} className="mx-auto mt-4 block rounded-xl border-0 bg-[#286df0] px-5 py-3 text-white">다시 시도</button>
            </div>
          )}
          {status === "ready" && (
            <>
              <div className="flex items-center justify-between bg-mcy-paper px-4 pb-2 pt-4 text-sm font-medium text-[#6b6d72]">
                <h2 className="text-sm font-medium">{dayjs().year()}년 편성</h2>
                {cells.length > 0 && (
                  <button
                    onClick={filtering ? resetFilters : toggleAllCells}
                    className="min-h-9 border-0 bg-transparent p-0 text-sm font-medium text-[#245bb9]"
                  >
                    {filtering ? "조건 초기화" : allExpanded ? "모두 접기" : "모두 펼치기"}
                  </button>
                )}
              </div>
              <CellManagementStats cells={cells} />
              {!cells.length ? (
                <div className="py-14 text-center">
                  <p className="mb-4 text-[#61636a]">먼저 셀을 추가해주세요.</p>
                  <button className="rounded-xl border-0 bg-[#286df0] px-5 py-3 font-semibold text-white" onClick={() => setAddCellOpen(true)}>셀 추가</button>
                </div>
              ) : (
                <>
                  <RosterTools
                    cells={cells}
                    selectedCell={selectedCell}
                    onSelectCell={setSelectedCell}
                    query={query}
                    onQuery={setQuery}
                    activeFilter={activeFilter}
                    onFilter={setActiveFilter}
                    sort={sort}
                    onSort={setSort}
                  />
                  <section aria-label="셀 목록">
                    <div className="grid grid-cols-[46%_54%] border-0 border-y border-solid border-[#e8e9eb] text-sm font-medium text-[#595c62]">
                      <h2 className="flex min-h-11 items-center gap-2 px-4 text-sm font-medium">
                        <ContactRound size={17} className="text-[#286df0]" />셀원 이름
                      </h2>
                      <h2 className="flex min-h-11 items-center gap-2 border-0 border-l border-solid border-[#e8e9eb] px-3 text-sm font-medium">
                        <Tag size={16} />역할 · 직책
                      </h2>
                    </div>
                    {!filteredCells.length && (
                      <div role="status" className="py-10 text-center text-[#676a70]">
                        조건에 맞는 셀원이 없어요.
                        <button className="mx-auto mt-2 block min-h-11 border-0 bg-transparent font-semibold text-[#2964cb]" onClick={resetFilters}>조건 초기화</button>
                      </div>
                    )}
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
                    <p aria-live="polite" className="flex items-center gap-1 border-0 border-b border-solid border-[#eeeff1] px-4 py-3 text-sm text-[#70737a]">
                      {filtering ? "검색 결과" : "전체"} <strong className="text-[#2c2d32]">{visibleCount}명</strong>
                    </p>
                  </section>
                </>
              )}
            </>
          )}
        </div>
      </main>

      {status === "ready" && totalChecked === 0 && cells.length > 0 && (
        <button
          aria-label="추가"
          aria-haspopup="dialog"
          onClick={() => setAddOpen(true)}
          className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-[max(1.25rem,calc(50%-22rem))] z-40 flex size-14 items-center justify-center rounded-full border-0 bg-[#286df0] p-0 text-white shadow-[0_4px_14px_#1a58cc30] hover:bg-[#185bd4]"
        >
          <Plus size={25} />
        </button>
      )}
      {addOpen && (
        <RosterDialog title="추가" description="추가할 항목을 선택해주세요." onClose={() => setAddOpen(false)}>
          <div className="grid">
            <button className="flex min-h-14 items-center gap-3 border-0 bg-transparent p-0 text-[#232529]" onClick={() => {
              setAddOpen(false)
              setAddMemberOpen(true)
            }}>
              <UserPlus size={20} className="text-[#286df0]" />셀원 추가<ChevronRight size={18} className="ml-auto" />
            </button>
            <button className="flex min-h-14 items-center gap-3 border-0 border-t border-solid border-[#ededf0] bg-transparent p-0 text-[#232529]" onClick={() => {
              setAddOpen(false)
              setAddCellOpen(true)
            }}>
              <FolderPlus size={20} className="text-[#08a578]" />셀 추가<ChevronRight size={18} className="ml-auto" />
            </button>
          </div>
        </RosterDialog>
      )}
      {totalChecked > 0 && (
        <div className="fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto flex w-[calc(100%-2rem)] max-w-lg items-center gap-2 rounded-2xl border border-solid border-[#e6e7ea] bg-white p-3 shadow-[0_4px_22px_#193d2921]">
          <strong role="status" className="mr-auto pl-1 text-mcy-ink">{totalChecked}명 선택</strong>
          <button className="min-h-11 rounded-2xl border-0 bg-[#f1f2f4] px-3 text-sm font-semibold text-[#52545a]" onClick={clearChecked}>
            취소
          </button>
          <button className="flex min-h-11 items-center gap-1.5 rounded-2xl border-0 bg-[#286df0] px-4 text-sm font-bold text-white" onClick={() => setMoveOpen(true)}>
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
          initialCell={selectedCell}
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
          onAddCell={() => {
            setMoveOpen(false)
            setAddCellOpen(true)
          }}
          checkedMembers={checkedMembers}
          cells={cells}
          onSave={save}
        />
      )}
    </Layout>
  )
}

export default CellManagement
