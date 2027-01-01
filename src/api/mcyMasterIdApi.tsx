import { doc, getDocFromServer } from "firebase/firestore"
import { db } from "../firebase"
import { MasterAccount } from "../types/MasterAccount"

const getMcyMasterIdApi = async (): Promise<MasterAccount> => {
  try {
    const masterInfoDocRef = doc(db, "masterAccount", "masterInfo")
    const snapshot = await getDocFromServer(masterInfoDocRef)
    const account = snapshot.data()
    if (typeof account?.id === "string" && typeof account.password === "string") {
      return { id: account.id, password: account.password }
    }
  } catch {
    throw new Error("로그인 정보를 불러오지 못했어요. 연결을 확인하고 다시 시도해주세요.")
  }
  throw new Error("관리자 계정 설정을 확인해주세요.")
}

// 탭마다 로그인 상태를 유지하고, 로그아웃하면 다른 탭의 이전 세션도 무효화한다.
const sessionKey = "mcy:adminSession"

export const loginAdmin = async ({ id, password }: MasterAccount, signal: AbortSignal) => {
  const account = await getMcyMasterIdApi()
  if (signal.aborted) return false
  if (!id || !password || account.id !== id || account.password !== password) {
    if (hasAdminSession()) logoutAdmin()
    return false
  }
  try {
    const session = localStorage.getItem(sessionKey) || crypto.getRandomValues(new Uint32Array(4)).join("-")
    localStorage.setItem(sessionKey, session)
    sessionStorage.setItem(sessionKey, session)
  } catch {
    throw new Error("로그인을 유지하려면 브라우저에서 사이트 데이터 저장을 허용해주세요.")
  }
  return true
}

export const logoutAdmin = () => {
  if (!hasAdminSession()) return
  sessionStorage.removeItem(sessionKey)
  localStorage.removeItem(sessionKey)
  localStorage.removeItem("admin")
}

export const hasAdminSession = () => {
  try {
    const session = sessionStorage.getItem(sessionKey)
    return Boolean(session && session === localStorage.getItem(sessionKey))
  } catch {
    // 브라우저가 저장소 접근을 차단해도 일반 화면은 열 수 있다.
    return false
  }
}
