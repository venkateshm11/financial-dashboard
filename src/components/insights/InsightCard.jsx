// src/components/insights/InsightCard.jsx

export default function InsightCard({
  title,
  subtitle,
  icon,
  children,
  accent   = 'var(--accent)',
  delay    = 0,
  fullWidth = false,
}) {
  return (
    <div
      style={{
        background:    'var(--bg-surface)',
        border:        '1px solid var(--border)',
        borderRadius:  'var(--radius-lg)',
        padding:       '22px 24px',
        boxShadow:     'var(--shadow-card)',
        opacity:        0,
        animation:     'fadeIn 0.4s ease forwards',
        animationDelay:`${delay}s`,
        display:       'flex',
        flexDirection: 'column',
        gap:           '16px',
        gridColumn:    fullWidth ? '1 / -1' : undefined,
        transition:    'border-color var(--transition)',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = accent}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      {/* Header */}
      <div style={{
        display:        'flex',
        alignItems:     'flex-start',
        justifyContent: 'space-between',
        gap:            '12px',
      }}>
        <div>
          <h3 style={{
            fontFamily:    'var(--font-display)',
            fontSize:      '0.95rem',
            fontWeight:    700,
            color:         'var(--text-primary)',
            letterSpacing: '-0.2px',
            lineHeight:    1.2,
          }}>
            {title}
          </h3>
          {subtitle && (
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize:   '0.73rem',
              color:      'var(--text-muted)',
              marginTop:  '3px',
            }}>
              {subtitle}
            </p>
          )}
        </div>

        {icon && (
          <div style={{
            width:          '38px',
            height:         '38px',
            borderRadius:   'var(--radius-sm)',
            background:     `${accent}18`,
            border:         `1px solid ${accent}33`,
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            fontSize:       '1.2rem',
            flexShrink:     0,
          }}>
            {icon}
          </div>
        )}
      </div>

      {/* Body */}
      <div>{children}</div>
    </div>
  )
}