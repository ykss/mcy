import dayjs from "dayjs"
import "dayjs/locale/ko"
import { useState } from "react"
import html2canvas from "html2canvas"
import toast from "react-hot-toast"

import { Share2, Users } from "lucide-react"
import Layout from "../components/Layout/Layout"
import { useWeeklyAttendance } from "../hooks/useWeeklyAttendance"
import { DateSelector } from "../components/attendance/DateSelector"
import { CellList } from "../components/attendance/CellList"
import { AttendanceStats } from "../components/attendance/AttendanceStats"

dayjs.locale("ko")

const AttendanceStatus = () => {
  const [currentSunday, setCurrentSunday] = useState<dayjs.Dayjs>(dayjs().locale("ko").day(0))

  const [sharing, setSharing] = useState(false)
  const { record, failed, retry } = useWeeklyAttendance(currentSunday)

  const handlePrevWeek = () => {
    setCurrentSunday(currentSunday.subtract(1, "week"))
  }

  const handleNextWeek = () => {
    setCurrentSunday(currentSunday.add(1, "week"))
  }

  const handleCapture = async () => {
    const element = document.getElementById("capture")
    if (!element) {
      toast.error("캡처할 요소를 찾을 수 없습니다.")
      return
    }

    try {
      setSharing(true)
      const canvas = await html2canvas(element, { backgroundColor: "#fafbfc" })
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/png"))
      if (!blob) {
        toast.error("이미지 변환에 실패했습니다.")
        return
      }

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
      if (isMobile && navigator.canShare && navigator.canShare({ files: [new File([blob], `${currentSunday.format("YYYY-MM-DD")}_출석현황.png`, { type: blob.type })] })) {
        const file = new File([blob], `${currentSunday.format("YYYY-MM-DD")}_출석현황.png`, { type: blob.type })
        await navigator.share({
          files: [file],
          title: "출석 현황",
        })
        toast.success("공유가 완료되었습니다.")
      } else {
        // fallback: 다운로드 링크 제공
        const url = URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.href = url
        link.download = `${currentSunday.format("YYYY-MM-DD")}_출석현황.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
        toast("이미지가 다운로드되었습니다. 갤러리에 저장하려면 파일 앱에서 이동하세요.", { icon: "📷" })
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return
      toast.error("사진 저장에 실패했습니다.")
    } finally {
      setSharing(false)
    }
  }

  return (
    <Layout>
      <main className="min-h-[calc(100dvh-4rem)] bg-mcy-canvas text-mcy-ink">
        <div id="capture" className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-3xl flex-col gap-4 bg-mcy-paper px-4 min-[480px]:px-5 py-5 tracking-tight">
          <div className="flex items-center justify-between">
            <h1 className="text-[28px] font-bold tracking-tight">출석 현황</h1>
            <button
              data-html2canvas-ignore
              disabled={sharing || !record}
              onClick={handleCapture}
              className="flex min-h-11 items-center gap-2 rounded-xl border border-solid border-mcy-line bg-white px-3.5 text-sm font-semibold text-mcy-link hover:bg-mcy-selected hover:text-mcy-link disabled:opacity-50"
            >
              <Share2 size={17} />{sharing ? "준비 중…" : "공유하기"}
            </button>
          </div>
          <DateSelector currentSunday={currentSunday} onPrevWeek={handlePrevWeek} onNextWeek={handleNextWeek} onThisWeek={() => setCurrentSunday(dayjs().day(0))} disabled={sharing} />
          {failed ? (
            <div role="alert" className="py-10 text-center">
              출석표를 불러오지 못했어요.
              <button onClick={retry} className="mx-auto mt-4 block rounded-xl border-0 bg-mcy-blue px-5 py-3 font-semibold text-white">다시 시도</button>
            </div>
          ) : !record ? (
            <p role="status" className="py-10 text-center text-mcy-muted">출석표를 불러오는 중이에요.</p>
          ) : (
            <>
              <AttendanceStats {...record} />
              {record.cellData.length ? (
                <CellList cellData={record.cellData} />
              ) : (
                <div className="flex flex-col items-center gap-3 py-12 text-mcy-muted">
                  <Users size={30} aria-hidden />
                  <p>이 주일에 출석한 셀원이 없어요.</p>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </Layout>
  )
}

export default AttendanceStatus
