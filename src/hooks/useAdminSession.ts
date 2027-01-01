import { useSyncExternalStore } from "react"
import { hasAdminSession } from "../api/mcyMasterIdApi"

const subscribe = (refresh: () => void) => {
  window.addEventListener("storage", refresh)
  window.addEventListener("pageshow", refresh)
  return () => {
    window.removeEventListener("storage", refresh)
    window.removeEventListener("pageshow", refresh)
  }
}

export const useAdminSession = () => useSyncExternalStore(subscribe, hasAdminSession)
