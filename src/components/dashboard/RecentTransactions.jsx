// src/components/dashboard/RecentTransactions.jsx
import { useApp } from '../../context/AppContext'
import { CATEGORY_ICONS, CATEGORY_COLORS } from '../../data/mockData'
import Badge from '../ui/Badge'

const fmt = (v) =>
  new Intl.NumberFormat('en-IN', {
    style:'currency', currency:'INR', maximumFractionDigits:0,
  }).format(v)

export default function RecentTransactions({ onNavigate }) {
  const { state } = useApp()

  // Get the 5 most recent transactions
  const recent = [...state.transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)

  return (
    <div style={{
      background:    'var(--bg-surface)',
      border:        '1px solid var(--border)',
      borderRadius:  'var(--radius-lg)',
      padding:       '24px',
      boxShadow:     'var(--shadow-card)',
      opacity:        0,
      animation:     'fadeIn 0.4s ease forwards',
      animationDelay:'0.35s',
    }}>
      {/* Header */}
      <div style={{
        display:'flex', alignItems:'center',
        justifyContent:'space-between', marginBottom:'16px',
      }}>
        <div>
          <h2 style={{
            fontFamily:'var(--font-display)', fontSize:'1rem',
            fontWeight:700, color:'var(--text-primary)',
          }}>
            Recent Transactions
          </h2>
          <p style={{
            fontFamily:'var(--font-body)', fontSize:'0.75rem',
            color:'var(--text-muted)', marginTop:'2px',
          }}>
            Last 5 entries
          </p>
        </div>

        <button
          onClick={onNavigate}
          style={{
            background:   'var(--bg-subtle)',
            border:       '1px solid var(--border)',
            borderRadius: 'var(--radius-xs)',
            color:        'var(--accent)',
            fontFamily:   'var(--font-mono)',
            fontSize:     '0.72rem',
            padding:      '5px 12px',
            cursor:       'pointer',
            transition:   'all var(--transition)',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          View all →
        </button>
      </div>

      {/* Transaction rows */}
      {recent.length === 0 ? (
        <p style={{
          fontFamily:'var(--font-mono)', fontSize:'0.82rem',
          color:'var(--text-muted)', textAlign:'center', padding:'32px 0',
        }}>
          No transactions yet
        </p>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:'4px' }}>
          {recent.map((tx, i) => (
            <div
              key={tx.id}
              style={{
                display:        'flex',
                alignItems:     'center',
                gap:            '12px',
                padding:        '10px 8px',
                borderRadius:   'var(--radius-sm)',
                background:     'transparent',
                transition:     'background var(--transition)',
                opacity:         0,
                animation:      'fadeIn 0.3s ease forwards',
                animationDelay: `${0.35 + i * 0.06}s`,
                cursor:         'default',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-subtle)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* Category icon */}
              <div style={{
                width:'38px', height:'38px', borderRadius:'var(--radius-sm)',
                background:'var(--bg-subtle)',
                border:`1px solid var(--border)`,
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'1.1rem', flexShrink:0,
              }}>
                {CATEGORY_ICONS[tx.category] || '💸'}
              </div>

              {/* Description + date */}
              <div style={{ flex:1, minWidth:0 }}>
                <p style={{
                  fontFamily:'var(--font-body)', fontSize:'0.84rem',
                  fontWeight:500, color:'var(--text-primary)',
                  overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap',
                }}>
                  {tx.description}
                </p>
                <p style={{
                  fontFamily:'var(--font-mono)', fontSize:'0.7rem',
                  color:'var(--text-muted)', marginTop:'2px',
                }}>
                  {new Date(tx.date).toLocaleDateString('en-IN', {
                    day:'numeric', month:'short', year:'numeric',
                  })}
                  {' · '}
                  <span style={{ color: CATEGORY_COLORS[tx.category] || 'var(--text-muted)' }}>
                    {tx.category}
                  </span>
                </p>
              </div>

              {/* Amount */}
              <p style={{
                fontFamily:'var(--font-mono)', fontSize:'0.9rem',
                fontWeight:700, flexShrink:0,
                color: tx.type === 'income' ? 'var(--accent)' : 'var(--red)',
              }}>
                {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}