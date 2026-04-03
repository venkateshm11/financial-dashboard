// src/components/transactions/TransactionForm.jsx
import { useState } from 'react'
import { Input, Select } from '../ui/Input'
import Button from '../ui/Button'
import { CATEGORIES } from '../../data/mockData'
import { useApp } from '../../context/AppContext'

// ─── Build a blank transaction object ────────────────────────────────────────
const blank = () => ({
  description: '',
  amount:      '',
  category:    CATEGORIES[0],
  type:        'expense',
  date:        new Date().toISOString().split('T')[0],
})

// ─── Form ─────────────────────────────────────────────────────────────────────
export default function TransactionForm({ existing, onSuccess, onCancel }) {
  const { actions } = useApp()
  const isEdit      = Boolean(existing)

  const [form,   setForm]   = useState(existing
    ? {
        description: existing.description,
        amount:      String(existing.amount),
        category:    existing.category,
        type:        existing.type,
        date:        existing.date,
      }
    : blank()
  )
  const [errors, setErrors] = useState({})

  // ── Field updater ──
  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: '' }))
  }

  // ── Validation ──
  const validate = () => {
    const e = {}
    if (!form.description.trim())       e.description = 'Description is required'
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
                                        e.amount      = 'Enter a valid positive amount'
    if (!form.date)                     e.date        = 'Date is required'
    return e
  }

  // ── Submit ──
  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }

    const tx = {
      id:          isEdit ? existing.id : String(Date.now()),
      description: form.description.trim(),
      amount:      Number(form.amount),
      category:    form.category,
      type:        form.type,
      date:        form.date,
    }

    if (isEdit) actions.editTransaction(tx)
    else        actions.addTransaction(tx)

    onSuccess?.()
  }

  // ── Category options ──
  const categoryOptions = CATEGORIES.map(c => ({ value: c, label: c }))

  const typeOptions = [
    { value: 'expense', label: '📉  Expense' },
    { value: 'income',  label: '📈  Income'  },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

      {/* Description */}
      <Input
        label="Description"
        value={form.description}
        onChange={v => set('description', v)}
        placeholder="e.g. Swiggy Order, Monthly Salary"
        required
        error={errors.description}
      />

      {/* Amount + Type row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <Input
          label="Amount (₹)"
          type="number"
          value={form.amount}
          onChange={v => set('amount', v)}
          placeholder="0"
          required
          min="1"
          step="1"
          error={errors.amount}
        />
        <Select
          label="Type"
          value={form.type}
          onChange={v => set('type', v)}
          options={typeOptions}
          required
        />
      </div>

      {/* Category + Date row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <Select
          label="Category"
          value={form.category}
          onChange={v => set('category', v)}
          options={categoryOptions}
          required
        />
        <Input
          label="Date"
          type="date"
          value={form.date}
          onChange={v => set('date', v)}
          required
          error={errors.date}
        />
      </div>

      {/* Preview */}
      <div style={{
        background:   'var(--bg-subtle)',
        border:       '1px solid var(--border)',
        borderRadius: 'var(--radius-sm)',
        padding:      '12px 14px',
        display:      'flex',
        alignItems:   'center',
        justifyContent:'space-between',
        gap:          '12px',
      }}>
        <div>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize:   '0.65rem',
            color:      'var(--text-muted)',
            textTransform:'uppercase',
            letterSpacing:'1px',
            marginBottom:'3px',
          }}>
            Preview
          </p>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize:   '0.85rem',
            color:      'var(--text-primary)',
          }}>
            {form.description || 'Transaction description'}
          </p>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize:   '0.72rem',
            color:      'var(--text-muted)',
            marginTop:  '2px',
          }}>
            {form.category} · {form.date || 'No date'}
          </p>
        </div>

        <p style={{
          fontFamily:    'var(--font-mono)',
          fontSize:      '1.1rem',
          fontWeight:    700,
          color:         form.type === 'income' ? 'var(--accent)' : 'var(--red)',
          whiteSpace:    'nowrap',
        }}>
          {form.type === 'income' ? '+' : '-'}₹{form.amount || '0'}
        </p>
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {isEdit ? '✏️ Save Changes' : '➕ Add Transaction'}
        </Button>
      </div>
    </div>
  )
}