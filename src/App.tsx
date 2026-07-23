import { useState } from "react"
import { AppLayout } from "@/components/app-layout"
import { LoginPage } from "@/pages/login"
import { OnboardingPage } from "@/pages/onboarding"
import { DashboardPage } from "@/pages/dashboard"
import { CreditPage } from "@/pages/credit"
import { InvestmentsPage } from "@/pages/investments"
import { AssistantPage } from "@/pages/assistant"
import { AnalyticsPage } from "@/pages/analytics"
import { SettingsPage } from "@/pages/settings"
import type { PageId } from "@/lib/data"

export function App() {
  // Keep the app starting on the login flow by default.
  const [page, setPage] = useState<PageId>("login")

  const handleNavigate = (next: PageId) => setPage(next)

  if (page === "login") {
    return <LoginPage onNavigate={handleNavigate} />
  }

  if (page === "onboarding") {
    return <OnboardingPage onNavigate={handleNavigate} />
  }

  return (
    <AppLayout currentPage={page} onNavigate={handleNavigate}>
      {page === "dashboard" && <DashboardPage onNavigate={handleNavigate} />}
      {page === "credit" && <CreditPage onNavigate={handleNavigate} />}
      {page === "investments" && <InvestmentsPage onNavigate={handleNavigate} />}
      {page === "assistant" && <AssistantPage />}
      {page === "analytics" && <AnalyticsPage />}
      {page === "settings" && <SettingsPage onNavigate={handleNavigate} />}
    </AppLayout>
  )
}

export default App
