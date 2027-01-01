import dayjs from "dayjs"
import { weeklyRosterSize, weeklyRosterSnapshot } from "../utils/annualAttendance"
import { hasAdminSession } from "./mcyMasterIdApi"
import { rosterRef } from "./mcyMemberApi"
import type { McyMember } from "../types/McyMember"
import { attendanceAssignments, normalizeRoster } from "../utils/cellRoster"
import { collection, doc, documentId, getDoc, getDocsFromServer, query, runTransaction, where } from "firebase/firestore"
import { db } from "../firebase"
import { FIRST_ATTENDANCE_YEAR } from "../constants/attendance"
import type { WeeklyCount, AttendanceStatus } from "../types/CheckedMember"

// 출석 데이터 불러오기
const getAttendanceStatusApi = async (selectedDateInfo: string): Promise<AttendanceStatus | []> => {
  try {
    const docRef = doc(db, "attendanceData", selectedDateInfo)
    const docSnap = await getDoc(docRef)

    return docSnap.exists() ? docSnap.data() as AttendanceStatus : []
  } catch {
    throw new Error("출석표 조회 실패")
  }
}

export class AttendanceConflict extends Error {}

const attendanceRows = (data?: AttendanceStatus) =>
  JSON.stringify((data?.cellData ?? []).map(row => [row.cell, row.checkedMember, row.checkedMemberIds]))

const updateAttendanceApi = async (
  date: string,
  updated: AttendanceStatus,
  previous: AttendanceStatus,
  memberList: McyMember[],
): Promise<AttendanceStatus> => {
  if (!hasAdminSession()) throw new Error("관리자로 다시 로그인해주세요.")
  try {
    const ref = doc(db, "attendanceData", date)
    return await runTransaction(db, async transaction => {
      const current = (await transaction.get(ref)).data() as AttendanceStatus | undefined
      const previousRows = attendanceRows(previous)
      if ((current?.adultCount ?? 0) !== (previous.adultCount ?? 0) || attendanceRows(current) !== previousRows) {
        throw new AttendanceConflict("출석표가 변경돼 최신 기록을 다시 불러옵니다. 다시 체크해주세요.")
      }
      const record = { ...updated }
      // 과거 출석표를 수정할 때 명단 규모는 저장 당시 값으로 유지한다.
      delete record.rosterCount
      delete record.rosterMemberIds
      const sunday = dayjs().day(0).format("YYYY-MM-DD")
      if (date > sunday) throw new AttendanceConflict("미래 주일에는 출석을 저장할 수 없어요.")
      const isCurrent = date === sunday
      const changed = attendanceRows(updated) !== previousRows
      const captureSize = isCurrent && dayjs(date).year() >= FIRST_ATTENDANCE_YEAR
      if ((isCurrent && changed) || (captureSize && !current?.rosterCount)) {
        const snapshot = await transaction.get(rosterRef)
        const latest = normalizeRoster(snapshot.data()?.mcyMember ?? [])
        if (changed && JSON.stringify(attendanceAssignments(latest)) !== JSON.stringify(attendanceAssignments(memberList))) {
          throw new AttendanceConflict("명단이 변경돼 다시 불러옵니다. 새 명단을 확인한 뒤 다시 체크해주세요.")
        }
        if (captureSize) Object.assign(record, weeklyRosterSnapshot(latest, updated.cellData))
      } else if (!isCurrent && changed && current?.rosterMemberIds) {
        record.rosterCount = weeklyRosterSize(current.rosterMemberIds, updated.cellData)
      }
      transaction.set(ref, record, { merge: true })
      return record
    })
  } catch (error) {
    if (error instanceof AttendanceConflict) throw error
    throw new Error("출석 저장에 실패했습니다.")
  }
}

export const getAnnualAttendanceApi = async (year: number): Promise<WeeklyCount[]> => {
  if (!hasAdminSession()) throw new Error("관리자로 다시 로그인해주세요.")
  try {
    const today = dayjs()
    if (year < FIRST_ATTENDANCE_YEAR || year > today.year()) return []
    const end = year === today.year() ? today.format("YYYY-MM-DD") : `${year}-12-31`
    const range = query(
      collection(db, "attendanceData"),
      where(documentId(), ">=", `${year}-01-01`),
      where(documentId(), "<=", end),
    )
    const result = await getDocsFromServer(range)
    return result.docs.map(snapshot => {
      const data = snapshot.data()
      return {
        date: snapshot.id,
        memberCount: data.memberCount,
        adultCount: data.adultCount ?? 0,
        rosterCount: data.rosterCount,
      }
    })
  } catch {
    throw new Error("연간 출석 기록을 불러오지 못했어요.")
  }
}

export { getAttendanceStatusApi, updateAttendanceApi }
