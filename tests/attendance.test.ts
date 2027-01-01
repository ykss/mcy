import { strict as assert } from "node:assert"
import { test } from "node:test"
import type { AttendanceStatus } from "../src/types/CheckedMember"
import { linkAttendance, normalizeRoster, updateAttendanceRow } from "../src/utils/cellRoster"

const cells = normalizeRoster([{ cell: "A", history: "1", color: "", checkedMember: ["김민수", "이하늘"] }])
const [namesake, other] = cells[0].members
const original: AttendanceStatus = {
  date: "2020-01-05",
  cellData: [{ cell: "A", checkedMember: ["김민수"] }],
  memberCount: 1,
  adultCount: 2,
  totalCount: 3,
}

test("다른 셀원의 체크와 해제는 과거 동명이인에게 현재 ID를 부여하지 않는다", () => {
  const rows = linkAttendance(original.cellData)
  assert.deepEqual(rows[0].checkedMemberIds, [""])
  const added = updateAttendanceRow(original, rows, { type: "check", cell: "A", member: other })
  assert.deepEqual(added.cellData[0].checkedMemberIds, ["", other.id])
  assert.equal(added.totalCount, 4)
  const undone = updateAttendanceRow(added, linkAttendance(added.cellData), {
    type: "uncheck", rowIndex: 0, memberIndex: 1,
  })
  assert.deepEqual(undone.cellData[0].checkedMember, ["김민수"])
  assert.deepEqual(undone.cellData[0].checkedMemberIds, [""])
  assert.equal(undone.totalCount, 3)
  assert.deepEqual(added.cellData[0].checkedMember, ["김민수", "이하늘"])
  assert.deepEqual(original.cellData, [{ cell: "A", checkedMember: ["김민수"] }])
})

test("과거 같은 이름의 출석 중 직접 체크한 사람만 ID로 구분한다", () => {
  const added = updateAttendanceRow(original, linkAttendance(original.cellData), {
    type: "check", cell: "A", member: namesake,
  })
  const removed = updateAttendanceRow(added, linkAttendance(added.cellData), {
    type: "uncheck", rowIndex: 0, memberIndex: 0,
  })
  assert.deepEqual(removed.cellData[0].checkedMemberIds, [namesake.id])
  assert.deepEqual(removed.cellData[0].checkedMember, [namesake.name])
})

test("이번 주 유일한 이름만 연결하고 마지막 출석을 해제하면 빈 셀을 제거한다", () => {
  const rows = linkAttendance(original.cellData, cells)
  assert.deepEqual(rows[0].checkedMemberIds, [namesake.id])
  const removed = updateAttendanceRow(original, rows, { type: "uncheck", rowIndex: 0, memberIndex: 0 })
  assert.deepEqual(removed.cellData, [])
  assert.equal(removed.memberCount, 0)
  assert.equal(removed.totalCount, original.adultCount)
  assert.deepEqual(original.cellData[0].checkedMember, ["김민수"])
  const duplicates = [{ ...cells[0], members: [namesake, { ...other, name: namesake.name }] }]
  assert.deepEqual(linkAttendance(original.cellData, duplicates)[0].checkedMemberIds, [""])
})
