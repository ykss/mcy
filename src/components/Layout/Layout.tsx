import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import PAGE_PATH from "../../constants/path"

import MainHeader from "../Main/MainHeader"
import MenuDrawer from "./MenuDrawer"

const Layout = ({ children, title }: { children: React.ReactNode; title?: string }) => {
  const location = useLocation()
  const isRootPath = location.pathname === PAGE_PATH.LOGIN

  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false)
  const navigate = useNavigate()

  return (
    <div className="min-h-dvh bg-mcy-canvas text-mcy-ink">
      {!isRootPath && <MainHeader title={title} onMenuClick={() => setIsDrawerOpen(true)} />}
      <MenuDrawer open={isDrawerOpen} setOpen={setIsDrawerOpen} navigate={navigate} />
      <div className={isRootPath ? "flex min-h-dvh flex-col" : "pt-16"}>{children}</div>
    </div>
  )
}

export default Layout
