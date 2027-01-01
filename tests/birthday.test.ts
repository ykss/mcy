import { strict as assert } from "node:assert"
import { test } from "node:test"
import { birthdaysForMonth } from "../src/utils/birthday"

test("같은 달은 일자 순으로 정렬하고 오늘 생일인 사람을 모두 표시한다", () => {
  const entries = [
    { name: "가", date: "12-31" },
    { name: "나", date: "12-2" },
    { name: "다", date: "12-02" },
    { name: "라", date: "11-02" },
    { name: "마", date: "12-32" },
  ]
  const birthdays = birthdaysForMonth(entries, 12, "2026-12-02")
  assert.deepEqual(birthdays.map(item => item.name), ["나", "다", "가"])
  assert.deepEqual(birthdays.map(item => item.isToday), [true, true, false])
  assert.equal(birthdays[0].weekday, "수")
})

test("2월 29일은 평년에도 남기고 윤년에만 요일을 표시한다", () => {
  const entries = [{ name: "가", date: "02-29" }]
  const [regular] = birthdaysForMonth(entries, 2, "2026-02-28")
  assert.equal(regular.day, 29)
  assert.equal(regular.weekday, "")
  assert.equal(regular.isToday, false)
  const [leap] = birthdaysForMonth(entries, 2, "2028-02-29")
  assert.equal(leap.weekday, "화")
  assert.equal(leap.isToday, true)
})
