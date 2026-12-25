import { doc, getDoc } from "firebase/firestore"
import { db } from "../firebase"
import { MasterAccount } from "../types/MasterAccount"

const getMcyMasterIdApi = async (): Promise<MasterAccount | undefined> => {
  try {
    // 'masterAccount' 컬렉션의 'masterInfo' 문서 참조
    const masterInfoDocRef = doc(db, "masterAccount", "masterInfo")

    // 문서 데이터 가져오기
    const masterInfoDocSnap = await getDoc(masterInfoDocRef)

    // 문서가 존재하면 데이터를 반환
    return masterInfoDocSnap.data() as MasterAccount
  } catch (error) {
    console.error("문서 가져오기 에러: ", error)
    return undefined
  }
}

// 관리자 명단은 이 탭에서 로그인을 마친 세션에서만 연다.
let signedIn = false

export const loginAdmin = async ({ id, password }: MasterAccount) => {
  const account = await getMcyMasterIdApi()
  signedIn = Boolean(id && password && account?.id === id && account.password === password)
  localStorage.setItem("admin", String(signedIn))
  return signedIn
}

export const logoutAdmin = () => {
  signedIn = false
  localStorage.removeItem("admin")
}

export const hasAdminSession = () => signedIn && localStorage.getItem("admin") === "true"
