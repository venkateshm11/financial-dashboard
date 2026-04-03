// src/components/insights/SpendingObservations.jsx
import InsightCard from './InsightCard'
import {
  useApp,
  getMonthlyData,
  getSpendingByCategory,
  getTotalIncome,
  getTotalExpenses,
} from '../../context/AppContext'
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../data/mockData'

const fmt = (v) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(v)

// ─── Generate smart observations from the data ────────────────────────────────
function generateObservations(transactions) {
  const observations = []
  const monthly      = getMonthlyData(transactions, 6)
  const categories   = getSpendingByCategory(transactions, CATEGORY_COLORS)
  const income       = getTotalIncome(transactions)
  const expenses     = getTotalExpenses(transactions)
  const balance      = income - expenses
  const savingsRate  = income > 0 ? (balance / income) * 100 : 0

  // 1. Overall savings health
  if (savingsRate >= 30) {
    observations.push({
      icon:    '🏆',
      color:   'var(--accent)',
      bg:      'var(--accent-dim)',
      border:  'rgba(0,229,160,0.25)',
      title:   'Excellent savings rate',
      detail:  `You are saving ${savingsRate.toFixed(1)}% of your income. Financial experts recommend 20%+ — you're well above target.`,
    })
  } else if (savingsRate >= 20) {
    observations.push({
      icon:    '✅',
      color:   'var(--accent)',
      bg:      'var(--accent-dim)',
      border:  'rgba(0,229,160,0.25)',
      title:   'Good savings rate',
      detail:  `You are saving ${savingsRate.toFixed(1)}% of your income — right at the recommended 20% target.`,
    })
  } else if (savingsRate >= 0) {
    observations.push({
      icon:    '⚠️',
      color:   'var(--yellow)',
      bg:      'var(--yellow-dim)',
      border:  'rgba(255,209,102,0.25)',
      title:   'Low savings rate',
      detail:  `You are saving only ${savingsRate.toFixed(1)}% of your income. Aim for at least 20% by reducing discretionary spending.`,
    })
  } else {
    observations.push({
      icon:    '❌',
      color:   'var(--red)',
      bg:      'var(--red-dim)',
      border:  'rgba(255,77,106,0.25)',
      title:   'Spending exceeds income',
      detail:  `You are spending more than you earn. Consider reviewing your largest expense categories immediately.`,
    })
  }

  // 2. Top spending category warning
  if (categories.length > 0) {
    const top    = categories[0]
    const topPct = expenses > 0 ? (top.value / expenses) * 100 : 0
    if (topPct > 35) {
      observations.push({
        icon:    CATEGORY_ICONS[top.name] || '📦',
        color:   top.color,
        bg:      `${top.color}18`,
        border:  `${top.color}33`,
        title:   `${top.name} is dominant`,
        detail:  `${top.name} accounts for ${topPct.toFixed(1)}% of your total expenses (${fmt(top.value)}). Consider if this aligns with your priorities.`,
      })
    }
  }

  // 3. Month-on-month expense change
  if (monthly.length >= 2) {
    const last = monthly[monthly.length - 1]
    const prev = monthly[monthly.length - 2]
    if (prev.expenses > 0) {
      const change    = ((last.expenses - prev.expenses) / prev.expenses) * 100
      const increased = change > 0
      if (Math.abs(change) > 5) {
        observations.push({
          icon:   increased ? '📈' : '📉',
          color:  increased ? 'var(--red)' : 'var(--accent)',
          bg:     increased ? 'var(--red-dim)' : 'var(--accent-dim)',
          border: increased ? 'rgba(255,77,106,0.25)' : 'rgba(0,229,160,0.25)',
          title:  `Expenses ${increased ? 'up' : 'down'} this month`,
          detail: `Compared to ${prev.month}, your expenses ${increased ? 'increased' : 'decreased'} by ${Math.abs(change).toFixed(1)}% in ${last.month}. ${
            increased
              ? 'Keep an eye on your discretionary spending.'
              : 'Great work reducing your expenses!'}`,
        })
      }
    }
  }

  // 4. Income consistency
  const incomeMonths    = monthly.filter(m => m.income > 0)
  const avgMonthIncome  = incomeMonths.length
    ? incomeMonths.reduce((s, m) => s + m.income, 0) / incomeMonths.length
    : 0
  if (incomeMonths.length >= 2 && avgMonthIncome > 0) {
    const variance = incomeMonths.map(m =>
      Math.abs(m.income - avgMonthIncome) / avgMonthIncome * 100
    )
    const avgVariance = variance.reduce((s, v) => s + v, 0) / variance.length
    if (avgVariance < 10) {
      observations.push({
        icon:   '💼',
        color:  'var(--blue)',
        bg:     'var(--blue-dim)',
        border: 'rgba(77,159,255,0.25)',
        title:  'Stable income pattern',
        detail: `Your income is very consistent month-to-month (avg variance ${avgVariance.toFixed(1)}%). This makes it easier to plan and budget effectively.`,
      })
    } else if (avgVariance > 25) {
      observations.push({
        icon:   '📊',
        color:  'var(--yellow)',
        bg:     'var(--yellow-dim)',
        border: 'rgba(255,209,102,0.25)',
        title:  'Variable income detected',
        detail: `Your income varies significantly each month (avg variance ${avgVariance.toFixed(1)}%). Consider building an emergency fund of 3–6 months of expenses.`,
      })
    }
  }

  // 5. Rent burden check
  const rentData = categories.find(c => c.name === 'Rent')
  if (rentData && income > 0) {
    const rentPct = (rentData.value / income) * 100
    if (rentPct > 33) {
      observations.push({
        icon:   '🏠',
        color:  'var(--orange)',
        bg:     'var(--orange-dim)',
        border: 'rgba(255,159,67,0.25)',
        title:  'High rent-to-income ratio',
        detail: `Rent is ${rentPct.toFixed(1)}% of your income. The recommended limit is 30%. Consider reviewing your housing costs.`,
      })
    } else {
      observations.push({
        icon:   '🏠',
        color:  'var(--accent)',
        bg:     'var(--accent-dim)',
        border: 'rgba(0,229,160,0.25)',
        title:  'Healthy rent-to-income ratio',
        detail: `Rent is ${rentPct.toFixed(1)}% of your income — within the recommended 30% limit.`,
      })
    }
  }

  // 6. Investment habit
  const investData = categories.find(c =>
    c.name === 'Investment'
  )
  if (investData) {
    const investPct = income > 0 ? (investData.value / income) * 100 : 0
    observations.push({
      icon:   '📈',
      color:  'var(--purple)',
      bg:     'var(--purple-dim)',
      border: 'rgba(180,125,255,0.25)',
      title:  'Investment habit detected',
      detail: `You are investing ${fmt(investData.value)} (${investPct.toFixed(1)}% of income). ${
        investPct >= 15
          ? 'This is above the recommended 15% — excellent habit!'
          : 'Try to grow this towards 15% of your income for long-term wealth.'}`,
    })
  }

  return observations.slice(0, 6)
}

