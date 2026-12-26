import { Menu } from "lucide-react"
import McyLogo from "./McyLogo"

const MainHeader = ({ onMenuClick }: { onMenuClick: () => void }) => (
  <header className="fixed inset-x-0 top-0 z-50 border-b border-solid border-[#e5ebe5] bg-[#fafbf8]/95 backdrop-blur-md">
    <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5 min-[768px]:px-9">
      <McyLogo />
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="메뉴 열기"
        aria-haspopup="dialog"
        className="flex size-11 items-center justify-center rounded-full border border-solid border-[#dce6dd] bg-white p-0 text-[#23543f] hover:border-[#799e87]"
      >
        <Menu size={21} />
      </button>
    </div>
  </header>
)

export default MainHeader
