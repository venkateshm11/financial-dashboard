// src/components/ui/Input.jsx
import { useState } from 'react'

// ─── Text / number / date input ───────────────────────────────────────────────
export function Input({
  label,
  type        = 'text',
  value,
  onChange,
  placeholder = '',
  required    = false,
  min,
  max,
  step,
  error,
  hint,
}) {
  const [focused, setFocused] = useState(false)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && (
        <label style={{
          fontFamily:  'var(--font-body)',
          fontSize:    '0.78rem',
          fontWeight:  500,
          color:       'var(--text-secondary)',
        }}>
          {label}
          {required && (
            <span style={{ color: 'var(--red)', marginLeft: '3px' }}>*</span>
          )}
        </label>
      )}

      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        step={step}
        onFocus={() => setFocused(true)}
        onBlur={()  => setFocused(false)}
        style={{
          width:        '100%',
          background:   'var(--bg-subtle)',
          border:       `1px solid ${error ? 'var(--red)' : focused ? 'var(--accent)' : 'var(--border)'}`,
          borderRadius: 'var(--radius-sm)',
          color:        'var(--text-primary)',
          fontFamily:   'var(--font-mono)',
          fontSize:     '0.85rem',
          padding:      '10px 12px',
          outline:      'none',
          transition:   'border-color var(--transition)',
        }}
      />

      {error && (
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize:   '0.72rem',
          color:      'var(--red)',
        }}>
          {error}
        </p>
      )}
      {hint && !error && (
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize:   '0.72rem',
          color:      'var(--text-muted)',
        }}>
          {hint}
        </p>
      )}
    </div>
  )
}

// ─── Select / dropdown ────────────────────────────────────────────────────────
export function Select({
  label,
  value,
  onChange,
  options   = [],
  required  = false,
  error,
}) {
  const [focused, setFocused] = useState(false)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && (
        <label style={{
          fontFamily: 'var(--font-body)',
          fontSize:   '0.78rem',
          fontWeight: 500,
          color:      'var(--text-secondary)',
        }}>
          {label}
          {required && (
            <span style={{ color: 'var(--red)', marginLeft: '3px' }}>*</span>
          )}
        </label>
      )}

      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={()  => setFocused(false)}
        style={{
          width:             '100%',
          background:        'var(--bg-subtle)',
          border:            `1px solid ${error ? 'var(--red)' : focused ? 'var(--accent)' : 'var(--border)'}`,
          borderRadius:      'var(--radius-sm)',
          color:             'var(--text-primary)',
          fontFamily:        'var(--font-mono)',
          fontSize:          '0.85rem',
          padding:           '10px 12px',
          outline:           'none',
          cursor:            'pointer',
          transition:        'border-color var(--transition)',
          appearance:        'none',
          WebkitAppearance:  'none',
          backgroundImage:   `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238b90a0' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat:  'no-repeat',
          backgroundPosition:'right 12px center',
        }}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error && (
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize:   '0.72rem',
          color:      'var(--red)',
        }}>
          {error}
        </p>
      )}
    </div>
  )
}