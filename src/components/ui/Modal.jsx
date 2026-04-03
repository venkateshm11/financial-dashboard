// src/components/ui/Modal.jsx
import { useEffect } from 'react'

export default function Modal({ isOpen, onClose, title, children, width = '520px' }) {

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      {/* ── Backdrop ── */}
      <div
        onClick={onClose}
        style={{
          position:        'fixed',
          top:             0,
          left:            0,
          right:           0,
          bottom:          0,
          background:      'rgba(0, 0, 0, 0.65)',
          backdropFilter:  'blur(4px)',
          zIndex:          9998,
          animation:       'fadeInFast 0.2s ease forwards',
        }}
      />

      {/* ── Modal wrapper (centered) ── */}
      <div
        style={{
          position:        'fixed',
          top:             0,
          left:            0,
          right:           0,
          bottom:          0,
          display:         'flex',
          justifyContent:  'center',
          alignItems:      'center',
          zIndex:          9999,
          pointerEvents:   'none',
          padding:         '16px',
        }}
      >
        {/* ── Modal box ── */}
        <div
          onClick={e => e.stopPropagation()}
          style={{
            pointerEvents:  'auto',
            width:          `min(${width}, calc(100% - 32px))`,
            background:     'var(--bg-elevated)',
            border:         '1px solid var(--border)',
            borderRadius:   'var(--radius-lg)',
            boxShadow:      '0 24px 64px rgba(0,0,0,0.5)',
            animation:      'scaleIn 0.25s ease forwards',
            maxHeight:      '90vh',
            display:        'flex',
            flexDirection:  'column',
            overflow:       'hidden',
          }}
        >
        {/* Header */}
        <div style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          padding:        '20px 24px',
          borderBottom:   '1px solid var(--border)',
          flexShrink:     0,
        }}>
          <h2 style={{
            fontFamily:    'var(--font-display)',
            fontSize:      '1.1rem',
            fontWeight:    700,
            color:         'var(--text-primary)',
            letterSpacing: '-0.2px',
          }}>
            {title}
          </h2>

          <button
            onClick={onClose}
            style={{
              background:   'var(--bg-subtle)',
              border:       '1px solid var(--border)',
              borderRadius: 'var(--radius-xs)',
              color:        'var(--text-secondary)',
              width:        '30px',
              height:       '30px',
              display:      'flex',
              alignItems:   'center',
              justifyContent:'center',
              cursor:       'pointer',
              fontSize:     '1rem',
              transition:   'all var(--transition)',
              flexShrink:   0,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background   = 'var(--red-dim)'
              e.currentTarget.style.borderColor  = 'var(--red)'
              e.currentTarget.style.color        = 'var(--red)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background   = 'var(--bg-subtle)'
              e.currentTarget.style.borderColor  = 'var(--border)'
              e.currentTarget.style.color        = 'var(--text-secondary)'
            }}
          >
            ✕
          </button>
        </div>

        {/* Scrollable body */}
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
          {children}
        </div>
        </div>
      </div>
    </>
  )
}