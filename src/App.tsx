import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AppProvider } from "@/context/AppContext"
import { AppLayout } from "@/components/layout/AppLayout"
import LandingPage from "@/pages/LandingPage"
import AdvisorListPage from "@/pages/AdvisorListPage"
import AdvisorDetailPage from "@/pages/AdvisorDetailPage"
import CompanyDetailPage from "@/pages/CompanyDetailPage"
import RequestListPage from "@/pages/RequestListPage"
import ChatPage from "@/pages/ChatPage"
import SettingsPage from "@/pages/SettingsPage"

import LoginPage from "@/pages/LoginPage"

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<AppLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/advisors" element={<AdvisorListPage />} />
            <Route path="/advisors/:id" element={<AdvisorDetailPage />} />
            <Route path="/companies/:id" element={<CompanyDetailPage />} />
            <Route path="/requests" element={<RequestListPage />} />
            <Route path="/messages" element={<Navigate to="/requests" replace />} />
            <Route path="/messages/:id" element={<ChatPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
