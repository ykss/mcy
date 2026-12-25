import { displayName } from "../utils/cellRoster"
import useAttendanceCheck from "../hooks/useAttendanceCheck"
import dayjs from "dayjs"
import "dayjs/locale/ko"
import { ChevronLeftIcon, ChevronRightIcon, ChevronDownIcon, UserGroupIcon } from "@heroicons/react/24/outline"
import { PlusIcon, MinusIcon, CheckIcon } from "@heroicons/react/24/solid"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

import Layout from "../components/Layout/Layout"
import PAGE_PATH from "../constants/path"

const CELL_COLORS = [
  {
    cardBg: "bg-[#CCCAF0]",
    panelBg: "bg-[#D9D7F4]",
    checkedBg: "bg-[#6664C8]",
    uncheckedBg: "bg-white",
    avatarBg: "bg-white",
    avatarText: "text-[#6664C8]",
  },
  {
    cardBg: "bg-[#C5DFC2]",
    panelBg: "bg-[#D5E9D3]",
    checkedBg: "bg-[#5E9E5A]",
    uncheckedBg: "bg-[#E8F4E7]",
    avatarBg: "bg-white",
    avatarText: "text-[#5E9E5A]",
  },
  {
    cardBg: "bg-[#F0E0A0]",
    panelBg: "bg-[#F7ECC4]",
    checkedBg: "bg-[#C4A030]",
    uncheckedBg: "bg-[#FAF4DA]",
    avatarBg: "bg-white",
    avatarText: "text-[#C4A030]",
  },
  {
    cardBg: "bg-[#F5C5C5]",
    panelBg: "bg-[#FAD8D8]",
    checkedBg: "bg-[#C45050]",
    uncheckedBg: "bg-[#FFF0F0]",
    avatarBg: "bg-white",
    avatarText: "text-[#C45050]",
  },
]

const getDayLabel = (date: dayjs.Dayjs) => {
  return date.day() === 0 ? "주일" : date.locale("ko").format("dddd")
}

