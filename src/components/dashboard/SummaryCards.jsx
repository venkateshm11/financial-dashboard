// src/components/dashboard/SummaryCards.jsx
import { useEffect, useState } from 'react'
import { useApp, getTotalIncome, getTotalExpenses, getBalance } from '../../context/AppContext'

// ─── Animated number counter ─────────────────────────────────────────────────
function useCountUp(target, duration = 1200) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (target === 0) { setDisplay(0); return }
    let start     = 0
    const step    = target / (duration / 16)
    const timer   = setInterval(() => {
      start += step
      if (start >= target) {
        setDisplay(target)
        clearInterval(timer)
      } else {
        setDisplay(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration])

  return display
}

// ─── Format rupees ────────────────────────────────────────────────────────────
function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style:    'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

// ─── Single card ─────────────────────────────────────────────────────────────
function SummaryCard({ title, amount, subtitle, color, bgColor, borderColor, icon, delay = 0 }) {
  const animated = useCountUp(amount)

  return (
    <div
      style={{
        background:    'var(--bg-surface)',
        border:        `1px solid ${borderColor}`,
        borderRadius:  'var(--radius-lg)',
        padding:       '22px 24px',
        display:       'flex',
        flexDirection: 'column',
        gap:           '12px',
        boxShadow:     'var(--shadow-card)',
        opacity:       0,
        animation:     `fadeIn 0.4s ease forwards`,
        animationDelay: `${delay}s`,
        transition:    'border-color var(--transition), transform var(--transition)',
        cursor:        'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform   = 'translateY(-2px)'
        e.currentTarget.style.borderColor = color
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform   = 'translateY(0)'
        e.currentTarget.style.borderColor = borderColor
      }}
    >
      {/* Top row: title + icon */}
      <div
        style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize:   '0.8rem',
            fontWeight: 500,
            color:      'var(--text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          {title}
        </p>

        {/* Icon circle */}
        <div
          style={{
            width:          '36px',
            height:         '36px',
            borderRadius:   '50%',
            background:     bgColor,
            border:         `1px solid ${borderColor}`,
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            fontSize:       '1.1rem',
            flexShrink:     0,
          }}
        >
          {icon}
        </div>
      </div>

      {/* Amount */}
      <div>
        <p
          style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      'clamp(1.3rem, 2.5vw, 1.75rem)',
            fontWeight:    700,
            color:         color,
            letterSpacing: '-0.5px',
            lineHeight:    1.1,
          }}
        >
          {formatINR(animated)}
        </p>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize:   '0.75rem',
            color:      'var(--text-muted)',
            marginTop:  '4px',
          }}
        >
          {subtitle}
        </p>
      </div>
    </div>
  )
}

// ─── Summary Cards Grid ───────────────────────────────────────────────────────
export default function SummaryCards() {
  const { state } = useApp()
  const { transactions } = state

  const income   = getTotalIncome(transactions)
  const expenses = getTotalExpenses(transactions)
  const balance  = getBalance(transactions)
  const savings  = income > 0 ? Math.round((balance / income) * 100) : 0

  const cards = [
    {
      title:       'Total Balance',
      amount:      balance,
      subtitle:    'Net across all time',
      color:       balance >= 0 ? 'var(--accent)' : 'var(--red)',
      bgColor:     balance >= 0 ? 'var(--accent-dim)' : 'var(--red-dim)',
      borderColor: balance >= 0 ? 'rgba(0,229,160,0.25)' : 'rgba(255,77,106,0.25)',
      icon:        '💰',
      delay:       0.05,
    },
    {
      title:       'Total Income',
      amount:      income,
      subtitle:    'All income sources',
      color:       'var(--accent)',
      bgColor:     'var(--accent-dim)',
      borderColor: 'rgba(0,229,160,0.2)',
      icon:        '📈',
      delay:       0.10,
    },
    {
      title:       'Total Expenses',
      amount:      expenses,
      subtitle:    'All spending categories',
      color:       'var(--red)',
      bgColor:     'var(--red-dim)',
      borderColor: 'rgba(255,77,106,0.2)',
      icon:        '📉',
      delay:       0.15,
    },
    {
      title:       'Savings Rate',
      amount:      savings,
      subtitle:    '% of income saved',
      color:       savings >= 20 ? 'var(--blue)' : 'var(--yellow)',
      bgColor:     savings >= 20 ? 'var(--blue-dim)' : 'var(--yellow-dim)',
      borderColor: savings >= 20 ? 'rgba(77,159,255,0.2)' : 'rgba(255,209,102,0.2)',
      icon:        '🎯',
      delay:       0.20,
      isSavings:   true,
    },
  ]

  return (
    <div
      style={{
        display:             'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap:                 '16px',
      }}
    >
      {cards.map((card) =>
        card.isSavings ? (
          // Savings rate shows % not ₹
          <SavingsCard key={card.title} {...card} savings={savings} />
        ) : (
          <SummaryCard key={card.title} {...card} />
        )
      )}
    </div>
  )
}

// ─── Special savings rate card (shows % not currency) ────────────────────────
function SavingsCard({ title, subtitle, color, bgColor, borderColor, icon, savings, delay }) {
  const animated = useCountUp(savings)

  return (
    <div
      style={{
        background:    'var(--bg-surface)',
        border:        `1px solid ${borderColor}`,
        borderRadius:  'var(--radius-lg)',
        padding:       '22px 24px',
        display:       'flex',
        flexDirection: 'column',
        gap:           '12px',
        boxShadow:     'var(--shadow-card)',
        opacity:       0,
        animation:     'fadeIn 0.4s ease forwards',
        animationDelay:`${delay}s`,
        transition:    'border-color var(--transition), transform var(--transition)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform   = 'translateY(-2px)'
        e.currentTarget.style.borderColor = color
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform   = 'translateY(0)'
        e.currentTarget.style.borderColor = borderColor
      }}
    >
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <p style={{
          fontFamily:'var(--font-body)', fontSize:'0.8rem', fontWeight:500,
          color:'var(--text-secondary)', textTransform:'uppercase', letterSpacing:'0.5px',
        }}>
          {title}
        </p>
        <div style={{
          width:'36px', height:'36px', borderRadius:'50%',
          background:bgColor, border:`1px solid ${borderColor}`,
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:'1.1rem', flexShrink:0,
        }}>
          {icon}
        </div>
      </div>

      <div>
        <p style={{
          fontFamily:'var(--font-mono)',
          fontSize:'clamp(1.3rem, 2.5vw, 1.75rem)',
          fontWeight:700, color, letterSpacing:'-0.5px', lineHeight:1.1,
        }}>
          {animated}%
        </p>

        {/* Progress bar */}
        <div style={{
          marginTop:'8px', height:'4px',
          background:'var(--bg-subtle)', borderRadius:'99px', overflow:'hidden',
        }}>
          <div style={{
            height:     '100%',
            width:      `${Math.min(savings, 100)}%`,
            background: color,
            borderRadius:'99px',
            transition: 'width 1.2s ease',
          }} />
        </div>

        <p style={{
          fontFamily:'var(--font-body)', fontSize:'0.75rem',
          color:'var(--text-muted)', marginTop:'4px',
        }}>
          {subtitle}
        </p>
      </div>
    </div>
  )
}