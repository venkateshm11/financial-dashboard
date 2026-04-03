// src/pages/Insights.jsx
import { useApp, getTotalIncome, getTotalExpenses, getBalance } from '../context/AppContext'
import InsightCard          from '../components/insights/InsightCard'
import TopCategories        from '../components/insights/TopCategories'
import MonthlyComparison    from '../components/insights/MonthlyComparison'
import SavingsTrend         from '../components/insights/SavingsTrend'
import SpendingObservations from '../components/insights/SpendingObservations'

const fmt = (v) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(v)

// ─── Quick stat bar at top ────────────────────────────────────────────────────
function QuickStats() {
  const { state } = useApp()
  const { transactions } = state

  const income   = getTotalIncome(transactions)
  const expenses = getTotalExpenses(transactions)
  const balance  = getBalance(transactions)
  const txCount  = transactions.length
  const months   = 6

  const avgMonthlyExpense = expenses / months
  const avgMonthlyIncome  = income  / months
  const savingsRate       = income > 0 ? ((balance / income) * 100).toFixed(1) : '0.0'

  const stats = [
    {
      label:  'Avg Monthly Income',
      value:  fmt(avgMonthlyIncome),
      color:  'var(--accent)',
      icon:   '💰',
      delay:  0.00,
    },
    {
      label:  'Avg Monthly Expense',
      value:  fmt(avgMonthlyExpense),
      color:  'var(--red)',
      icon:   '💸',
      delay:  0.04,
    },
    {
      label:  'Overall Savings Rate',
      value:  `${savingsRate}%`,
      color:  Number(savingsRate) >= 20 ? 'var(--accent)' : 'var(--yellow)',
      icon:   '📊',
      delay:  0.08,
    },
    {
      label:  'Total Transactions',
      value:  txCount,
      color:  'var(--blue)',
      icon:   '🧾',
      delay:  0.12,
    },
  ]

  return (
    <div style={{
      display:             'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap:                 '14px',
      marginBottom:        '8px',
    }}>
      {stats.map(({ label, value, color, icon, delay }) => (
        <div
          key={label}
          style={{
            background:    'var(--bg-surface)',
            border:        '1px solid var(--border)',
            borderRadius:  'var(--radius-md)',
            padding:       '16px 18px',
            display:       'flex',
            alignItems:    'center',
            gap:           '14px',
            boxShadow:     'var(--shadow-card)',
            opacity:        0,
            animation:     'fadeIn 0.35s ease forwards',
            animationDelay:`${delay}s`,
            transition:    'border-color var(--transition)',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = color}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          {/* Icon */}
          <div style={{
            width:          '40px',
            height:         '40px',
            borderRadius:   'var(--radius-sm)',
            background:     'var(--bg-subtle)',
            border:         '1px solid var(--border)',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            fontSize:       '1.2rem',
            flexShrink:     0,
          }}>
            {icon}
          </div>

          {/* Text */}
          <div style={{ minWidth: 0 }}>
            <p style={{
              fontFamily:   'var(--font-mono)',
              fontSize:     'clamp(1rem, 2vw, 1.2rem)',
              fontWeight:   700,
              color,
              letterSpacing:'-0.3px',
              lineHeight:   1.1,
              overflow:     'hidden',
              textOverflow: 'ellipsis',
              whiteSpace:   'nowrap',
            }}>
              {value}
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize:   '0.72rem',
              color:      'var(--text-muted)',
              marginTop:  '3px',
            }}>
              {label}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Insights Page ────────────────────────────────────────────────────────────
export default function Insights() {
  const { state } = useApp()

  // Guard: no transactions
  if (state.transactions.length === 0) {
    return (
      <div style={{
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        minHeight:      '60vh',
        gap:            '16px',
      }}>
        <span style={{ fontSize: '3rem' }}>📭</span>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize:   '1.1rem',
          fontWeight: 600,
          color:      'var(--text-secondary)',
        }}>
          No data to analyse yet
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize:   '0.8rem',
          color:      'var(--text-muted)',
        }}>
          Add transactions to start seeing insights
        </p>
      </div>
    )
  }

  return (
    <div style={{
      display:       'flex',
      flexDirection: 'column',
      gap:           '20px',
      paddingBottom: '32px',
    }}>

      {/* ── Quick stats row ── */}
      <QuickStats />

      {/* ── Main grid ── */}
      <div style={{
        display:             'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap:                 '20px',
      }}>
        {/* Top categories */}
        <TopCategories />

        {/* Savings trend */}
        <SavingsTrend />

        {/* Monthly comparison — full width */}
        <MonthlyComparison />

        {/* Smart observations — full width */}
        <SpendingObservations />
      </div>
    </div>
  )
}