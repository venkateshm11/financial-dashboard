// src/components/dashboard/BalanceTrend.jsx
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { useApp, getMonthlyData } from '../../context/AppContext'

// ─── Custom tooltip ───────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null

  const fmt = (v) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency', currency: 'INR', maximumFractionDigits: 0,
    }).format(v)

  return (
    <div
      style={{
        background:   'var(--bg-elevated)',
        border:       '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding:      '12px 16px',
        boxShadow:    'var(--shadow-card)',
        minWidth:     '180px',
      }}
    >
      <p style={{
        fontFamily: 'var(--font-mono)',
        fontSize:   '0.72rem',
        color:      'var(--text-muted)',
        marginBottom:'8px',
        textTransform:'uppercase',
        letterSpacing:'1px',
      }}>
        {label}
      </p>
      {payload.map((entry) => (
        <div key={entry.name}
          style={{
            display:'flex', justifyContent:'space-between',
            alignItems:'center', gap:'24px', marginBottom:'4px',
          }}
        >
          <span style={{
            fontFamily:'var(--font-body)', fontSize:'0.78rem',
            color:'var(--text-secondary)', display:'flex',
            alignItems:'center', gap:'6px',
          }}>
            <span style={{
              width:'8px', height:'8px', borderRadius:'50%',
              background:entry.color, display:'inline-block', flexShrink:0,
            }}/>
            {entry.name}
          </span>
          <span style={{
            fontFamily:'var(--font-mono)', fontSize:'0.8rem',
            fontWeight:600, color:entry.color,
          }}>
            {fmt(entry.value)}
          </span>
        </div>
      ))}
    </div>
  )
}

// ─── Balance Trend Chart ──────────────────────────────────────────────────────
export default function BalanceTrend() {
  const { state }  = useApp()
  const data       = getMonthlyData(state.transactions, 6)

  const fmt = (v) =>
    new Intl.NumberFormat('en-IN', {
      style:'currency', currency:'INR',
      notation:'compact', maximumFractionDigits:0,
    }).format(v)

  return (
    <div
      style={{
        background:    'var(--bg-surface)',
        border:        '1px solid var(--border)',
        borderRadius:  'var(--radius-lg)',
        padding:       '24px',
        boxShadow:     'var(--shadow-card)',
        opacity:        0,
        animation:     'fadeIn 0.4s ease forwards',
        animationDelay:'0.25s',
      }}
    >
      {/* Card header */}
      <div style={{
        display:'flex', alignItems:'center',
        justifyContent:'space-between', marginBottom:'24px', flexWrap:'wrap', gap:'10px',
      }}>
        <div>
          <h2 style={{
            fontFamily:'var(--font-display)', fontSize:'1rem',
            fontWeight:700, color:'var(--text-primary)', letterSpacing:'-0.2px',
          }}>
            Balance Trend
          </h2>
          <p style={{
            fontFamily:'var(--font-body)', fontSize:'0.75rem',
            color:'var(--text-muted)', marginTop:'2px',
          }}>
            Income vs expenses over 6 months
          </p>
        </div>

        {/* Legend pills */}
        <div style={{ display:'flex', gap:'10px', flexWrap:'wrap' }}>
          {[
            { label:'Income',   color:'var(--accent)' },
            { label:'Expenses', color:'var(--red)' },
          ].map(({ label, color }) => (
            <div key={label} style={{
              display:'flex', alignItems:'center', gap:'6px',
              background:'var(--bg-subtle)', border:'1px solid var(--border)',
              borderRadius:'var(--radius-xs)', padding:'4px 10px',
            }}>
              <div style={{
                width:'8px', height:'8px', borderRadius:'50%', background:color,
              }}/>
              <span style={{
                fontFamily:'var(--font-mono)', fontSize:'0.7rem',
                color:'var(--text-secondary)',
              }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top:5, right:5, bottom:0, left:10 }}>
          <defs>
            <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#00e5a0" stopOpacity={0.25}/>
              <stop offset="95%" stopColor="#00e5a0" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="gradExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#ff4d6a" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#ff4d6a" stopOpacity={0}/>
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            vertical={false}
          />

          <XAxis
            dataKey="month"
            tick={{ fontFamily:'var(--font-mono)', fontSize:11, fill:'var(--text-muted)' }}
            axisLine={{ stroke:'var(--border)' }}
            tickLine={false}
          />

          <YAxis
            tickFormatter={fmt}
            tick={{ fontFamily:'var(--font-mono)', fontSize:11, fill:'var(--text-muted)' }}
            axisLine={false}
            tickLine={false}
            width={72}
          />

          <Tooltip content={<CustomTooltip />} />

          <Area
            type="monotone"
            dataKey="income"
            name="Income"
            stroke="#00e5a0"
            strokeWidth={2.5}
            fill="url(#gradIncome)"
            dot={{ fill:'#00e5a0', strokeWidth:0, r:4 }}
            activeDot={{ r:6, fill:'#00e5a0', strokeWidth:2, stroke:'var(--bg-surface)' }}
          />

          <Area
            type="monotone"
            dataKey="expenses"
            name="Expenses"
            stroke="#ff4d6a"
            strokeWidth={2.5}
            fill="url(#gradExpense)"
            dot={{ fill:'#ff4d6a', strokeWidth:0, r:4 }}
            activeDot={{ r:6, fill:'#ff4d6a', strokeWidth:2, stroke:'var(--bg-surface)' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}