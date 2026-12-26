interface AttendanceStatsProps {
  adultCount: number
  memberCount: number
  totalCount: number
}

export const AttendanceStats = ({ adultCount, memberCount, totalCount }: AttendanceStatsProps) => (
  <dl className="m-0 grid grid-cols-3 rounded-[20px] border border-solid border-[#e2e9e2] bg-white py-4 text-center tabular-nums">
    {[
      { label: "셀원", count: memberCount },
      { label: "기타", count: adultCount },
      { label: "총인원", count: totalCount },
    ].map(({ label, count }) => (
      <div key={label} className="border-0 border-solid border-[#e5ebe5] last:text-[#18563a] [&+div]:border-l">
        <dt className="text-sm font-medium text-[#53665b]">{label}</dt>
        <dd className="m-0 mt-1 text-2xl font-bold">{count}<span className="ml-1 text-sm font-medium">명</span></dd>
      </div>
    ))}
  </dl>
)
