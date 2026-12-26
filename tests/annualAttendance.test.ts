import { strict as assert } from "node:assert"
import { test } from "node:test"
import { annualAttendance, selectAttendanceMonth, weeklyRosterSize, weeklyRosterSnapshot } from "../src/utils/annualAttendance"

const weeks = [
  { date: "2027-02-07", memberCount: 0, adultCount: 1, rosterCount: 10 },
  { date: "2027-01-03", memberCount: 8, adultCount: 3, rosterCount: 10 },
  { date: "2027-01-10", memberCount: 2, adultCount: 0, rosterCount: 30 },
]

test("새로고침 후 선택한 달을 유지하고 해당 월 기록이 사라지면 최신 월을 표시한다", () => {
  const report = annualAttendance(weeks, 2027, "2027-02-07")
  assert.equal(selectAttendanceMonth(report.weeks, null), 1)
  assert.equal(selectAttendanceMonth(report.weeks, 0), 0)
  assert.equal(selectAttendanceMonth(report.months[1].weeks, 0), 1)
  assert.equal(selectAttendanceMonth([], 1), 0)
})

test("2027년 이전 출석표와 미래 주일, 평일 기록은 제외한다", () => {
  const old = { ...weeks[0], date: "2026-12-27" }
  const weekday = { ...weeks[1], date: "2027-01-04" }
  assert.equal(annualAttendance([old], 2026, "2027-01-05").weeks.length, 0)
  const report = annualAttendance([...weeks, old, weekday], 2027, "2027-01-05")
  assert.equal(report.weeks.length, 1)
  assert.equal(report.rate, 80)
})

test("등록 인원에 따라 가중 집계하고 기타 인원은 별도로 센다", () => {
  const report = annualAttendance(weeks, 2027, "2027-12-31")
  assert.equal(report.months.length, 12)
  assert.equal(report.months[0].rate, 25)
  assert.equal(report.rate, 20)
  assert.equal(report.registered, 50)
  assert.equal(report.visitors, 4)
  assert.equal(report.months[1].rate, 0)
  assert.equal(report.months[2].rate, null)
  assert.equal(report.weeks[0].date, "2027-01-03")
})

test("등록 인원이 없거나 출석보다 적은 주는 출석률에서만 제외한다", () => {
  const records = [
    { date: "2027-01-17", memberCount: 8, adultCount: 0 },
    { date: "2027-01-24", memberCount: 5, adultCount: 0, rosterCount: 4 },
    { date: "2027-01-31", memberCount: 0, adultCount: 0, rosterCount: 0 },
  ]
  const report = annualAttendance(records, 2027, "2027-12-31")
  assert.equal(report.rate, null)
  assert.equal(report.excluded, 3)
  assert.equal(report.weeks.length, 3)
  assert.equal(report.weeks[1].size, 4)
  assert.equal(annualAttendance([...weeks, ...records], 2027, "2027-12-31").rate, 20)
})

test("2028년에는 2027년 기록을 제외하고 53번째 주일도 집계한다", () => {
  const row = { ...weeks[1], date: "2028-12-31" }
  const report = annualAttendance([...weeks, row], 2028, "2028-12-31")
  assert.equal(report.weeks.length, 1)
  assert.equal(report.months[11].rate, 80)
})

test("출석 후 명단에서 빠진 셀원과 새 셀원을 같은 주 분모에 반영한다", () => {
  const members = ["A", "B"].map(id => ({ id, name: "민수", roles: [] }))
  const cells = [{ cell: "사랑", history: "1", color: "", members }]
  const checked = [{ cell: "사랑", checkedMember: ["민수", "민수"], checkedMemberIds: ["A", "B"] }]
  assert.equal(weeklyRosterSnapshot(cells, checked).rosterCount, 2)
  const revised = [{ ...cells[0], members: [members[0], { ...members[1], id: "C", name: "민지" }] }]
  const rows = [...checked, { cell: "소망", checkedMember: ["민지"], checkedMemberIds: ["C"] }]
  assert.equal(weeklyRosterSnapshot(revised, rows).rosterCount, 3)
  const rate = annualAttendance([{
    date: "2027-01-03", memberCount: 3, adultCount: 0, rosterCount: weeklyRosterSnapshot(revised, rows).rosterCount,
  }], 2027, "2027-01-03")
  assert.equal(rate.rate, 100)
})

test("이번 주에 연결한 이름 기반 출석은 과거 기록 수정 시 등록 인원에 중복되지 않는다", () => {
  const members = ["가", "나"].map(name => ({ id: name, name, roles: [] }))
  const cells = [{ cell: "사랑", history: "1", color: "", members }]
  const snapshot = weeklyRosterSnapshot(cells, [
    { cell: "사랑", checkedMember: ["가"] },
    { cell: "소망", checkedMember: ["다"], checkedMemberIds: ["C"] },
  ])
  assert.equal(snapshot.rosterCount, 3)
  const remaining = snapshot.cellData.filter(row => row.cell === "사랑")
  assert.equal(weeklyRosterSize(snapshot.rosterMemberIds, remaining), 2)
})

test("과거 출석을 취소할 때 그 주에 탈퇴한 출석자만 분모에서 제거한다", () => {
  const rosterIds = ["A", "C"]
  const row = { cell: "사랑", checkedMember: ["가", "나"], checkedMemberIds: ["A", "B"] }
  assert.equal(weeklyRosterSize(rosterIds, [row]), 3)
  const remaining = { ...row, checkedMember: ["가"], checkedMemberIds: ["A"] }
  assert.equal(weeklyRosterSize(rosterIds, [remaining]), 2)
  assert.equal(weeklyRosterSize(rosterIds, []), 2)
})
