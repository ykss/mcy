import dayjs from "dayjs"
import { hasAdminSession } from "./mcyMasterIdApi"
import { rosterRef } from "./mcyMemberApi"
import type { McyMember } from "../types/McyMember"
import { attendanceAssignments, normalizeRoster } from "../utils/cellRoster"
import { doc, getDoc, runTransaction } from "firebase/firestore"
import { db } from "../firebase"
import { AttendanceStatus } from "../types/CheckedMember"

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
): Promise<void> => {
  if (!hasAdminSession()) throw new Error("관리자로 다시 로그인해주세요.")
  try {
    const ref = doc(db, "attendanceData", date)
    await runTransaction(db, async transaction => {
      const current = (await transaction.get(ref)).data() as AttendanceStatus | undefined
      const previousRows = attendanceRows(previous)
      if ((current?.adultCount ?? 0) !== (previous.adultCount ?? 0) || attendanceRows(current) !== previousRows) {
        throw new AttendanceConflict("출석표가 변경돼 최신 기록을 다시 불러옵니다. 다시 체크해주세요.")
      }
      if (date === dayjs().day(0).format("YYYY-MM-DD") && attendanceRows(updated) !== previousRows) {
        const snapshot = await transaction.get(rosterRef)
        const latest = normalizeRoster(snapshot.data()?.mcyMember ?? [])
        if (JSON.stringify(attendanceAssignments(latest)) !== JSON.stringify(attendanceAssignments(memberList))) {
          throw new AttendanceConflict("명단이 변경돼 다시 불러옵니다. 새 명단을 확인한 뒤 다시 체크해주세요.")
        }
      }
      transaction.set(ref, updated, { merge: true })
    })
  } catch (error) {
    if (error instanceof AttendanceConflict) throw error
    throw new Error("출석 저장에 실패했습니다.")
  }
}

export { getAttendanceStatusApi, updateAttendanceApi }
