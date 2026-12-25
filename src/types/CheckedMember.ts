import type { CellMember } from "./CellMember"

export interface CellData {
  cell: string
  checkedMemberIds?: string[]
  checkedMember: string[]
}
export interface AttendanceStatus {
  adultCount: number
  cellData: CellData[]
  date: string
  memberCount: number
  totalCount: number
}

export type AttendanceChange =
  | { type: "check"; cell: string; member: CellMember }
  | { type: "uncheck"; rowIndex: number; memberIndex: number }
