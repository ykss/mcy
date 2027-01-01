import type { McyMember, RosterChange, StoredCell } from "../types/McyMember"
import type { CellMember } from "../types/CellMember"
import type { AttendanceChange, CellData, AttendanceStatus } from "../types/CheckedMember"

// 기존 명단도 저장 전까지 출석 화면과 관리 화면이 같은 ID를 사용한다.
export const normalizeRoster = (rows: StoredCell[]): McyMember[] =>
  rows.map(({ checkedMember, members, ...cell }, index) => {
    const list: NonNullable<StoredCell["members"]> = members ?? (checkedMember ?? []).map(name => ({ name, roles: ["셀원"] }))
    return {
      ...cell,
      color: cell.color ?? "",
      members: list.map((member, offset) => ({
        ...member,
        id: member.id || `legacy-${index}-${offset}`,
        roles: [...(member.roles ?? ["셀원"])],
      })),
    }
  }).sort((a, b) => Number(a.history) - Number(b.history))

export const changeRoster = (cells: McyMember[], change: RosterChange): McyMember[] => {
  const next = cells.map(cell => ({ ...cell, members: [...cell.members] }))
  const find = (name: string) => {
    const cell = next.find(c => c.cell === name)
    if (!cell) throw new Error("셀을 찾지 못했습니다. 명단을 다시 불러오세요.")
    return cell
  }
  const checkName = (name: string) => {
    if (!name.trim() || next.some(c => c.cell.trim() === name.trim())) {
      throw new Error("비어 있거나 이미 사용 중인 셀 이름입니다.")
    }
  }
  switch (change.type) {
    case "addCell":
      checkName(change.cell.cell)
      next.push(change.cell)
      break
    case "editCell": {
      const cell = find(change.source)
      if (cell.cell !== change.name) checkName(change.name)
      cell.cell = change.name
      cell.color = change.color
      break
    }
    case "deleteCell":
      if (find(change.source).members.length) throw new Error("셀원을 먼저 이동해주세요.")
      return next.filter(c => c.cell !== change.source)
    case "addMember":
      if (!change.member.name.trim() || !change.member.id || next.some(c => c.members.some(m => m.id === change.member.id))) {
        throw new Error("셀원 이름과 식별자를 확인해주세요.")
      }
      find(change.target).members.push(change.member)
      break
    case "deleteMember":
    case "editMember":
    case "move": {
      if (change.type === "editMember" && !change.member.name.trim()) throw new Error("이름을 입력해주세요.")
      const ids = new Set<string>()
      if (change.type === "move") change.ids.forEach(id => ids.add(id))
      else ids.add(change.type === "editMember" ? change.member.id : change.id)
      const moving: CellMember[] = []
      for (const cell of next) {
        const remaining: CellMember[] = []
        for (const member of cell.members) {
          if (!ids.delete(member.id)) remaining.push(member)
          else if (change.type === "editMember" && change.target === cell.cell) remaining.push(change.member)
          else moving.push(member)
        }
        cell.members = remaining
      }
      if (ids.size) throw new Error("선택한 셀원을 찾지 못했습니다.")
      if (change.type === "editMember" && moving.length) find(change.target).members.push(change.member)
      if (change.type === "move") find(change.target).members.push(...moving)
      break
    }
  }
  return next
}

// 과거 기록은 당시의 명단이 없으므로 저장된 ID만 사용한다.
export const linkAttendance = (rows: CellData[], cells: McyMember[] = []) => {
  const used = new Set(rows.flatMap(row => row.checkedMemberIds ?? []))
  return rows.map(row => {
    const members = cells.find(c => c.cell === row.cell)?.members ?? []
    const checkedMemberIds = row.checkedMember.map((name, index) => {
      const stored = row.checkedMemberIds?.[index]
      if (stored !== undefined) return stored
      const candidates = members.filter(m => m.name === name)
      if (candidates.length !== 1 || used.has(candidates[0].id)) return ""
      used.add(candidates[0].id)
      return candidates[0].id
    })
    return { ...row, checkedMember: [...row.checkedMember], checkedMemberIds }
  })
}

export const updateAttendanceRow = (
  data: AttendanceStatus,
  rows: ReturnType<typeof linkAttendance>,
  change: AttendanceChange,
) => {
  const cellData = [...data.cellData]
  if (change.type === "check") {
    const { cell, member } = change
    const index = rows.findIndex(row => row.cell === cell)
    const row = rows[index] ?? { cell, checkedMember: [], checkedMemberIds: [] }
    cellData[index < 0 ? rows.length : index] = {
      ...row,
      checkedMember: [...row.checkedMember, member.name],
      checkedMemberIds: [...row.checkedMemberIds, member.id],
    }
  } else {
    const { rowIndex, memberIndex } = change
    const row = rows[rowIndex]
    if (!row || memberIndex < 0 || memberIndex >= row.checkedMember.length) return data
    if (row.checkedMember.length === 1) cellData.splice(rowIndex, 1)
    else {
      cellData[rowIndex] = {
        ...row,
        checkedMember: row.checkedMember.filter((_, i) => i !== memberIndex),
        checkedMemberIds: row.checkedMemberIds.filter((_, i) => i !== memberIndex),
      }
    }
  }
  const memberCount = cellData.reduce((count, item) => count + item.checkedMember.length, 0)
  return { ...data, cellData, memberCount, totalCount: memberCount + data.adultCount }
}

export const attendanceAssignments = (cells: McyMember[]) =>
  cells.flatMap(cell => cell.members.map(member => [member.id, cell.cell, member.name]))
    .sort(([a], [b]) => a.localeCompare(b))

export const syncAttendance = (data: CellData[], current: McyMember[], next: McyMember[]) => {
  const rows = linkAttendance(data, current)
  const destinations = new Map(next.flatMap(c => c.members.map(m => [m.id, { cell: c.cell, name: m.name }] as const)))
  const groups = new Map<string, { checkedMember: string[]; checkedMemberIds: string[] }>()
  for (const row of rows) {
    row.checkedMember.forEach((name, index) => {
      const id = row.checkedMemberIds?.[index] ?? ""
      const target = destinations.get(id)
      const cell = target?.cell ?? row.cell
      const group = groups.get(cell) ?? { checkedMember: [], checkedMemberIds: [] }
      group.checkedMember.push(target?.name ?? name)
      group.checkedMemberIds.push(id)
      groups.set(cell, group)
    })
  }
  return Array.from(groups, ([cell, group]) => ({ cell, ...group }))
}

export const displayName = (group: CellMember[], member: CellMember) => {
  const matches = group.filter(m => m.name === member.name)
  return matches.length > 1 ? `${member.name} (${matches.findIndex(m => m.id === member.id) + 1})` : member.name
}
