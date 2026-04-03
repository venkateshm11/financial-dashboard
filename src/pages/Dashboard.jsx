// src/pages/Dashboard.jsx
import SummaryCards      from '../components/dashboard/SummaryCards'
import BalanceTrend      from '../components/dashboard/BalanceTrend'
import SpendingBreakdown from '../components/dashboard/SpendingBreakdown'
import RecentTransactions from '../components/dashboard/RecentTransactions'

export default function Dashboard({ onNavigateToTransactions }) {
  return (
    <div style={{
      display:       'flex',
      flexDirection: 'column',
      gap:           '24px',
      paddingBottom: '32px',
    }}>
      {/* ── Summary Cards ── */}
      <SummaryCards />

      {/* ── Main grid ── */}
      <div style={{
        display:                'grid',
        gridTemplateColumns:    'repeat(auto-fit, minmax(400px, 1fr))',
        gap:                    '24px',
        '@media (max-width: 768px)': {
          gridTemplateColumns: '1fr',
        },
      }}>
        {/* Balance Trend */}
        <BalanceTrend />

        {/* Spending Breakdown */}
        <SpendingBreakdown />
      </div>

      {/* ── Recent Transactions ── */}
      <RecentTransactions onNavigate={onNavigateToTransactions} />
    </div>
  )
}