// src/components/transactions/TransactionTable.jsx
import { useState } from 'react'
import { useApp }   from '../../context/AppContext'
import { CATEGORY_ICONS, CATEGORY_COLORS } from '../../data/mockData'
import Badge  from '../ui/Badge'
import Button from '../ui/Button'
import Modal  from '../ui/Modal'
import TransactionForm from './TransactionForm'

// ─── Format currency ──────────────────────────────────────────────────────────
const fmt = (v) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(v)

// ─── Format date ─────────────────────────────────────────────────────────────
const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  })

// ─── Empty state ─────────────────────────────────────────────────────────────
function EmptyState({ hasFilters }) {
  return (
    <div style={{
      display:        'flex',
      flexDirection:  'column',
      alignItems:     'center',
      justifyContent: 'center',
      padding:        '64px 24px',
      gap:            '12px',
    }}>
      <span style={{ fontSize: '2.5rem' }}>
        {hasFilters ? '🔍' : '💸'}
      </span>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize:   '1rem',
        fontWeight: 600,
        color:      'var(--text-secondary)',
      }}>
        {hasFilters ? 'No transactions match your filters' : 'No transactions yet'}
      </p>
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize:   '0.78rem',
        color:      'var(--text-muted)',
        textAlign:  'center',
      }}>
        {hasFilters
          ? 'Try adjusting your search or clearing the filters'
          : 'Add your first transaction using the button above'}
      </p>
    </div>
  )
}

// ─── Delete confirmation modal ────────────────────────────────────────────────
function DeleteConfirm({ tx, onConfirm, onCancel }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{
        background:   'var(--red-dim)',
        border:       '1px solid var(--red)',
        borderRadius: 'var(--radius-md)',
        padding:      '14px 16px',
        display:      'flex',
        gap:          '12px',
        alignItems:   'flex-start',
      }}>
        <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>⚠️</span>
        <div>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize:   '0.9rem',
            fontWeight: 600,
            color:      'var(--red)',
            marginBottom:'4px',
          }}>
            Delete this transaction?
          </p>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize:   '0.8rem',
            color:      'var(--text-secondary)',
          }}>
            "{tx?.description}" — {fmt(tx?.amount)}
          </p>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize:   '0.75rem',
            color:      'var(--text-muted)',
            marginTop:  '4px',
          }}>
            This action cannot be undone.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button variant="danger"    onClick={onConfirm}>🗑️ Delete</Button>
      </div>
    </div>
  )
}

