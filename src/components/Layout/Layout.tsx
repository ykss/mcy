import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import PAGE_PATH from "../../constants/path"

import MainHeader from "../Main/MainHeader"
import MenuDrawer from "./MenuDrawer"

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation()
  const isRootPath = location.pathname === PAGE_PATH.LOGIN

  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false)
  const navigate = useNavigate()

  return (
    <div className="w-full h-full mx-auto bg-[#FFFCF6]">
      {!isRootPath && <MainHeader onMenuClick={() => setIsDrawerOpen(true)} />}
      <MenuDrawer open={isDrawerOpen} setOpen={setIsDrawerOpen} navigate={navigate} />
      <div className={`w-full mt-16 h-main-calc`}>{children}</div>
    </div>
  )
}

export default Layout
