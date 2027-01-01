import { hasAdminSession } from "./mcyMasterIdApi"
import dayjs from "dayjs"
import { FIRST_ATTENDANCE_YEAR } from "../constants/attendance"
import { weeklyRosterSnapshot } from "../utils/annualAttendance"
import { doc, getDoc, runTransaction } from "firebase/firestore"
import { db } from "../firebase"
import type { McyMember, RosterChange } from "../types/McyMember"
import type { AttendanceStatus } from "../types/CheckedMember"
import { changeRoster, syncAttendance, normalizeRoster } from "../utils/cellRoster"

export const rosterRef = doc(db, "mcyMember", "memberInfo")

// Firestore에서 재조회하면 객체 속성 순서가 달라질 수 있다.
const rosterSnapshot = (cells: McyMember[]) =>
  JSON.stringify(cells, (_, value: unknown) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return value
    return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)))
  })

export const getMcyMemberApi = async (): Promise<McyMember[]> => {
  try {
    const snapshot = await getDoc(rosterRef)
    return normalizeRoster(snapshot.data()?.mcyMember ?? [])
  } catch {
    throw new Error("명단을 불러오지 못했습니다.")
  }
}

export const saveRosterApi = async (previous: McyMember[], change: RosterChange) => {
  try {
    if (!hasAdminSession()) throw new Error("관리자로 다시 로그인해주세요.")
    const sunday = dayjs().day(0).format("YYYY-MM-DD")
    const attendanceRef = doc(db, "attendanceData", sunday)
    return await runTransaction(db, async transaction => {
      const snapshot = await transaction.get(rosterRef)
      const current = normalizeRoster(snapshot.data()?.mcyMember ?? [])
      if (rosterSnapshot(current) !== rosterSnapshot(previous)) {
        throw new Error("명단이 변경됐어요. 새로고침 후 다시 시도해주세요.")
      }
      const next = changeRoster(current, change)
      // 이번 주 출석만 현재 편성에 연결하고 과거 출석표는 그대로 둔다.
      if (change.type !== "addCell") {
        const attendance = (await transaction.get(attendanceRef)).data() as AttendanceStatus | undefined
        if (attendance) {
          const cellData = syncAttendance(attendance.cellData ?? [], current, next)
          const patch: Partial<AttendanceStatus> = {}
          if (JSON.stringify(cellData) !== JSON.stringify(attendance.cellData)) patch.cellData = cellData
          if (dayjs(sunday).year() >= FIRST_ATTENDANCE_YEAR) {
            const snapshot = weeklyRosterSnapshot(next, cellData)
            if (attendance.rosterCount !== snapshot.rosterCount ||
                JSON.stringify(attendance.rosterMemberIds) !== JSON.stringify(snapshot.rosterMemberIds)) {
              Object.assign(patch, snapshot)
            }
          }
          if (Object.keys(patch).length) transaction.update(attendanceRef, patch)
        }
      }
      transaction.set(rosterRef, { mcyMember: next }, { merge: true })
      return normalizeRoster(next)
    })
  } catch (error) {
    if (error instanceof Error && error.name === "Error") throw error
    throw new Error("저장에 실패했습니다. 권한과 연결을 확인해주세요.")
  }
}