const AttendanceCheck = () => {
  const navigate = useNavigate()
  const [showCellDropdown, setShowCellDropdown] = useState(false)
  const {
    currentDate, handlePrevWeek, handleNextWeek, canGoNext, memberList, selectedCell, handleCellChange,
    saving, disabled, loading, failed, retry, checkedItems, currentCellCheckedCount, unmatched,
    handleCheckChange, removeRecord, handleAdultPlusMember, handleAdultMinusMember,
    attendanceMember, totalMember, adultCount,
  } = useAttendanceCheck()

  const cellColorIndex = selectedCell
    ? memberList.findIndex(m => m.cell === selectedCell.cell) % CELL_COLORS.length
    : 0
  const cellColors = CELL_COLORS[Math.max(0, cellColorIndex)]

  const handleGoAttendanceStatus = () => navigate(PAGE_PATH.ATTENDANCE_STATUS)

  return (
    <div className="w-full min-h-[100dvh] flex flex-col">
      <Layout>
        <div className="w-full flex flex-col pb-32">
          {/* 날짜 헤더 */}
          <div className="w-full px-5 pt-6 pb-5 flex flex-col items-center gap-1">
            <span className="text-[11px] text-gray-400 font-medium tracking-widest">출석 체크 · CHECK-IN</span>
            <div className="flex items-center gap-8 mt-1">
              <button disabled={saving} onClick={handlePrevWeek} className="p-1 rounded-full">
                <ChevronLeftIcon className="w-5 h-5 stroke-[2.5px] text-gray-500" />
              </button>
              <span className="text-[28px] font-bold tracking-tight text-gray-800">
                {currentDate.format("YYYY.MM.DD")}
              </span>
              <button disabled={saving || !canGoNext} onClick={handleNextWeek} className="p-1 rounded-full disabled:opacity-30">
                <ChevronRightIcon className="w-5 h-5 stroke-[2.5px] text-gray-500" />
              </button>
            </div>
            <span className="text-sm text-gray-500 mt-0.5">{getDayLabel(currentDate)}</span>
          </div>

          {loading && <p role="status" className="text-center py-3">출석표를 불러오는 중이에요.</p>}
          {failed && (
            <div role="alert" className="text-center">
              출석표를 불러오지 못했어요.
              <button onClick={retry} className="p-3 font-bold text-[#5B4FCF]">다시 시도</button>
            </div>
          )}
          {unmatched.length > 0 && (
            <div className="mx-5 mb-4 rounded-2xl bg-white p-4">
              <h2 className="font-semibold">현재 명단과 연결되지 않은 출석 {unmatched.length}명</h2>
              <p className="text-sm text-gray-600">전체 출석에 포함돼요. 같은 사람을 다시 체크하지 않도록 확인해주세요.</p>
              {unmatched.map(({ cell, name, rowIndex, index }) => (
                <div key={`${rowIndex}-${index}`} className="flex items-center justify-between">
                  <span>{cell} · {name}</span>
                  <button
                    disabled={disabled}
                    className="p-3 text-red-700 disabled:opacity-50"
                    onClick={() => {
                      if (window.confirm(`${cell} · ${name} 님의 출석을 취소할까요?`)) removeRecord(rowIndex, index)
                    }}
                  >
                    출석 취소
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* 셀 선택 */}
          <div className="w-full px-5 flex gap-3 relative">
            <div
              className={`flex-1 ${cellColors.cardBg} rounded-2xl px-4 py-3.5 flex items-center justify-between cursor-pointer`}
              onClick={() => setShowCellDropdown(prev => !prev)}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl ${cellColors.avatarBg} ${cellColors.avatarText} flex items-center justify-center font-bold text-xl flex-shrink-0`}
                >
                  {selectedCell?.cell.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-gray-800 text-[15px] leading-tight">{selectedCell?.cell}</div>
                  <div className="text-sm text-gray-500 mt-0.5">
                    출석 {currentCellCheckedCount} / {selectedCell?.members.length}
                  </div>
                </div>
              </div>
              <ChevronDownIcon
                className={`w-5 h-5 text-gray-500 transition-transform duration-200 flex-shrink-0 ${showCellDropdown ? "rotate-180" : ""}`}
              />
            </div>

            {/* 전체 버튼 */}
            <div
              className={`w-16 ${cellColors.cardBg} rounded-2xl flex flex-col items-center justify-center gap-1 cursor-pointer`}
              onClick={handleGoAttendanceStatus}
            >
              <UserGroupIcon className="w-7 h-7 text-gray-600" />
              <span className="text-xs text-gray-600 font-medium">전체</span>
            </div>

            {/* 셀 드롭다운 */}
            {showCellDropdown && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowCellDropdown(false)} />
                <div className="absolute top-[calc(100%+8px)] left-5 right-5 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden">
                  {memberList.map((member, idx) => {
                    const isSelected = selectedCell?.cell === member.cell
                    const color = CELL_COLORS[idx % CELL_COLORS.length]
                    return (
                      <div
                        key={member.cell}
                        className={`px-4 py-3.5 flex items-center gap-3 cursor-pointer transition-colors ${isSelected ? color.cardBg : "hover:bg-gray-50"}`}
                        onClick={() => {
                          handleCellChange(member.cell)
                          setShowCellDropdown(false)
                        }}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg ${color.cardBg} ${color.avatarText} flex items-center justify-center font-bold text-sm flex-shrink-0`}
                        >
                          {member.cell.charAt(0)}
                        </div>
                        <span className={`text-gray-800 ${isSelected ? "font-bold" : "font-medium"}`}>{member.cell}</span>
                        {isSelected && <CheckIcon className="w-4 h-4 ml-auto text-gray-500" />}
                      </div>
                    )
                  })}
                </div>
              </>
            )}
          </div>

          {/* 멤버 패널 */}
          <div className={`mx-5 mt-4 ${cellColors.panelBg} rounded-2xl p-4`}>
            <div className="flex items-center justify-between mb-3 px-0.5">
              <span className="font-semibold text-gray-700 text-[15px]">{selectedCell?.cell} 명단</span>
              <div className="flex items-baseline gap-0.5">
                <span className="font-bold text-gray-700 text-base">{currentCellCheckedCount}</span>
                <span className="text-gray-400 text-sm"> / {selectedCell?.members.length}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {selectedCell?.members.map(person => {
                const member = displayName(selectedCell.members, person)
                const isChecked = checkedItems.has(person.id)
                return (
                  <button
                    key={person.id}
                    className={`${isChecked ? `${cellColors.checkedBg} text-white` : `${cellColors.uncheckedBg} text-gray-800`} rounded-xl px-3 py-3.5 flex items-center gap-2.5 cursor-pointer transition-all duration-150 enabled:active:scale-[0.97] disabled:cursor-wait disabled:opacity-50`}
                    disabled={disabled}
                    aria-pressed={isChecked}
                    onClick={() => handleCheckChange(person)}
                  >
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ${
                        isChecked ? "bg-white/25" : "border-[1.5px] border-gray-300"
                      }`}
                    >
                      {isChecked && <CheckIcon className="w-3 h-3 text-white" />}
                    </span>
                    <span className={`text-sm leading-tight ${isChecked ? "font-semibold" : "font-medium"}`}>{member}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* 하단 바 */}
        <div className="fixed bottom-0 left-0 right-0 px-5 pb-6 pt-3 flex items-center gap-3 bg-[#FFFCF6]/90 backdrop-blur-sm">
          <div className="flex-1 bg-[#5B4FCF] rounded-2xl px-5 py-3 flex flex-col justify-center min-h-[64px]">
            <span className="text-white/70 text-xs font-medium" role="status">{saving ? "저장 중…" : "전체 출석"}</span>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-white text-[28px] font-bold leading-none">{attendanceMember}</span>
              <span className="text-white/50 text-lg leading-none">/ {totalMember}</span>
            </div>
          </div>
          <button
            disabled={disabled} onClick={handleAdultPlusMember}
            className="w-[60px] h-[64px] bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 enabled:active:scale-95 disabled:opacity-40 transition-transform"
          >
            <PlusIcon className="w-6 h-6 text-gray-700" />
          </button>
          <button
            disabled={disabled || adultCount === 0} onClick={handleAdultMinusMember}
            className="w-[60px] h-[64px] bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 enabled:active:scale-95 disabled:opacity-40 transition-transform"
          >
            <MinusIcon className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </Layout>
    </div>
  )
}

export default AttendanceCheck
