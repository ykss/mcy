import { displayName } from "../utils/cellRoster"
import dayjs from "dayjs"
import { hasAdminSession } from "../api/mcyMasterIdApi"
import { Navigate } from "react-router-dom"
import Layout from "../components/Layout/Layout"
import useFadeIn from "../hooks/useFadeIn"
import useCellManagement, { FilterType } from "../hooks/useCellManagement"
import PAGE_PATH from "../constants/path"
import CellManagementStats from "../components/cellManagement/CellManagementStats"
import type { CellMember } from "../types/CellMember"
import CellCard from "../components/cellManagement/CellCard"
import MemberRow from "../components/cellManagement/MemberRow"
import AddCellDialog from "../components/cellManagement/AddCellDialog"
import AddMemberDialog from "../components/cellManagement/AddMemberDialog"
import EditMemberDialog from "../components/cellManagement/EditMemberDialog"
import EditCellDialog from "../components/cellManagement/EditCellDialog"
import MoveMembersDialog from "../components/cellManagement/MoveMembersDialog"

const CellManagement = () => hasAdminSession() ? <RosterPage /> : <Navigate to={PAGE_PATH.MAIN} replace />

const RosterPage = () => {
  const ref = useFadeIn(0)
  const year = dayjs().year()
  const {
    cells,
    filteredCells,
    activeFilter,
    setActiveFilter,
    expandedCells,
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

  const renderMember = (cellName: string, member: CellMember) => {
    const group = cells.find(c => c.cell === cellName)?.members ?? []
    const label = displayName(group, member)
    return (
      <MemberRow
        key={member.id}
        label={label}
        member={member}
        checked={checkedMembers.get(cellName)?.has(member.id)}
        onCheck={() => toggleMemberCheck(cellName, member.id)}
        onEditClick={() => setEditTarget({ cellName, member })}
      />
    )
  }

  return (
    <div className="w-full min-h-[100dvh] flex flex-col">
      <Layout>
        <section ref={ref} className="w-full flex flex-col px-5 pt-6 pb-32 gap-6">
          <div data-fade data-delay="0" className="flex items-start justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] text-gray-400 font-medium tracking-widest">
                셀 편성 · ORGANIZE
              </span>
              <h1 className="text-[28px] font-bold tracking-tight text-gray-800">셀·셀원 관리</h1>
            </div>
            <span className="mt-1 px-4 py-1.5 rounded-full bg-[#5B4FCF] text-white text-sm font-semibold">
              {year} 편성
            </span>
          </div>

          <div data-fade data-delay="100">
            <CellManagementStats cells={cells} />
          </div>

          <div data-fade data-delay="200" className="flex flex-col gap-2">
            <div className="flex gap-3">
              <button
                className="flex-1 disabled:opacity-50 bg-[#5B4FCF] text-white font-bold py-4 rounded-2xl text-[15px]"
                disabled={!cells.length}
                onClick={() => setAddMemberOpen(true)}
              >
                + 셀원 추가
              </button>
              <button
                className="flex-1 disabled:opacity-50 bg-white border border-black/10 text-gray-700 font-bold py-4 rounded-2xl text-[15px]"
                disabled={status !== "ready"}
                onClick={() => setAddCellOpen(true)}
              >
                + 셀 추가
              </button>
            </div>
            <input
              type="search"
              aria-label="셀원 이름 검색"
              placeholder="셀원 이름 검색"
              value={query}
              onChange={event => setQuery(event.target.value)}
              className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-base focus:border-[#5B4FCF]"
            />
          </div>

          <div data-fade data-delay="250" className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {(['전체', '사역자', '군인', '임원 & 리더'] as FilterType[]).map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
                  activeFilter === f
                    ? 'bg-[#5B4FCF] text-white border-[#5B4FCF]'
                    : 'bg-white text-gray-600 border-black/10'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div data-fade data-delay="300" className="flex flex-col gap-3">
            {status === "loading" && <p role="status">명단을 불러오는 중이에요.</p>}
            {status === "error" && (
              <div role="alert" className="text-center">
                명단을 불러오지 못했어요.
                <button onClick={fetchCells} className="p-3 font-bold text-[#5B4FCF]">다시 시도</button>
              </div>
            )}
            {status === "ready" && !filteredCells.length && (
              <p className="py-6 text-center text-gray-600">{cells.length ? "조건에 맞는 셀원이 없어요." : "먼저 셀을 추가해주세요."}</p>
            )}
            {activeFilter === '전체' && !query.trim()
              ? filteredCells.map((cell, index) => (
                  <CellCard
                    key={cell.cell}
                    cell={cell}
                    index={index}
                    isExpanded={expandedCells.has(cell.cell)}
                    onToggle={() => toggleCell(cell.cell)}
                    onSettingsClick={() => setEditCellTarget(cell)}
                  >
                    {cell.members.map(member => renderMember(cell.cell, member))}
                  </CellCard>
                ))
              : filteredCells.map(cell => (
                  <div key={cell.cell} className="rounded-2xl border border-black/5 bg-white">
                    <h2 className="px-4 pt-4 text-sm font-bold text-gray-600">{cell.cell} · {cell.members.length}명</h2>
                    {cell.members.map(member => renderMember(cell.cell, member))}
                  </div>
                ))
            }
          </div>
        </section>
      </Layout>

      {totalChecked > 0 && (
        <div className="fixed bottom-0 left-0 right-0 px-5 pb-8 pt-3 bg-[#FFFCF6]/95 backdrop-blur-sm border-t border-black/5 flex items-center gap-3 z-40">
          <div className="flex-1">
            <p className="text-[15px] font-bold text-gray-800">{totalChecked}명 선택됨</p>
            <p className="text-xs text-gray-400">다른 셀로 이동할 수 있어요</p>
          </div>
          <button
            className="px-5 py-3 rounded-2xl bg-white border border-black/10 text-gray-600 font-semibold text-sm"
            onClick={clearChecked}
          >
            취소
          </button>
          <button
            className="px-5 py-3 rounded-2xl bg-[#5B4FCF] text-white font-bold text-sm"
            onClick={() => setMoveOpen(true)}
          >
            이동하기
          </button>
        </div>
      )}

      <AddCellDialog
        open={addCellOpen}
        onClose={() => setAddCellOpen(false)}
        cells={cells}
        onSave={save}
      />
      <AddMemberDialog
        open={addMemberOpen}
        onClose={() => setAddMemberOpen(false)}
        cells={cells}
        onSave={save}
      />
      <EditMemberDialog
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        member={editTarget?.member ?? null}
        cellName={editTarget?.cellName ?? ""}
        cells={cells}
        onSave={save}
      />
      <EditCellDialog
        open={!!editCellTarget}
        onClose={() => setEditCellTarget(null)}
        cell={editCellTarget}
        cells={cells}
        onSave={save}
      />
      <MoveMembersDialog
        open={moveOpen}
        onClose={() => setMoveOpen(false)}
        checkedMembers={checkedMembers}
        cells={cells}
        onSave={save}
      />
    </div>
  )
}

export default CellManagement
