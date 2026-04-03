// src/components/ui/Badge.jsx

export default function Badge({ children, variant = 'default', size = 'sm' }) {

  const variants = {
    default: {
      background: 'var(--bg-subtle)',
      border:     '1px solid var(--border)',
      color:      'var(--text-secondary)',
    },
    accent: {
      background: 'var(--accent-dim)',
      border:     '1px solid var(--accent)',
      color:      'var(--accent)',
    },
    income: {
      background: 'var(--accent-dim)',
      border:     '1px solid var(--accent)',
      color:      'var(--accent)',
    },
    expense: {
      background: 'var(--red-dim)',
      border:     '1px solid var(--red)',
      color:      'var(--red)',
    },
    admin: {
      background: 'var(--yellow-dim)',
      border:     '1px solid var(--yellow)',
      color:      'var(--yellow)',
    },
    viewer: {
      background: 'var(--blue-dim)',
      border:     '1px solid var(--blue)',
      color:      'var(--blue)',
    },
    purple: {
      background: 'var(--purple-dim)',
      border:     '1px solid var(--purple)',
      color:      'var(--purple)',
    },
    orange: {
      background: 'var(--orange-dim)',
      border:     '1px solid var(--orange)',
      color:      'var(--orange)',
    },
  }

  const sizes = {
    xs: { padding: '2px 6px',  fontSize: '0.65rem' },
    sm: { padding: '4px 10px', fontSize: '0.72rem' },
    md: { padding: '6px 14px', fontSize: '0.8rem'  },
  }

  const v = variants[variant] || variants.default
  const s = sizes[size]      || sizes.sm

  return (
    <span
      style={{
        display:      'inline-flex',
        alignItems:   'center',
        gap:          '4px',
        background:   v.background,
        border:       v.border,
        borderRadius: 'var(--radius-xs)',
        color:        v.color,
        fontFamily:   'var(--font-mono)',
        fontWeight:   500,
        whiteSpace:   'nowrap',
        ...s,
      }}
    >
      {children}
    </span>
  )
}