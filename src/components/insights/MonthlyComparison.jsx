// src/components/insights/MonthlyComparison.jsx
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import InsightCard from './InsightCard'
import { useApp, getMonthlyData } from '../../context/AppContext'

const fmt = (v) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(v)

const fmtCompact = (v) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR',
    notation: 'compact', maximumFractionDigits: 1,
  }).format(v)

// ─── Custom tooltip ───────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null
  const income   = payload.find(p => p.dataKey === 'income')?.value   || 0
  const expenses = payload.find(p => p.dataKey === 'expenses')?.value || 0
  const balance  = income - expenses

  return (
    <div style={{
      background:   'var(--bg-elevated)',
      border:       '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      padding:      '12px 16px',
      boxShadow:    'var(--shadow-card)',
      minWidth:     '170px',
    }}>
      <p style={{
        fontFamily:    'var(--font-mono)',
        fontSize:      '0.7rem',
        color:         'var(--text-muted)',
        marginBottom:  '8px',
        textTransform: 'uppercase',
        letterSpacing: '1px',
      }}>
        {label}
      </p>
      {[
        { label: 'Income',   value: income,   color: 'var(--accent)' },
        { label: 'Expenses', value: expenses, color: 'var(--red)' },
        { label: 'Balance',  value: balance,  color: balance >= 0 ? 'var(--blue)' : 'var(--yellow)' },
      ].map(({ label, value, color }) => (
        <div key={label} style={{
          display:        'flex',
          justifyContent: 'space-between',
          alignItems:     'center',
          gap:            '20px',
          marginBottom:   '4px',
        }}>
          <span style={{
            fontFamily: 'var(--font-body)',
            fontSize:   '0.75rem',
            color:      'var(--text-secondary)',
          }}>
            {label}
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize:   '0.78rem',
            fontWeight: 600,
            color,
          }}>
            {fmt(value)}
          </span>
        </div>
      ))}
    </div>
  )
}

// ─── Monthly Comparison ───────────────────────────────────────────────────────
export default function MonthlyComparison() {
  const { state } = useApp()
  const data      = getMonthlyData(state.transactions, 6)

  // Find best and worst months
  const bestMonth  = [...data].sort((a, b) => (b.income - b.expenses) - (a.income - a.expenses))[0]
  const worstMonth = [...data].sort((a, b) => (a.income - a.expenses) - (b.income - b.expenses))[0]

  return (
    <InsightCard
      title="Monthly Comparison"
      subtitle="Income vs expenses for last 6 months"
      icon="📅"
      accent="var(--blue)"
      delay={0.10}
      fullWidth
    >
      {/* Legend */}
      <div style={{
        display:       'flex',
        gap:           '16px',
        marginBottom:  '16px',
        flexWrap:      'wrap',
      }}>
        {[
          { label: 'Income',   color: 'var(--accent)' },
          { label: 'Expenses', color: 'var(--red)' },
        ].map(({ label, color }) => (
          <div key={label} style={{
            display:    'flex',
            alignItems: 'center',
            gap:        '6px',
          }}>
            <div style={{
              width: '10px', height: '10px',
              borderRadius: '2px', background: color,
            }} />
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize:   '0.72rem',
              color:      'var(--text-secondary)',
            }}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 5, bottom: 0, left: 10 }}
          barCategoryGap="30%"
          barGap={4}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: 'var(--text-muted)' }}
            axisLine={{ stroke: 'var(--border)' }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={fmtCompact}
            tick={{ fontFamily: 'var(--font-mono)', fontSize: 11, fill: 'var(--text-muted)' }}
            axisLine={false}
            tickLine={false}
            width={72}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--bg-subtle)' }} />

          <Bar dataKey="income"   name="Income"   fill="#00e5a0" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" name="Expenses" fill="#ff4d6a" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      {/* Best / Worst month pills */}
      <div style={{
        display:   'flex',
        gap:       '12px',
        marginTop: '16px',
        flexWrap:  'wrap',
      }}>
        {[
          {
            label: '🟢 Best month',
            month: bestMonth?.month,
            value: bestMonth ? fmt(bestMonth.income - bestMonth.expenses) : '—',
            color: 'var(--accent)',
            bg:    'var(--accent-dim)',
            border:'rgba(0,229,160,0.25)',
          },
          {
            label: '🔴 Worst month',
            month: worstMonth?.month,
            value: worstMonth ? fmt(worstMonth.income - worstMonth.expenses) : '—',
            color: 'var(--red)',
            bg:    'var(--red-dim)',
            border:'rgba(255,77,106,0.25)',
          },
        ].map(({ label, month, value, color, bg, border }) => (
          <div key={label} style={{
            flex:          1,
            minWidth:      '140px',
            background:    bg,
            border:        `1px solid ${border}`,
            borderRadius:  'var(--radius-sm)',
            padding:       '10px 14px',
          }}>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize:   '0.72rem',
              color:      'var(--text-muted)',
              marginBottom:'3px',
            }}>
              {label}
            </p>
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize:   '0.85rem',
              fontWeight: 700,
              color,
            }}>
              {month} · {value}
            </p>
          </div>
        ))}
      </div>
    </InsightCard>
  )
}