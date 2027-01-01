import { strict as assert } from "node:assert"
import { test } from "node:test"
import { upcomingMeetings } from "../src/utils/weeklySchedule"

test("한국 시간 주일 오후 2시 직후에는 셀 모임이 첫 일정이 된다", () => {
  const start = Date.parse("2026-12-27T14:00:00+09:00")
  assert.equal(upcomingMeetings(start)[0].name, "청년예배")
  const meetings = upcomingMeetings(start + 1)
  assert.deepEqual(meetings.map(item => item.name), ["셀 모임", "수요 기도회", "청년예배"])
  assert.equal(meetings[2].date.format("YYYY-MM-DDTHH:mmZ"), "2027-01-03T14:00+09:00")
})