// ─── Main Table ───────────────────────────────────────────────────────────────
export default function TransactionTable({ transactions, hasFilters }) {
  const { state, actions } = useApp()
  const isAdmin            = state.role === 'admin'

  const [editTx,     setEditTx]     = useState(null)   // tx being edited
  const [deleteTx,   setDeleteTx]   = useState(null)   // tx being deleted
  const [showEdit,   setShowEdit]   = useState(false)
  const [showDelete, setShowDelete] = useState(false)

  const handleEdit = (tx) => {
    setEditTx(tx)
    setShowEdit(true)
  }

  const handleDeleteClick = (tx) => {
    setDeleteTx(tx)
    setShowDelete(true)
  }

  const handleDeleteConfirm = () => {
    if (deleteTx) actions.deleteTransaction(deleteTx.id)
    setShowDelete(false)
    setDeleteTx(null)
  }

  if (transactions.length === 0) {
    return (
      <div style={{
        background:   'var(--bg-surface)',
        border:       '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        boxShadow:    'var(--shadow-card)',
      }}>
        <EmptyState hasFilters={hasFilters} />
      </div>
    )
  }

  return (
    <>
      {/* ── Table container ── */}
      <div style={{
        background:   'var(--bg-surface)',
        border:       '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        boxShadow:    'var(--shadow-card)',
        overflow:     'hidden',
      }}>

        {/* Scrollable wrapper for horizontal overflow on mobile */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width:           '100%',
            borderCollapse:  'collapse',
            minWidth:        '600px',
          }}>

            {/* ── Head ── */}
            <thead>
              <tr style={{
                background:   'var(--bg-elevated)',
                borderBottom: '1px solid var(--border)',
              }}>
                {['Date', 'Description', 'Category', 'Type', 'Amount', isAdmin ? 'Actions' : ''].map(h => (
                  h !== '' && (
                    <th
                      key={h}
                      style={{
                        padding:       '12px 16px',
                        textAlign:     h === 'Amount' || h === 'Actions' ? 'right' : 'left',
                        fontFamily:    'var(--font-mono)',
                        fontSize:      '0.68rem',
                        fontWeight:    600,
                        color:         'var(--text-muted)',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        whiteSpace:    'nowrap',
                      }}
                    >
                      {h}
                    </th>
                  )
                ))}
              </tr>
            </thead>

            {/* ── Body ── */}
            <tbody>
              {transactions.map((tx, i) => (
                <tr
                  key={tx.id}
                  style={{
                    borderBottom: '1px solid var(--border-subtle)',
                    transition:   'background var(--transition)',
                    opacity:       0,
                    animation:    'fadeIn 0.3s ease forwards',
                    animationDelay:`${i * 0.03}s`,
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  {/* Date */}
                  <td style={{
                    padding:    '13px 16px',
                    fontFamily: 'var(--font-mono)',
                    fontSize:   '0.78rem',
                    color:      'var(--text-muted)',
                    whiteSpace: 'nowrap',
                  }}>
                    {fmtDate(tx.date)}
                  </td>

                  {/* Description */}
                  <td style={{
                    padding:    '13px 16px',
                    maxWidth:   '240px',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {/* Icon */}
                      <div style={{
                        width:          '32px',
                        height:         '32px',
                        borderRadius:   'var(--radius-xs)',
                        background:     'var(--bg-subtle)',
                        border:         '1px solid var(--border)',
                        display:        'flex',
                        alignItems:     'center',
                        justifyContent: 'center',
                        fontSize:       '0.9rem',
                        flexShrink:     0,
                      }}>
                        {CATEGORY_ICONS[tx.category] || '💸'}
                      </div>
                      <span style={{
                        fontFamily:   'var(--font-body)',
                        fontSize:     '0.85rem',
                        fontWeight:   500,
                        color:        'var(--text-primary)',
                        overflow:     'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace:   'nowrap',
                      }}>
                        {tx.description}
                      </span>
                    </div>
                  </td>

                  {/* Category */}
                  <td style={{ padding: '13px 16px' }}>
                    <span style={{
                      fontFamily:   'var(--font-mono)',
                      fontSize:     '0.75rem',
                      color:        CATEGORY_COLORS[tx.category] || 'var(--text-secondary)',
                      background:   `${CATEGORY_COLORS[tx.category]}18` || 'var(--bg-subtle)',
                      border:       `1px solid ${CATEGORY_COLORS[tx.category]}33` || 'var(--border)',
                      borderRadius: 'var(--radius-xs)',
                      padding:      '3px 8px',
                      whiteSpace:   'nowrap',
                    }}>
                      {tx.category}
                    </span>
                  </td>

                  {/* Type */}
                  <td style={{ padding: '13px 16px' }}>
                    <Badge variant={tx.type === 'income' ? 'income' : 'expense'} size="xs">
                      {tx.type === 'income' ? '↑ Income' : '↓ Expense'}
                    </Badge>
                  </td>

                  {/* Amount */}
                  <td style={{
                    padding:    '13px 16px',
                    textAlign:  'right',
                    fontFamily: 'var(--font-mono)',
                    fontSize:   '0.9rem',
                    fontWeight: 700,
                    color:      tx.type === 'income' ? 'var(--accent)' : 'var(--red)',
                    whiteSpace: 'nowrap',
                  }}>
                    {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount)}
                  </td>

                  {/* Actions (Admin only) */}
                  {isAdmin && (
                    <td style={{ padding: '13px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                        <ActionBtn
                          onClick={() => handleEdit(tx)}
                          color="var(--blue)"
                          dimColor="var(--blue-dim)"
                          title="Edit"
                        >
                          ✏️
                        </ActionBtn>
                        <ActionBtn
                          onClick={() => handleDeleteClick(tx)}
                          color="var(--red)"
                          dimColor="var(--red-dim)"
                          title="Delete"
                        >
                          🗑️
                        </ActionBtn>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer: total row */}
        <div style={{
          borderTop:      '1px solid var(--border)',
          padding:        '12px 16px',
          display:        'flex',
          justifyContent: 'space-between',
          alignItems:     'center',
          flexWrap:       'wrap',
          gap:            '8px',
          background:     'var(--bg-elevated)',
        }}>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize:   '0.72rem',
            color:      'var(--text-muted)',
          }}>
            Showing {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            {[
              {
                label: 'Total In',
                value: fmt(transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)),
                color: 'var(--accent)',
              },
              {
                label: 'Total Out',
                value: fmt(transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)),
                color: 'var(--red)',
              },
            ].map(({ label, value, color }) => (
              <div key={label} style={{ textAlign: 'right' }}>
                <p style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize:   '0.62rem',
                  color:      'var(--text-muted)',
                  textTransform:'uppercase',
                  letterSpacing:'1px',
                }}>
                  {label}
                </p>
                <p style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize:   '0.88rem',
                  fontWeight: 700,
                  color,
                }}>
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Edit modal ── */}
      <Modal
        isOpen={showEdit}
        onClose={() => setShowEdit(false)}
        title="Edit Transaction"
      >
        <TransactionForm
          existing={editTx}
          onSuccess={() => setShowEdit(false)}
          onCancel={() => setShowEdit(false)}
        />
      </Modal>

      {/* ── Delete confirm modal ── */}
      <Modal
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        title="Confirm Delete"
        width="420px"
      >
        <DeleteConfirm
          tx={deleteTx}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setShowDelete(false)}
        />
      </Modal>
    </>
  )
}

// ─── Small icon action button ─────────────────────────────────────────────────
function ActionBtn({ children, onClick, color, dimColor, title }) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        background:   'var(--bg-subtle)',
        border:       '1px solid var(--border)',
        borderRadius: 'var(--radius-xs)',
        color:        'var(--text-secondary)',
        width:        '28px',
        height:       '28px',
        display:      'flex',
        alignItems:   'center',
        justifyContent:'center',
        cursor:       'pointer',
        fontSize:     '0.8rem',
        transition:   'all var(--transition)',
        flexShrink:   0,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background  = dimColor
        e.currentTarget.style.borderColor = color
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background  = 'var(--bg-subtle)'
        e.currentTarget.style.borderColor = 'var(--border)'
      }}
    >
      {children}
    </button>
  )
}