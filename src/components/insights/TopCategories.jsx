// src/components/insights/TopCategories.jsx
import InsightCard from './InsightCard'
import { useApp, getSpendingByCategory } from '../../context/AppContext'
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../data/mockData'

const fmt = (v) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(v)

export default function TopCategories() {
  const { state } = useApp()
  const data      = getSpendingByCategory(state.transactions, CATEGORY_COLORS)
  const total     = data.reduce((s, d) => s + d.value, 0)

  if (data.length === 0) {
    return (
      <InsightCard title="Top Spending Categories" icon="🏆" delay={0.05}>
        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize:   '0.82rem',
          color:      'var(--text-muted)',
          textAlign:  'center',
          padding:    '20px 0',
        }}>
          No expense data yet
        </p>
      </InsightCard>
    )
  }

  return (
    <InsightCard
      title="Top Spending Categories"
      subtitle="Ranked by total amount spent"
      icon="🏆"
      delay={0.05}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {data.slice(0, 6).map((item, idx) => {
          const pct = total > 0 ? (item.value / total) * 100 : 0

          return (
            <div key={item.name} style={{
              display:       'flex',
              flexDirection: 'column',
              gap:           '5px',
              opacity:        0,
              animation:     'fadeIn 0.35s ease forwards',
              animationDelay:`${0.05 + idx * 0.05}s`,
            }}>
              {/* Label row */}
              <div style={{
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'space-between',
                gap:            '8px',
              }}>
                {/* Rank + icon + name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                  <span style={{
                    fontFamily:    'var(--font-mono)',
                    fontSize:      '0.65rem',
                    color:         'var(--text-muted)',
                    width:         '16px',
                    textAlign:     'right',
                    flexShrink:    0,
                  }}>
                    #{idx + 1}
                  </span>
                  <span style={{ fontSize: '1rem', flexShrink: 0 }}>
                    {CATEGORY_ICONS[item.name] || '📦'}
                  </span>
                  <span style={{
                    fontFamily:   'var(--font-body)',
                    fontSize:     '0.82rem',
                    fontWeight:   500,
                    color:        'var(--text-primary)',
                    overflow:     'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace:   'nowrap',
                  }}>
                    {item.name}
                  </span>
                </div>

                {/* Amount + percent */}
                <div style={{
                  display:    'flex',
                  alignItems: 'center',
                  gap:        '10px',
                  flexShrink: 0,
                }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize:   '0.7rem',
                    color:      'var(--text-muted)',
                  }}>
                    {pct.toFixed(1)}%
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize:   '0.82rem',
                    fontWeight: 700,
                    color:      item.color,
                  }}>
                    {fmt(item.value)}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div style={{
                height:       '5px',
                background:   'var(--bg-subtle)',
                borderRadius: '99px',
                overflow:     'hidden',
              }}>
                <div style={{
                  height:       '100%',
                  width:        `${pct}%`,
                  background:   item.color,
                  borderRadius: '99px',
                  transition:   'width 1s ease',
                }} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Highlight: top category */}
      {data.length > 0 && (
        <div style={{
          marginTop:    '16px',
          background:   'var(--bg-subtle)',
          border:       '1px solid var(--border)',
          borderRadius: 'var(--radius-sm)',
          padding:      '10px 14px',
          display:      'flex',
          alignItems:   'center',
          gap:          '10px',
        }}>
          <span style={{ fontSize: '1.1rem' }}>
            {CATEGORY_ICONS[data[0].name] || '📦'}
          </span>
          <div>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize:   '0.78rem',
              color:      'var(--text-secondary)',
            }}>
              Highest spending category
            </p>
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize:   '0.82rem',
              fontWeight: 700,
              color:      data[0].color,
            }}>
              {data[0].name} — {fmt(data[0].value)}
            </p>
          </div>
        </div>
      )}
    </InsightCard>
  )
}