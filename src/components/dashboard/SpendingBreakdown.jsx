// src/components/dashboard/SpendingBreakdown.jsx
import { useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { useApp, getSpendingByCategory } from '../../context/AppContext'
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../data/mockData'

// ─── Format ───────────────────────────────────────────────────────────────────
const fmt = (v) =>
  new Intl.NumberFormat('en-IN', {
    style:'currency', currency:'INR', maximumFractionDigits:0,
  }).format(v)

// ─── Custom tooltip ───────────────────────────────────────────────────────────
function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null
  const d = payload[0].payload
  return (
    <div style={{
      background:'var(--bg-elevated)', border:'1px solid var(--border)',
      borderRadius:'var(--radius-md)', padding:'10px 14px', boxShadow:'var(--shadow-card)',
    }}>
      <p style={{
        fontFamily:'var(--font-body)', fontSize:'0.8rem',
        color:'var(--text-primary)', fontWeight:600, marginBottom:'4px',
      }}>
        {CATEGORY_ICONS[d.name] || '📦'} {d.name}
      </p>
      <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.85rem', color:d.color }}>
        {fmt(d.value)}
      </p>
      <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.72rem', color:'var(--text-muted)' }}>
        {d.percent?.toFixed(1)}% of expenses
      </p>
    </div>
  )
}

// ─── Spending Breakdown ───────────────────────────────────────────────────────
export default function SpendingBreakdown() {
  const { state }       = useApp()
  const [activeIdx, setActiveIdx] = useState(null)

  const rawData  = getSpendingByCategory(state.transactions, CATEGORY_COLORS)
  const total    = rawData.reduce((s, d) => s + d.value, 0)

  // Add percent to each entry
  const data = rawData.map(d => ({
    ...d,
    percent: total > 0 ? (d.value / total) * 100 : 0,
  }))

  if (data.length === 0) {
    return (
      <div style={{
        background:'var(--bg-surface)', border:'1px solid var(--border)',
        borderRadius:'var(--radius-lg)', padding:'24px',
        display:'flex', alignItems:'center', justifyContent:'center',
        minHeight:'300px',
      }}>
        <p style={{ fontFamily:'var(--font-mono)', color:'var(--text-muted)', fontSize:'0.85rem' }}>
          No expense data yet
        </p>
      </div>
    )
  }

  return (
    <div style={{
      background:    'var(--bg-surface)',
      border:        '1px solid var(--border)',
      borderRadius:  'var(--radius-lg)',
      padding:       '24px',
      boxShadow:     'var(--shadow-card)',
      opacity:        0,
      animation:     'fadeIn 0.4s ease forwards',
      animationDelay:'0.30s',
    }}>
      {/* Header */}
      <div style={{ marginBottom:'20px' }}>
        <h2 style={{
          fontFamily:'var(--font-display)', fontSize:'1rem',
          fontWeight:700, color:'var(--text-primary)', letterSpacing:'-0.2px',
        }}>
          Spending Breakdown
        </h2>
        <p style={{
          fontFamily:'var(--font-body)', fontSize:'0.75rem',
          color:'var(--text-muted)', marginTop:'2px',
        }}>
          By category · {fmt(total)} total
        </p>
      </div>

      {/* Pie + Legend layout */}
      <div style={{
        display:'flex', gap:'20px', alignItems:'center', flexWrap:'wrap',
      }}>

        {/* Pie chart */}
        <div style={{ flex:'0 0 180px', height:'180px', position:'relative' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
                onMouseEnter={(_, idx) => setActiveIdx(idx)}
                onMouseLeave={()      => setActiveIdx(null)}
                strokeWidth={0}
              >
                {data.map((entry, idx) => (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                    opacity={activeIdx === null || activeIdx === idx ? 1 : 0.4}
                    style={{ transition:'opacity 0.2s ease', cursor:'pointer' }}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center label */}
          <div style={{
            position:'absolute', inset:0,
            display:'flex', flexDirection:'column',
            alignItems:'center', justifyContent:'center',
            pointerEvents:'none',
          }}>
            <p style={{
              fontFamily:'var(--font-mono)', fontSize:'0.62rem',
              color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:'1px',
            }}>
              Total
            </p>
            <p style={{
              fontFamily:'var(--font-mono)', fontSize:'0.85rem',
              fontWeight:700, color:'var(--text-primary)',
            }}>
              {new Intl.NumberFormat('en-IN', {
                style:'currency', currency:'INR',
                notation:'compact', maximumFractionDigits:1,
              }).format(total)}
            </p>
          </div>
        </div>

        {/* Legend */}
        <div style={{ flex:1, minWidth:'160px', display:'flex', flexDirection:'column', gap:'6px' }}>
          {data.slice(0, 7).map((entry, idx) => (
            <div
              key={entry.name}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              style={{
                display:'flex', alignItems:'center',
                justifyContent:'space-between', gap:'8px',
                padding:'5px 8px', borderRadius:'var(--radius-xs)',
                background: activeIdx === idx ? 'var(--bg-subtle)' : 'transparent',
                transition:'background var(--transition)',
                cursor:'pointer',
              }}
            >
              {/* Color dot + name */}
              <div style={{ display:'flex', alignItems:'center', gap:'8px', minWidth:0 }}>
                <div style={{
                  width:'8px', height:'8px', borderRadius:'50%',
                  background:entry.color, flexShrink:0,
                }}/>
                <span style={{
                  fontFamily:'var(--font-body)', fontSize:'0.78rem',
                  color:'var(--text-secondary)', overflow:'hidden',
                  textOverflow:'ellipsis', whiteSpace:'nowrap',
                }}>
                  {entry.name}
                </span>
              </div>

              {/* Amount + percent */}
              <div style={{ display:'flex', alignItems:'center', gap:'8px', flexShrink:0 }}>
                <span style={{
                  fontFamily:'var(--font-mono)', fontSize:'0.72rem',
                  color:'var(--text-muted)',
                }}>
                  {entry.percent.toFixed(0)}%
                </span>
                <span style={{
                  fontFamily:'var(--font-mono)', fontSize:'0.78rem',
                  fontWeight:600, color:entry.color,
                }}>
                  {fmt(entry.value)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}