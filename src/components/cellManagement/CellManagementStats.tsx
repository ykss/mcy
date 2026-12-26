import type { McyMember } from "../../types/McyMember"

interface Props {
  cells: McyMember[]
}

const CellManagementStats = ({ cells }: Props) => {
  const totalMembers = cells.reduce((acc, cell) => acc + (cell.members?.length ?? 0), 0)
  const cellCount = cells.length
  const leaderCount = cells.reduce(
    (acc, cell) =>
      acc + (cell.members?.filter(m => m.roles?.includes("리더")).length ?? 0),
    0,
  )
  const imwonCount = cells.reduce(
    (acc, cell) => acc + (cell.members?.filter(m => m.roles?.includes("임원")).length ?? 0),
    0,
  )

  const stats = [
    { label: "전체 인원", value: totalMembers },
    { label: "셀", value: cellCount },
    { label: "리더", value: leaderCount },
    { label: "임원", value: imwonCount },
  ]

  return (
    <dl className="m-0 grid grid-cols-4 rounded-[22px] bg-[#e5f1e4] py-4 text-center text-[#194833] tabular-nums">
      {stats.map(({ label, value }) => (
        <div key={label} className="border-0 border-solid border-[#cbdcca] [&+div]:border-l">
          <dt className="text-xs font-medium text-[#455f50]">{label}</dt>
          <dd className="m-0 mt-1 text-2xl font-bold leading-7">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default CellManagementStats
