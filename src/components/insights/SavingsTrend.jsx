// src/components/insights/SavingsTrend.jsx
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'
import InsightCard from './InsightCard'
import { useApp, getMonthlyData } from '../../context/AppContext'

// ─── Custom tooltip ───────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null
  const rate = payload[0]?.value ?? 0

  return (
    <div style={{
      background:   'var(--bg-elevated)',
      border:       '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      padding:      '10px 14px',
      boxShadow:    'var(--shadow-card)',
    }}>
      <p style={{
        fontFamily:   'var(--font-mono)',
        fontSize:     '0.7rem',
        color:        'var(--text-muted)',
        marginBottom: '6px',
        textTransform:'uppercase',
        letterSpacing:'1px',
      }}>
        {label}
      </p>
      <p style={{
        fontFamily: 'var(--font-mono)',
        fontSize:   '1rem',
        fontWeight: 700,
        color:      rate >= 20 ? 'var(--accent)' : rate >= 0 ? 'var(--yellow)' : 'var(--red)',
      }}>
        {rate.toFixed(1)}% saved
      </p>
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize:   '0.72rem',
        color:      'var(--text-muted)',
        marginTop:  '3px',
      }}>
        {rate >= 20
          ? 'Excellent savings rate'
          : rate >= 10
          ? 'Moderate savings'
          : rate >= 0
          ? 'Low savings — try to cut expenses'
          : 'Spending exceeded income'}
      </p>
    </div>
  )
}

// ─── Savings Trend ────────────────────────────────────────────────────────────
export default function SavingsTrend() {
  const { state } = useApp()
  const monthly   = getMonthlyData(state.transactions, 6)

  // Compute savings rate per month
  const data = monthly.map(m => ({
    month:       m.month,
    savingsRate: m.income > 0
      ? parseFloat(((m.income - m.expenses) / m.income * 100).toFixed(1))
      : 0,
  }))

  const avgRate = data.length > 0
    ? data.reduce((s, d) => s + d.savingsRate, 0) / data.length
    : 0

  const improving =
    data.length >= 2 &&
    data[data.length - 1].savingsRate > data[data.length - 2].savingsRate

  return (
    <InsightCard
      title="Savings Rate Trend"
      subtitle="% of income saved each month"
      icon="💹"
      accent="var(--purple)"
      delay={0.15}
    >
      {/* Average pill */}
      <div style={{
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
        marginBottom:   '16px',
        flexWrap:       'wrap',
        gap:            '8px',
      }}>
        <div style={{
          background:   avgRate >= 20 ? 'var(--accent-dim)' : avgRate >= 0 ? 'var(--yellow-dim)' : 'var(--red-dim)',
          border:       `1px solid ${avgRate >= 20 ? 'rgba(0,229,160,0.3)' : avgRate >= 0 ? 'rgba(255,209,102,0.3)' : 'rgba(255,77,106,0.3)'}`,
          borderRadius: 'var(--radius-xs)',
          padding:      '5px 12px',
          display:      'flex',
          alignItems:   'center',
          gap:          '6px',
        }}>
          <span style={{ fontSize: '0.85rem' }}>
            {avgRate >= 20 ? '✅' : avgRate >= 0 ? '⚠️' : '❌'}
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize:   '0.78rem',
            fontWeight: 600,
            color:      avgRate >= 20 ? 'var(--accent)' : avgRate >= 0 ? 'var(--yellow)' : 'var(--red)',
          }}>
            Avg {avgRate.toFixed(1)}% / month
          </span>
        </div>

        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize:   '0.72rem',
          color:      improving ? 'var(--accent)' : 'var(--red)',
        }}>
          {improving ? '↑ Improving' : '↓ Declining'}
        </span>
      </div>

      {/* Line chart */}
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: -10 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fontFamily: 'var(--font-mono)', fontSize: 10, fill: 'var(--text-muted)' }}
            axisLine={{ stroke: 'var(--border)' }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={v => `${v}%`}
            tick={{ fontFamily: 'var(--font-mono)', fontSize: 10, fill: 'var(--text-muted)' }}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />

          {/* 20% target reference line */}
          <ReferenceLine
            y={20}
            stroke="rgba(0,229,160,0.4)"
            strokeDasharray="4 4"
            label={{
              value: 'Target 20%',
              fill:  'var(--accent)',
              fontSize: 10,
              fontFamily: 'var(--font-mono)',
              position: 'right',
            }}
          />

          {/* Zero line */}
          <ReferenceLine y={0} stroke="var(--border)" />

          <Line
            type="monotone"
            dataKey="savingsRate"
            name="Savings Rate"
            stroke="#b47dff"
            strokeWidth={2.5}
            dot={{ fill: '#b47dff', strokeWidth: 0, r: 5 }}
            activeDot={{ r: 7, fill: '#b47dff', strokeWidth: 2, stroke: 'var(--bg-surface)' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </InsightCard>
  )
}