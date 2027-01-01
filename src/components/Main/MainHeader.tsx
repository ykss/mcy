import { Menu } from "lucide-react"
import McyLogo from "./McyLogo"

const MainHeader = ({ onMenuClick, title }: { onMenuClick: () => void; title?: string }) => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-solid border-mcy-line bg-white">
    <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 min-[480px]:px-5">
      <McyLogo />
      {title && <h1 className="ml-3 mr-auto truncate border-0 border-l border-solid border-[#e0e1e4] pl-3 text-xl font-bold tracking-tight text-[#202124]">{title}</h1>}
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="메뉴 열기"
        aria-haspopup="dialog"
        className="flex size-11 shrink-0 items-center justify-center rounded-full border-0 bg-transparent p-0 text-[#505259] hover:bg-mcy-soft"
      >
        <Menu size={21} />
      </button>
    </div>
  </header>
)

export default MainHeader
