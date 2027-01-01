import { Menu } from "lucide-react"
import type { ReactNode } from "react"
import McyLogo from "./McyLogo"

interface MainHeaderProps {
  title: string
  onMenuClick?: () => void
  children?: ReactNode
}

const MainHeader = ({ title, onMenuClick, children }: MainHeaderProps) => (
  <header>
    <div data-html2canvas-ignore className="mb-4 flex items-center justify-between">
      <McyLogo />
      {onMenuClick && (
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="메뉴 열기"
          aria-haspopup="dialog"
          className="flex size-11 shrink-0 items-center justify-center rounded-full border-0 bg-transparent p-0 text-[#505259] hover:bg-mcy-soft"
        >
          <Menu size={21} />
        </button>
      )}
    </div>
    <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
      <h1 className="text-[32px] font-bold">{title}</h1>
      {children}
    </div>
  </header>
)

export default MainHeader
