import { useAdminSession } from "../hooks/useAdminSession"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Cake, ClipboardCheck, Menu, Newspaper } from "lucide-react"
import McyLogo from "../components/Main/McyLogo"
import MenuDrawer from "../components/Layout/MenuDrawer"
import MissionSection from "../components/Main/MissionSection"
import WeeklySection from "../components/Main/WeeklySection"
import PAGE_PATH from "../constants/path"

const Main = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const navigate = useNavigate()
  const attendancePath = useAdminSession() ? PAGE_PATH.ATTENDANCE_CHECK : PAGE_PATH.ATTENDANCE_STATUS
  const openMenu = () => setIsDrawerOpen(true)
  const navItem = "flex min-h-12 flex-col items-center justify-center gap-1 rounded-full text-xs font-semibold aria-[current=page]:bg-mcy-selected aria-[current=page]:text-mcy-link text-[#52545a] hover:text-[#202124]"

  return (
    <div className="min-h-dvh bg-mcy-canvas text-mcy-ink">
      <main className="mx-auto min-h-dvh max-w-4xl bg-mcy-paper px-5 pt-4 pb-[calc(7rem+env(safe-area-inset-bottom))] tracking-tight min-[768px]:px-9 min-[768px]:pt-7">
        <header className="mb-4 flex">
          <McyLogo />
        </header>
        <h1 className="text-[32px] font-bold">소식</h1>
        <p className="mb-7 mt-1.5 text-sm text-[#65686f]">이번 주 함께할 소식을 모았어요</p>
        <WeeklySection />
        <MissionSection />
      </main>
      <nav
        aria-label="주요 메뉴"
        className="fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] mx-auto grid w-[calc(100%-2rem)] max-w-md grid-cols-4 items-center rounded-full border border-solid border-mcy-line bg-white/95 p-1.5 shadow-[0_4px_18px_#141b2914] backdrop-blur-md"
      >
        <Link
          to={PAGE_PATH.MAIN}
          aria-current="page"
          className={navItem}
          onClick={() => window.scrollTo(0, 0)}
        >
          <Newspaper size={20} />소식
        </Link>
        <Link to={attendancePath} className={navItem}><ClipboardCheck size={20} />출석</Link>
        <Link to={PAGE_PATH.BIRTHDAY} className={navItem}><Cake size={20} />생일</Link>
        <button type="button" onClick={openMenu} aria-haspopup="dialog" className={`${navItem} border-0 bg-transparent p-0`}>
          <Menu size={20} />메뉴
        </button>
      </nav>
      <MenuDrawer open={isDrawerOpen} setOpen={setIsDrawerOpen} navigate={navigate} />
    </div>
  )
}

export default Main
