import { useState, type ReactNode } from "react"
import { useNavigate } from "react-router-dom"
import MainHeader from "../Main/MainHeader"
import MenuDrawer from "./MenuDrawer"

interface LayoutProps {
  children: ReactNode
  title?: string
  action?: ReactNode
  captureId?: string
}

const Layout = ({ children, title, action, captureId }: LayoutProps) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="min-h-dvh bg-mcy-canvas text-mcy-ink">
      {title ? (
        <main id={captureId} className="mx-auto min-h-dvh max-w-4xl bg-mcy-paper px-5 pt-4 tracking-tight min-[768px]:px-9 min-[768px]:pt-7">
          <MainHeader title={title} onMenuClick={() => setIsDrawerOpen(true)}>{action}</MainHeader>
          {children}
        </main>
      ) : (
        <div className="flex min-h-dvh flex-col">{children}</div>
      )}
      <MenuDrawer open={isDrawerOpen} setOpen={setIsDrawerOpen} navigate={navigate} />
    </div>
  )
}

export default Layout
