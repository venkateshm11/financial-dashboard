// src/components/ui/Button.jsx

export default function Button({
  children,
  onClick,
  variant  = 'primary',
  size     = 'md',
  disabled = false,
  fullWidth = false,
  type     = 'button',
  style: extraStyle = {},
}) {

  const base = {
    display:        'inline-flex',
    alignItems:     'center',
    justifyContent: 'center',
    gap:            '8px',
    border:         'none',
    borderRadius:   'var(--radius-sm)',
    fontFamily:     'var(--font-body)',
    fontWeight:     600,
    cursor:         disabled ? 'not-allowed' : 'pointer',
    opacity:        disabled ? 0.5 : 1,
    transition:     'all var(--transition)',
    whiteSpace:     'nowrap',
    width:          fullWidth ? '100%' : 'auto',
    outline:        'none',
  }

  const variants = {
    primary: {
      background: 'var(--accent)',
      color:      '#0a0b0f',
      border:     '1px solid var(--accent)',
    },
    secondary: {
      background: 'var(--bg-subtle)',
      color:      'var(--text-primary)',
      border:     '1px solid var(--border)',
    },
    danger: {
      background: 'var(--red-dim)',
      color:      'var(--red)',
      border:     '1px solid var(--red)',
    },
    ghost: {
      background: 'transparent',
      color:      'var(--text-secondary)',
      border:     '1px solid transparent',
    },
    outline: {
      background: 'transparent',
      color:      'var(--accent)',
      border:     '1px solid var(--accent)',
    },
  }

  const sizes = {
    sm: { padding: '6px 12px',  fontSize: '0.78rem' },
    md: { padding: '9px 18px',  fontSize: '0.875rem' },
    lg: { padding: '12px 24px', fontSize: '1rem' },
  }

  const v = variants[variant] || variants.primary
  const s = sizes[size]       || sizes.md

  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...v, ...s, ...extraStyle }}
      onMouseEnter={e => {
        if (disabled) return
        if (variant === 'primary')   e.currentTarget.style.opacity = '0.88'
        if (variant === 'secondary') e.currentTarget.style.borderColor = 'var(--accent)'
        if (variant === 'ghost')     e.currentTarget.style.background = 'var(--bg-subtle)'
        if (variant === 'outline')   e.currentTarget.style.background = 'var(--accent-dim)'
      }}
      onMouseLeave={e => {
        if (disabled) return
        e.currentTarget.style.opacity    = '1'
        e.currentTarget.style.background = v.background
        e.currentTarget.style.borderColor = v.border?.replace('1px solid ', '') || 'transparent'
      }}
    >
      {children}
    </button>
  )
}