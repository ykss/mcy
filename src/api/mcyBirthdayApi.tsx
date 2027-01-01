import { doc, getDoc } from "firebase/firestore"
import { db } from "../firebase"
import type { BirthdayInfo } from "../types/BirthdayInfo"

const McyBirthdayApi = async (): Promise<BirthdayInfo[]> => {
  try {
    // 특정 문서(BirthDayList)를 가져오기
    const docRef = doc(db, "birthDay", "BirthDayList")
    const docSnap = await getDoc(docRef)

    if (!docSnap.exists()) return []
    const entries: unknown = docSnap.data().birthDayInfo
    if (entries == null) return []
    if (!Array.isArray(entries)) throw new Error("생일 명단 형식을 확인해주세요.")

    return entries.filter((entry): entry is BirthdayInfo =>
      typeof entry?.date === "string" && typeof entry.name === "string" && entry.name.trim().length > 0
    )
  } catch (error) {
    console.error("문서 가져오기 에러: ", error)
    throw error
  }
}

export { McyBirthdayApi, type BirthdayInfo }
