import { Link } from "react-router-dom"
import logo from "../../assets/images/Login/MCYICON.svg"
import PAGE_PATH from "../../constants/path"

const McyLogo = () => (
  <Link
    to={PAGE_PATH.MAIN}
    aria-label="MCY 메인으로 이동"
    onClick={() => window.scrollTo(0, 0)}
    className="flex min-h-11 items-center gap-2 text-xl font-bold tracking-[0.08em] text-[#194833] hover:text-[#23543f]"
  >
    <img src={logo} alt="" className="size-8" />
    MCY
  </Link>
)

export default McyLogo
