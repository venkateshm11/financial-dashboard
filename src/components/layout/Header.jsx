// src/components/layout/Header.jsx
import { useState, useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import Badge from '../ui/Badge'

// ─── Hamburger icon (for mobile) ─────────────────────────────────────────────
function HamburgerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="6"  x2="21" y2="6"  />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

// ─── Page subtitles ───────────────────────────────────────────────────────────
const PAGE_SUBTITLES = {
  Dashboard:    'Your financial overview at a glance',
  Transactions: 'Browse, filter and manage your transactions',
  Insights:     'Understand your spending patterns',
}

// ─── Header ──────────────────────────────────────────────────────────────────
export default function Header({ onMenuClick }) {
  const { state } = useApp()
  const { activePage, role } = state

  // Live clock
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const dateStr = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day:     'numeric',
    month:   'short',
    year:    'numeric',
  })

  const timeStr = now.toLocaleTimeString('en-IN', {
    hour:   '2-digit',
    minute: '2-digit',
  })

  return (
    <header
      style={{
        height:          '64px',
        background:      'var(--bg-surface)',
        borderBottom:    '1px solid var(--border)',
        padding:         '0 28px',
        display:         'flex',
        alignItems:      'center',
        justifyContent:  'space-between',
        flexShrink:      0,
        gap:             '16px',
        position:        'sticky',
        top:             0,
        zIndex:          10,
      }}
    >
      {/* ── Left: hamburger (mobile) + page title ── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>

        {/* Mobile hamburger */}
        <button
          onClick={onMenuClick}
          className="mobile-menu-btn"
          style={{
            display:      'none',     // shown via media query in Layout
            background:   'var(--bg-subtle)',
            border:       '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            color:        'var(--text-secondary)',
            padding:      '6px 8px',
            cursor:       'pointer',
            flexShrink:   0,
          }}
        >
          <HamburgerIcon />
        </button>

        {/* Title block */}
        <div style={{ minWidth: 0 }}>
          <h1
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      '1.25rem',
              fontWeight:    700,
              color:         'var(--text-primary)',
              letterSpacing: '-0.3px',
              lineHeight:    1.2,
              whiteSpace:    'nowrap',
              overflow:      'hidden',
              textOverflow:  'ellipsis',
            }}
          >
            {activePage}
          </h1>
          <p
            className="header-subtitle"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize:   '0.72rem',
              color:      'var(--text-muted)',
              whiteSpace: 'nowrap',
            }}
          >
            {PAGE_SUBTITLES[activePage]}
          </p>
        </div>
      </div>

      {/* ── Right: date + role badge ── */}
      <div
        style={{
          display:    'flex',
          alignItems: 'center',
          gap:        '10px',
          flexShrink: 0,
        }}
      >
        {/* Date + time pill */}
        <div
          className="header-date"
          style={{
            display:       'flex',
            alignItems:    'center',
            gap:           '6px',
            background:    'var(--bg-subtle)',
            border:        '1px solid var(--border)',
            borderRadius:  'var(--radius-sm)',
            padding:       '5px 12px',
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.72rem',
            color:         'var(--text-secondary)',
            whiteSpace:    'nowrap',
          }}
        >
          <span>{dateStr}</span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span style={{ color: 'var(--accent)' }}>{timeStr}</span>
        </div>

        {/* Role badge */}
        <Badge variant={role === 'admin' ? 'admin' : 'viewer'} size="sm">
          {role === 'admin' ? '👑 Admin' : '👁️ Viewer'}
        </Badge>
      </div>
    </header>
  )
}