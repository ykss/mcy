import { hasAdminSession, logoutAdmin } from "../../api/mcyMasterIdApi"
import { Drawer, DrawerContent, DrawerHeader, DrawerFooter } from "../../components/ui/drawer"
import { MenuDrawerProps } from "../../types/MenuDrawer"
import PAGE_PATH from "../../constants/path"
import { X } from "lucide-react"

const MenuDrawer = ({ open, setOpen, navigate }: MenuDrawerProps) => {
  const admin = hasAdminSession()

  const toggleDrawer = () => {
    setOpen(false)
  }

  const handleNavigate = (path: string) => {
    setOpen(false)
    navigate(path)
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerContent className="overflow-y-auto">
        <div className="absolute right-1 top-3 text-black">
          <X className="text-[15px]" onClick={toggleDrawer} />
        </div>
        <DrawerHeader className="mt-[60px]">
          <div className="w-[100%] flex flex-col gap-4">
            <div className={"ml-[10px]"} onClick={() => handleNavigate(admin ? PAGE_PATH.ATTENDANCE_CHECK : PAGE_PATH.ATTENDANCE_STATUS)}>
              <div className="flex flex-row w-[100%] gap-3">
                <div className="flex justify-center items-center w-[30%]">
                  <div className="w-[90%] h-[35%] bg-[#b4dfc3] border-[1px] py-3 border-solid border-black rounded-[22px]" />
                </div>
                <div className="w-[30%]">
                  <p className=" font-['Noto_Sans'] font-semibold text-[24px] ">출석</p>
                </div>
              </div>
            </div>
            <div className={"ml-[10px]"} onClick={() => handleNavigate(PAGE_PATH.BIRTHDAY)}>
              <div className="flex flex-row w-[100%] gap-3">
                <div className="flex justify-center items-center w-[30%]">
                  <div className="w-[90%] h-[30%] bg-[#f3c5c5] border-[1px] py-3 border-solid  border-black rounded-[22px]" />
                </div>
                <div className="w-[30%]">
                  <p className=" font-['Noto_Sans'] font-semibold text-[24px] ">생일</p>
                </div>
              </div>
            </div>
            {admin && (
              <button
                className="ml-[10px] flex w-full items-center gap-3 text-left"
                onClick={() => handleNavigate(PAGE_PATH.ANNUAL_ATTENDANCE)}
              >
                <span className="flex w-[30%] justify-center">
                  <span className="w-[90%] rounded-[22px] border border-black bg-[#F6E4A4] py-3" />
                </span>
                <span className="text-[24px] font-semibold">연간 출석률</span>
              </button>
            )}
            {admin && (
              <div className={"ml-[10px]"} onClick={() => handleNavigate(PAGE_PATH.CELL_MANAGEMENT)}>
                <div className="flex flex-row w-[100%] gap-3">
                  <div className="flex justify-center items-center w-[30%]">
                    <div className="w-[90%] h-[30%] bg-[#DCD5F7] border-[1px] py-3 border-solid border-black rounded-[22px]" />
                  </div>
                  <div className="flex-1">
                    <p className=" font-['Noto_Sans'] font-semibold text-[24px] ">셀·셀원 관리</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </DrawerHeader>

        <DrawerFooter className="flex flex-row justify-end gap-2 mr-[23px] mt-12">
          <div
            className="font-['Noto_Sans'] font-semibold text-[16px] text-black"
            onClick={() => {
              logoutAdmin()
              handleNavigate(PAGE_PATH.LOGIN)
            }}>
            {admin ? "로그아웃" : "로그인"}
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export default MenuDrawer
