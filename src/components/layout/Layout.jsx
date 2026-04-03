// src/components/layout/Layout.jsx
import { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import Header  from './Header'

export default function Layout({ children }) {
  // Mobile sidebar open/close
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Close sidebar when screen gets wide enough
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const handler = (e) => { if (e.matches) setSidebarOpen(false) }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Prevent body scroll when mobile overlay is open
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [sidebarOpen])

  return (
    <>
      {/* ── Responsive styles injected once ── */}
      <style>{`
        .layout-root {
          display: flex;
          min-height: 100vh;
          background: var(--bg-base);
        }

        /* Sidebar: always visible on desktop */
        .layout-sidebar-desktop {
          display: flex;
        }

        /* Mobile hamburger button: hidden on desktop */
        .mobile-menu-btn {
          display: none !important;
        }

        /* Header subtitle: visible on desktop */
        .header-subtitle {
          display: block;
        }

        /* Header date: visible on desktop */
        .header-date {
          display: flex;
        }

        @media (max-width: 767px) {
          /* Hide desktop sidebar */
          .layout-sidebar-desktop {
            display: none !important;
          }

          /* Show hamburger button */
          .mobile-menu-btn {
            display: flex !important;
          }

          /* Hide subtitle on small screens */
          .header-subtitle {
            display: none !important;
          }

          /* Hide date on small screens to save space */
          .header-date {
            display: none !important;
          }

          /* Tighten main padding on mobile */
          .layout-main-content {
            padding: 16px !important;
          }
        }

        @media (max-width: 480px) {
          .layout-main-content {
            padding: 12px !important;
          }
        }
      `}</style>

      <div className="layout-root">

        {/* ── Desktop sidebar (always visible ≥768px) ── */}
        <div className="layout-sidebar-desktop">
          <Sidebar />
        </div>

        {/* ── Mobile overlay sidebar ── */}
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <div
              onClick={() => setSidebarOpen(false)}
              style={{
                position:   'fixed',
                inset:      0,
                background: 'rgba(0,0,0,0.6)',
                zIndex:     99,
                backdropFilter: 'blur(2px)',
              }}
            />

            {/* Drawer */}
            <div
              style={{
                position:  'fixed',
                top:       0,
                left:      0,
                height:    '100vh',
                zIndex:    100,
                animation: 'slideInLeft 0.25s ease forwards',
              }}
            >
              <Sidebar onClose={() => setSidebarOpen(false)} />
            </div>
          </>
        )}

        {/* ── Main content column ── */}
        <div
          style={{
            flex:           1,
            display:        'flex',
            flexDirection:  'column',
            minWidth:       0,          // prevents flex overflow
            minHeight:      '100vh',
          }}
        >
          <Header onMenuClick={() => setSidebarOpen(true)} />

          <main
            className="layout-main-content"
            style={{
              flex:      1,
              padding:   '28px 32px',
              overflowY: 'auto',
            }}
          >
            {children}
          </main>
        </div>
      </div>
    </>
  )
}