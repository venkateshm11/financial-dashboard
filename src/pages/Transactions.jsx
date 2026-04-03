// src/pages/Transactions.jsx
import { useState } from 'react'
import { useApp, getFilteredTransactions } from '../context/AppContext'
import { exportCSV, exportJSON }           from '../utils/export'
import TransactionFilters from '../components/transactions/TransactionFilters'
import TransactionTable   from '../components/transactions/TransactionTable'
import TransactionForm    from '../components/transactions/TransactionForm'
import Modal              from '../components/ui/Modal'
import Button             from '../components/ui/Button'

export default function Transactions() {
  const { state }  = useApp()
  const isAdmin    = state.role === 'admin'
  const [showAdd, setShowAdd] = useState(false)

  // Apply all filters + sorting from context
  const filtered = getFilteredTransactions(state.transactions, state.filters)

  const hasFilters =
    state.filters.search   !== '' ||
    state.filters.type     !== 'all' ||
    state.filters.category !== 'all' ||
    state.filters.dateFrom !== '' ||
    state.filters.dateTo   !== ''

  return (
    <div style={{
      display:       'flex',
      flexDirection: 'column',
      gap:           '20px',
      paddingBottom: '32px',
    }}>

      {/* ── Page action bar ── */}
      <div style={{
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between',
        flexWrap:       'wrap',
        gap:            '12px',
        opacity:         0,
        animation:      'fadeIn 0.3s ease forwards',
      }}>

        {/* Left: stats */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {[
            {
              label: 'Total',
              value: state.transactions.length,
              color: 'var(--text-primary)',
            },
            {
              label: 'Income',
              value: state.transactions.filter(t => t.type === 'income').length,
              color: 'var(--accent)',
            },
            {
              label: 'Expense',
              value: state.transactions.filter(t => t.type === 'expense').length,
              color: 'var(--red)',
            },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              style={{
                background:   'var(--bg-surface)',
                border:       '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                padding:      '8px 16px',
                textAlign:    'center',
              }}
            >
              <p style={{
                fontFamily: 'var(--font-mono)',
                fontSize:   '1.1rem',
                fontWeight: 700,
                color,
                lineHeight: 1,
              }}>
                {value}
              </p>
              <p style={{
                fontFamily: 'var(--font-mono)',
                fontSize:   '0.65rem',
                color:      'var(--text-muted)',
                marginTop:  '3px',
                textTransform:'uppercase',
                letterSpacing:'1px',
              }}>
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* Right: Export + Add buttons */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>

          {/* Export CSV */}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => exportCSV(filtered)}
          >
            ⬇️ CSV
          </Button>

          {/* Export JSON */}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => exportJSON(filtered)}
          >
            ⬇️ JSON
          </Button>

          {/* Add transaction — Admin only */}
          {isAdmin && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowAdd(true)}
            >
              ➕ Add Transaction
            </Button>
          )}
        </div>
      </div>

      {/* ── Filters bar ── */}
      <div style={{ opacity: 0, animation: 'fadeIn 0.35s ease forwards', animationDelay: '0.05s' }}>
        <TransactionFilters
          filteredCount={filtered.length}
          totalCount={state.transactions.length}
        />
      </div>

      {/* ── Viewer notice (read-only mode) ── */}
      {!isAdmin && (
        <div style={{
          background:   'var(--blue-dim)',
          border:       '1px solid var(--blue)',
          borderRadius: 'var(--radius-md)',
          padding:      '10px 16px',
          display:      'flex',
          alignItems:   'center',
          gap:          '10px',
          opacity:       0,
          animation:    'fadeIn 0.35s ease forwards',
          animationDelay:'0.08s',
        }}>
          <span style={{ fontSize: '1rem' }}>👁️</span>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize:   '0.82rem',
            color:      'var(--blue)',
          }}>
            You are in <strong>Viewer mode</strong> — switch to Admin in the sidebar to add, edit or delete transactions.
          </p>
        </div>
      )}

      {/* ── Transaction table ── */}
      <div style={{ opacity: 0, animation: 'fadeIn 0.4s ease forwards', animationDelay: '0.1s' }}>
        <TransactionTable
          transactions={filtered}
          hasFilters={hasFilters}
        />
      </div>

      {/* ── Add Transaction modal ── */}
      <Modal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        title="Add Transaction"
      >
        <TransactionForm
          onSuccess={() => setShowAdd(false)}
          onCancel={() => setShowAdd(false)}
        />
      </Modal>
    </div>
  )
}