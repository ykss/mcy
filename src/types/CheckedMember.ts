import type { CellMember } from "./CellMember"

export interface CellData {
  cell: string
  checkedMemberIds?: string[]
  checkedMember: string[]
}
export interface AttendanceStatus {
  rosterCount?: number
  rosterMemberIds?: string[]
  adultCount: number
  cellData: CellData[]
  date: string
  memberCount: number
  totalCount: number
}

export type AttendanceChange =
  | { type: "check"; cell: string; member: CellMember }
  | { type: "uncheck"; rowIndex: number; memberIndex: number }

export type WeeklyCount = Pick<AttendanceStatus, "date" | "memberCount" | "adultCount" | "rosterCount">
