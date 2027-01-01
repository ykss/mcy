import { useAdminSession } from "../../hooks/useAdminSession"
import { Cake, ChartColumn, ChevronRight, ClipboardCheck, LogIn, LogOut, Newspaper, Users, X } from "lucide-react"
import { NavLink } from "react-router-dom"
import { logoutAdmin } from "../../api/mcyMasterIdApi"
import PAGE_PATH from "../../constants/path"
import type { MenuDrawerProps } from "../../types/MenuDrawer"
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer"

const MenuDrawer = ({ open, setOpen, navigate }: MenuDrawerProps) => {
  const admin = useAdminSession()
  const items = [
    { path: PAGE_PATH.MAIN, label: "소식", icon: Newspaper, color: "bg-[#e5edff] text-[#1e57c2]" },
    { path: admin ? PAGE_PATH.ATTENDANCE_CHECK : PAGE_PATH.ATTENDANCE_STATUS, label: "출석", icon: ClipboardCheck, color: "bg-[#dff7ec] text-[#12634a]" },
    { path: PAGE_PATH.BIRTHDAY, label: "생일", icon: Cake, color: "bg-[#ffe8eb] text-[#97384e]" },
  ]
  const adminItems = [
    { path: PAGE_PATH.ANNUAL_ATTENDANCE, label: "연간 출석률", icon: ChartColumn, color: "bg-[#fff1db] text-[#855018]" },
    { path: PAGE_PATH.CELL_MANAGEMENT, label: "셀·셀원 관리", icon: Users, color: "bg-[#efeaff] text-[#6848a0]" },
  ]

  const handleAccount = () => {
    logoutAdmin()
    setOpen(false)
    navigate(PAGE_PATH.LOGIN)
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerContent aria-describedby={undefined} className="w-[85%] max-w-sm overflow-y-auto overscroll-contain border-0 bg-mcy-paper text-mcy-ink">
        <DrawerHeader className="flex items-center justify-between border-0 px-5 pt-[calc(1rem+env(safe-area-inset-top))]">
          <DrawerTitle className="text-xl font-bold">메뉴</DrawerTitle>
          <DrawerClose aria-label="메뉴 닫기" className="flex size-11 items-center justify-center rounded-full border-0 bg-mcy-soft p-0 text-mcy-ink hover:bg-[#e6e8eb]">
            <X size={20} />
          </DrawerClose>
        </DrawerHeader>
        <nav aria-label="전체 메뉴" className="mx-4 mb-6 flex shrink-0 flex-col overflow-hidden rounded-2xl border border-solid border-mcy-line bg-white">
          {(admin ? [...items, ...adminItems] : items).map(({ path, label, icon: Icon, color }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              className="flex min-h-16 items-center gap-3 border-0 border-solid border-[#eff0f2] px-3.5 py-2 font-medium text-mcy-ink hover:bg-mcy-soft hover:text-mcy-ink aria-[current=page]:bg-mcy-selected aria-[current=page]:text-mcy-link [&+a]:border-t"
            >
              <span className={`flex size-9 shrink-0 items-center justify-center rounded-[10px] ${color}`}><Icon size={20} /></span>
              {label}
              <ChevronRight size={17} className="ml-auto text-[#82858a]" />
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={handleAccount}
          className="mx-4 mt-auto mb-[calc(1rem+env(safe-area-inset-bottom))] flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border-0 bg-mcy-blue font-semibold text-white hover:bg-[#154fbf]"
        >
          {admin ? <LogOut size={18} /> : <LogIn size={18} />}
          {admin ? "로그아웃" : "로그인"}
        </button>
      </DrawerContent>
    </Drawer>
  )
}

export default MenuDrawer
