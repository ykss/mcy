import { Cake, ChartColumn, ChevronRight, ClipboardCheck, LogIn, LogOut, Newspaper, Users, X } from "lucide-react"
import { NavLink } from "react-router-dom"
import { hasAdminSession, logoutAdmin } from "../../api/mcyMasterIdApi"
import PAGE_PATH from "../../constants/path"
import type { MenuDrawerProps } from "../../types/MenuDrawer"
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle } from "../ui/drawer"

const MenuDrawer = ({ open, setOpen, navigate }: MenuDrawerProps) => {
  const admin = hasAdminSession()
  const items = [
    { path: PAGE_PATH.MAIN, label: "소식", icon: Newspaper, color: "bg-[#ddf5ca] text-[#195037]" },
    { path: admin ? PAGE_PATH.ATTENDANCE_CHECK : PAGE_PATH.ATTENDANCE_STATUS, label: "출석", icon: ClipboardCheck, color: "bg-[#d8f0e1] text-[#226549]" },
    { path: PAGE_PATH.BIRTHDAY, label: "생일", icon: Cake, color: "bg-[#fbe4e4] text-[#984b53]" },
  ]
  const adminItems = [
    { path: PAGE_PATH.ANNUAL_ATTENDANCE, label: "연간 출석률", icon: ChartColumn, color: "bg-[#fbefce] text-[#865a20]" },
    { path: PAGE_PATH.CELL_MANAGEMENT, label: "셀·셀원 관리", icon: Users, color: "bg-[#eee9fa] text-[#674e92]" },
  ]

  const handleAccount = () => {
    logoutAdmin()
    setOpen(false)
    navigate(PAGE_PATH.LOGIN)
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerContent aria-describedby={undefined} className="w-[85%] max-w-sm overflow-y-auto border-0 bg-[#fafbf8] text-[#15261e]">
        <DrawerHeader className="flex items-center justify-between border-0 px-5 pt-[calc(1rem+env(safe-area-inset-top))]">
          <DrawerTitle className="text-xl font-bold">메뉴</DrawerTitle>
          <DrawerClose aria-label="메뉴 닫기" className="flex size-11 items-center justify-center rounded-full border-0 bg-[#eaf3e8] p-0 text-[#194833]">
            <X size={20} />
          </DrawerClose>
        </DrawerHeader>
        <nav aria-label="전체 메뉴" className="flex flex-col gap-2 px-4 pb-5">
          {(admin ? [...items, ...adminItems] : items).map(({ path, label, icon: Icon, color }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-2xl bg-white p-3 font-semibold text-[#263e31] hover:text-[#174c36] aria-[current=page]:bg-[#e6f2e3]"
            >
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${color}`}><Icon size={20} /></span>
              {label}
              <ChevronRight size={17} className="ml-auto text-[#65776d]" />
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={handleAccount}
          className="mx-4 mt-auto mb-[calc(1rem+env(safe-area-inset-bottom))] flex min-h-12 items-center justify-center gap-2 rounded-2xl border-0 bg-[#194833] text-white"
        >
          {admin ? <LogOut size={18} /> : <LogIn size={18} />}
          {admin ? "로그아웃" : "로그인"}
        </button>
      </DrawerContent>
    </Drawer>
  )
}

export default MenuDrawer
