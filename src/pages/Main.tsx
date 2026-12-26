import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Cake, ClipboardCheck, Menu, Newspaper } from "lucide-react"
import { hasAdminSession } from "../api/mcyMasterIdApi"
import McyLogo from "../components/Main/McyLogo"
import MenuDrawer from "../components/Layout/MenuDrawer"
import MissionSection from "../components/Main/MissionSection"
import WeeklySection from "../components/Main/WeeklySection"
import PAGE_PATH from "../constants/path"

const Main = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const navigate = useNavigate()
  const attendancePath = hasAdminSession() ? PAGE_PATH.ATTENDANCE_CHECK : PAGE_PATH.ATTENDANCE_STATUS
  const openMenu = () => setIsDrawerOpen(true)
  const navItem = "flex flex-col items-center gap-1 text-xs font-semibold text-[#41514a] hover:text-[#174c36]"

  return (
    <div className="min-h-dvh bg-[#edf3ee] text-[#15261e]">
      <main className="mx-auto min-h-dvh max-w-4xl bg-[#fafbf8] px-5 pt-4 tracking-tight min-[768px]:px-9 min-[768px]:pt-7 pb-[calc(7rem+env(safe-area-inset-bottom))]">
        <header className="mb-3 flex">
          <McyLogo />
        </header>
        <h1 className="text-4xl font-extrabold">소식</h1>
        <p className="mb-7 mt-2 text-sm text-[#58685f]">이번 주 함께할 소식을 모았어요</p>
        <WeeklySection />
        <MissionSection />
      </main>
      <nav aria-label="주요 메뉴" className="fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] mx-auto grid w-[calc(100%-2rem)] max-w-md grid-cols-4 items-center rounded-3xl border border-solid border-[#e1e9e1] bg-white/95 py-2 shadow-[0_4px_22px_#193d2921] backdrop-blur-md">
        <Link to={PAGE_PATH.MAIN} aria-current="page" className={navItem} onClick={() => window.scrollTo(0, 0)}>
          <span className="rounded-full bg-[#ddf5ca] px-4 py-1 text-[#164b36]"><Newspaper size={21} /></span>
          소식
        </Link>
        <Link to={attendancePath} className={navItem}><ClipboardCheck size={21} className="my-1" />출석</Link>
        <Link to={PAGE_PATH.BIRTHDAY} className={navItem}><Cake size={21} className="my-1" />생일</Link>
        <button type="button" onClick={openMenu} aria-haspopup="dialog" className={`${navItem} border-0 bg-transparent p-0`}>
          <Menu size={21} className="my-1" />메뉴
        </button>
      </nav>
      <MenuDrawer open={isDrawerOpen} setOpen={setIsDrawerOpen} navigate={navigate} />
    </div>
  )
}

export default Main