// ─── Observations Component ───────────────────────────────────────────────────
export default function SpendingObservations() {
  const { state }      = useApp()
  const observations   = generateObservations(state.transactions)

  return (
    <InsightCard
      title="Smart Observations"
      subtitle="Auto-generated insights from your data"
      icon="🤖"
      accent="var(--purple)"
      delay={0.20}
      fullWidth
    >
      {observations.length === 0 ? (
        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize:   '0.82rem',
          color:      'var(--text-muted)',
          textAlign:  'center',
          padding:    '20px 0',
        }}>
          Add more transactions to generate insights
        </p>
      ) : (
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap:                 '12px',
        }}>
          {observations.map((obs, idx) => (
            <div
              key={idx}
              style={{
                background:    obs.bg,
                border:        `1px solid ${obs.border}`,
                borderRadius:  'var(--radius-md)',
                padding:       '14px 16px',
                display:       'flex',
                gap:           '12px',
                alignItems:    'flex-start',
                opacity:        0,
                animation:     'fadeIn 0.35s ease forwards',
                animationDelay:`${0.2 + idx * 0.06}s`,
                transition:    'transform var(--transition)',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <span style={{ fontSize: '1.3rem', flexShrink: 0, lineHeight: 1.2 }}>
                {obs.icon}
              </span>
              <div>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize:   '0.82rem',
                  fontWeight: 600,
                  color:      obs.color,
                  marginBottom:'4px',
                }}>
                  {obs.title}
                </p>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize:   '0.76rem',
                  color:      'var(--text-secondary)',
                  lineHeight: 1.5,
                }}>
                  {obs.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </InsightCard>
  )
}