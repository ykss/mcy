import { useAdminSession } from "./hooks/useAdminSession"
import "./index.css"
import "./App.css"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { Login, Main, BirthDay, AttendanceCheck, AttendanceStatus, CellManagement, AnnualAttendance } from "./pages/index"
import PAGE_PATH from "./constants/path"

const AdminAttendance = ({ children }: { children: React.ReactNode }) =>
  useAdminSession() ? children : <Navigate to={PAGE_PATH.ATTENDANCE_STATUS} replace />

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={PAGE_PATH.MAIN} element={<Main />} />
        <Route path={PAGE_PATH.LOGIN} element={<Login />} />
        <Route path={PAGE_PATH.BIRTHDAY} element={<BirthDay />} />
        <Route path={PAGE_PATH.ATTENDANCE_CHECK} element={<AdminAttendance><AttendanceCheck /></AdminAttendance>} />
        <Route path={PAGE_PATH.ANNUAL_ATTENDANCE} element={<AdminAttendance><AnnualAttendance /></AdminAttendance>} />
        <Route path={PAGE_PATH.ATTENDANCE_STATUS} element={<AttendanceStatus />} />
        <Route path={PAGE_PATH.CELL_MANAGEMENT} element={<CellManagement />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
