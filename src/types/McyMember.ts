import { CellMember } from './CellMember'

export interface McyMember {
  cell: string
  members: CellMember[]
  color: string
  history: string
}

export type StoredCell = Omit<McyMember, "members"> & {
  checkedMember?: string[]
  members?: (Omit<CellMember, "id"> & { id?: string })[]
}

export type RosterChange =
  | { type: "addCell"; cell: McyMember }
  | { type: "editCell"; source: string; name: string; color: string }
  | { type: "deleteCell"; source: string }
  | { type: "addMember"; target: string; member: CellMember }
  | { type: "editMember"; target: string; member: CellMember }
  | { type: "deleteMember"; id: string }
  | { type: "move"; target: string; ids: string[] }

export type SaveRoster = (change: RosterChange) => Promise<boolean>
