// src/components/layout/Sidebar.jsx
import { useApp } from '../../context/AppContext'
import Badge from '../ui/Badge'

// ─── Nav items with Lucide-style SVG icons (inline — no import needed) ───────
const NAV_ITEMS = [
  {
    label: 'Dashboard',
    page:  'Dashboard',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
  {
    label: 'Transactions',
    page:  'Transactions',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <line x1="2" y1="10" x2="22" y2="10"/>
      </svg>
    ),
  },
  {
    label: 'Insights',
    page:  'Insights',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    ),
  },
]

// ─── Sidebar ─────────────────────────────────────────────────────────────────
export default function Sidebar({ onClose }) {
  const { state, actions } = useApp()
  const { activePage, role, theme, transactions } = state

  const toggleTheme = () =>
    actions.setTheme(theme === 'dark' ? 'light' : 'dark')

  const totalTx = transactions.length

  return (
    <aside
      style={{
        width:          '240px',
        minHeight:      '100vh',
        background:     'var(--bg-surface)',
        borderRight:    '1px solid var(--border)',
        padding:        '24px 14px',
        display:        'flex',
        flexDirection:  'column',
        gap:            '4px',
        flexShrink:     0,
        position:       'sticky',
        top:            0,
        height:         '100vh',
        overflowY:      'auto',
      }}
    >
      {/* ── Logo row ── */}
      <div
        style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          marginBottom:   '32px',
          paddingLeft:    '6px',
        }}
      >
        <div
          style={{
            fontFamily:    'var(--font-display)',
            fontSize:      '1.6rem',
            fontWeight:    800,
            letterSpacing: '-0.5px',
          }}
        >
          <span style={{ color: 'var(--accent)' }}>Fin</span>
          <span style={{ color: 'var(--text-primary)' }}>Flow</span>
        </div>

        {/* Close button — only visible on mobile overlay */}
        {onClose && (
          <button
            onClick={onClose}
            style={{
              background:   'var(--bg-subtle)',
              border:       '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              color:        'var(--text-secondary)',
              padding:      '4px 8px',
              fontSize:     '1rem',
              lineHeight:   1,
              cursor:       'pointer',
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* ── Section label ── */}
      <SectionLabel>Menu</SectionLabel>

      {/* ── Nav items ── */}
      {NAV_ITEMS.map(({ label, page, icon }) => {
        const isActive = activePage === page
        return (
          <NavButton
            key={page}
            isActive={isActive}
            icon={icon}
            onClick={() => {
              actions.setPage(page)
              onClose?.()              // close mobile drawer on nav
            }}
          >
            {label}
          </NavButton>
        )
      })}

      {/* ── Divider ── */}
      <Divider />

      {/* ── Role section ── */}
      <SectionLabel>Role</SectionLabel>

      <select
        value={role}
        onChange={e => actions.setRole(e.target.value)}
        style={{
          width:             '100%',
          background:        'var(--bg-subtle)',
          border:            '1px solid var(--border)',
          borderRadius:      'var(--radius-sm)',
          color:             'var(--text-primary)',
          fontFamily:        'var(--font-mono)',
          fontSize:          '0.8rem',
          padding:           '9px 12px',
          cursor:            'pointer',
          outline:           'none',
          transition:        'border-color var(--transition)',
          appearance:        'none',
          WebkitAppearance:  'none',
          backgroundImage:   `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238b90a0' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat:  'no-repeat',
          backgroundPosition:'right 10px center',
        }}
        onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
        onBlur={e  => (e.target.style.borderColor = 'var(--border)')}
      >
        <option value="admin">👑  Admin</option>
        <option value="viewer">👁️  Viewer</option>
      </select>

      {/* Role description badge */}
      <Badge variant={role === 'admin' ? 'admin' : 'viewer'} size="sm">
        {role === 'admin' ? '✏️ Can edit & manage data' : '🔒 Read-only access'}
      </Badge>

      {/* ── Divider ── */}
      <Divider />

      {/* ── Stats ── */}
      <SectionLabel>Stats</SectionLabel>
      <div
        style={{
          background:    'var(--bg-subtle)',
          border:        '1px solid var(--border)',
          borderRadius:  'var(--radius-sm)',
          padding:       '10px 12px',
          display:       'flex',
          flexDirection: 'column',
          gap:           '6px',
        }}
      >
        <StatRow label="Transactions" value={totalTx} />
        <StatRow
          label="Income entries"
          value={transactions.filter(t => t.type === 'income').length}
          color="var(--accent)"
        />
        <StatRow
          label="Expense entries"
          value={transactions.filter(t => t.type === 'expense').length}
          color="var(--red)"
        />
      </div>

      {/* ── Push theme to bottom ── */}
      <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
        <Divider />
        <button
          onClick={toggleTheme}
          style={{
            display:       'flex',
            alignItems:    'center',
            gap:           '10px',
            width:         '100%',
            background:    'var(--bg-subtle)',
            border:        '1px solid var(--border)',
            borderRadius:  'var(--radius-sm)',
            color:         'var(--text-secondary)',
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.78rem',
            padding:       '10px 12px',
            cursor:        'pointer',
            transition:    'all var(--transition)',
            marginTop:     '8px',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'var(--accent)'
            e.currentTarget.style.color       = 'var(--accent)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--border)'
            e.currentTarget.style.color       = 'var(--text-secondary)'
          }}
        >
          <span style={{ fontSize: '1rem' }}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </span>
          <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
        </button>

        {/* Version tag */}
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize:   '0.62rem',
            color:      'var(--text-muted)',
            textAlign:  'center',
            marginTop:  '12px',
          }}
        >
          FinFlow <br /> Designed and developed by Venkatesh Mekanaboina
        </p>
      </div>
    </aside>
  )
}

// ─── Small helper components ──────────────────────────────────────────────────

function SectionLabel({ children }) {
  return (
    <p
      style={{
        fontFamily:    'var(--font-mono)',
        fontSize:      '0.62rem',
        color:         'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '1.5px',
        paddingLeft:   '6px',
        marginBottom:  '2px',
        marginTop:     '4px',
      }}
    >
      {children}
    </p>
  )
}

function Divider() {
  return (
    <div
      style={{
        height:     '1px',
        background: 'var(--border)',
        margin:     '10px 0',
      }}
    />
  )
}

function NavButton({ isActive, icon, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        display:       'flex',
        alignItems:    'center',
        gap:           '10px',
        width:         '100%',
        background:    isActive ? 'var(--accent-dim)'    : 'transparent',
        border:        isActive ? '1px solid var(--accent)' : '1px solid transparent',
        borderRadius:  'var(--radius-sm)',
        color:         isActive ? 'var(--accent)'        : 'var(--text-secondary)',
        fontFamily:    'var(--font-body)',
        fontSize:      '0.875rem',
        fontWeight:    isActive ? 600 : 400,
        padding:       '10px 12px',
        textAlign:     'left',
        cursor:        'pointer',
        transition:    'all var(--transition)',
      }}
      onMouseEnter={e => {
        if (!isActive) {
          e.currentTarget.style.background = 'var(--bg-subtle)'
          e.currentTarget.style.color      = 'var(--text-primary)'
        }
      }}
      onMouseLeave={e => {
        if (!isActive) {
          e.currentTarget.style.background = 'transparent'
          e.currentTarget.style.color      = 'var(--text-secondary)'
        }
      }}
    >
      <span
        style={{
          flexShrink: 0,
          opacity: isActive ? 1 : 0.6,
        }}
      >
        {icon}
      </span>
      {children}
    </button>
  )
}

function StatRow({ label, value, color }) {
  return (
    <div
      style={{
        display:        'flex',
        justifyContent: 'space-between',
        alignItems:     'center',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize:   '0.7rem',
          color:      'var(--text-muted)',
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize:   '0.75rem',
          fontWeight: 600,
          color:      color || 'var(--text-primary)',
        }}
      >
        {value}
      </span>
    </div>
  )
}