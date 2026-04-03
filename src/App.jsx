// src/App.jsx
import { useEffect } from 'react'
import { AppProvider, useApp } from './context/AppContext'
import Layout       from './components/layout/Layout'
import Dashboard    from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Insights     from './pages/Insights'

// ─── App shell ────────────────────────────────────────────────────────────────
function AppShell() {
  const { state, actions } = useApp()
  const { activePage, theme } = state

  // Keep <html data-theme> in sync
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard':
        return (
          <Dashboard
            onNavigateToTransactions={() => actions.setPage('Transactions')}
          />
        )
      case 'Transactions':
        return <Transactions />
      case 'Insights':
        return <Insights />
      default:
        return (
          <Dashboard
            onNavigateToTransactions={() => actions.setPage('Transactions')}
          />
        )
    }
  }

  return <Layout>{renderPage()}</Layout>
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}