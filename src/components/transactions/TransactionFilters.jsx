// src/components/transactions/TransactionFilters.jsx
import { useApp } from '../../context/AppContext'
import { CATEGORIES } from '../../data/mockData'

// ─── Small filter pill button ─────────────────────────────────────────────────
function FilterPill({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background:   active ? 'var(--accent-dim)' : 'var(--bg-subtle)',
        border:       active ? '1px solid var(--accent)' : '1px solid var(--border)',
        borderRadius: 'var(--radius-xs)',
        color:        active ? 'var(--accent)' : 'var(--text-secondary)',
        fontFamily:   'var(--font-mono)',
        fontSize:     '0.75rem',
        fontWeight:   active ? 600 : 400,
        padding:      '5px 12px',
        cursor:       'pointer',
        transition:   'all var(--transition)',
        whiteSpace:   'nowrap',
      }}
    >
      {label}
    </button>
  )
}

// ─── Sort button with direction arrow ────────────────────────────────────────
function SortButton({ label, field, currentSort, currentOrder, onSort }) {
  const isActive = currentSort === field
  const arrow    = isActive ? (currentOrder === 'asc' ? ' ↑' : ' ↓') : ''

  return (
    <button
      onClick={() => onSort(field)}
      style={{
        background:   isActive ? 'var(--bg-subtle)' : 'transparent',
        border:       isActive ? '1px solid var(--border)' : '1px solid transparent',
        borderRadius: 'var(--radius-xs)',
        color:        isActive ? 'var(--text-primary)' : 'var(--text-muted)',
        fontFamily:   'var(--font-mono)',
        fontSize:     '0.75rem',
        padding:      '5px 10px',
        cursor:       'pointer',
        transition:   'all var(--transition)',
        whiteSpace:   'nowrap',
      }}
    >
      {label}{arrow}
    </button>
  )
}

// ─── Filters bar ─────────────────────────────────────────────────────────────
export default function TransactionFilters({ filteredCount, totalCount }) {
  const { state, actions } = useApp()
  const { filters }        = state

  const setF = (key, val) => actions.setFilter(key, val)

  const handleSort = (field) => {
    if (filters.sortBy === field) {
      setF('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setF('sortBy',    field)
      setF('sortOrder', 'desc')
    }
  }

  const hasActiveFilters =
    filters.search   !== '' ||
    filters.type     !== 'all' ||
    filters.category !== 'all' ||
    filters.dateFrom !== '' ||
    filters.dateTo   !== ''

  return (
    <div style={{
      background:    'var(--bg-surface)',
      border:        '1px solid var(--border)',
      borderRadius:  'var(--radius-lg)',
      padding:       '18px 20px',
      display:       'flex',
      flexDirection: 'column',
      gap:           '14px',
      boxShadow:     'var(--shadow-card)',
    }}>

      {/* ── Row 1: Search + result count ── */}
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>

        {/* Search input */}
        <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
          <span style={{
            position:  'absolute',
            left:      '12px',
            top:       '50%',
            transform: 'translateY(-50%)',
            color:     'var(--text-muted)',
            fontSize:  '0.9rem',
            pointerEvents: 'none',
          }}>
            🔍
          </span>
          <input
            type="text"
            placeholder="Search by description or category..."
            value={filters.search}
            onChange={e => setF('search', e.target.value)}
            style={{
              width:        '100%',
              background:   'var(--bg-subtle)',
              border:       '1px solid var(--border)',
              borderRadius: 'var(--radius-sm)',
              color:        'var(--text-primary)',
              fontFamily:   'var(--font-body)',
              fontSize:     '0.85rem',
              padding:      '9px 12px 9px 36px',
              outline:      'none',
              transition:   'border-color var(--transition)',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
            onBlur={e  => e.target.style.borderColor = 'var(--border)'}
          />
        </div>

        {/* Result count */}
        <div style={{
          fontFamily:  'var(--font-mono)',
          fontSize:    '0.75rem',
          color:       'var(--text-muted)',
          whiteSpace:  'nowrap',
          flexShrink:  0,
        }}>
          <span style={{ color: 'var(--accent)', fontWeight: 600 }}>
            {filteredCount}
          </span>
          {' / '}{totalCount} transactions
        </div>

        {/* Clear filters button */}
        {hasActiveFilters && (
          <button
            onClick={actions.resetFilters}
            style={{
              background:   'var(--red-dim)',
              border:       '1px solid var(--red)',
              borderRadius: 'var(--radius-xs)',
              color:        'var(--red)',
              fontFamily:   'var(--font-mono)',
              fontSize:     '0.72rem',
              padding:      '5px 12px',
              cursor:       'pointer',
              whiteSpace:   'nowrap',
              transition:   'all var(--transition)',
            }}
          >
            ✕ Clear filters
          </button>
        )}
      </div>

      {/* ── Row 2: Type filters ── */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
        <span style={{
          fontFamily:    'var(--font-mono)',
          fontSize:      '0.65rem',
          color:         'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginRight:   '4px',
          whiteSpace:    'nowrap',
        }}>
          Type:
        </span>
        {['all', 'income', 'expense'].map(t => (
          <FilterPill
            key={t}
            label={t === 'all' ? 'All' : t === 'income' ? '📈 Income' : '📉 Expense'}
            active={filters.type === t}
            onClick={() => setF('type', t)}
          />
        ))}
      </div>

      {/* ── Row 3: Category filter ── */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
        <span style={{
          fontFamily:    'var(--font-mono)',
          fontSize:      '0.65rem',
          color:         'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginRight:   '4px',
          whiteSpace:    'nowrap',
        }}>
          Category:
        </span>
        <FilterPill
          label="All"
          active={filters.category === 'all'}
          onClick={() => setF('category', 'all')}
        />
        {CATEGORIES.map(cat => (
          <FilterPill
            key={cat}
            label={cat}
            active={filters.category === cat}
            onClick={() => setF('category', cat)}
          />
        ))}
      </div>

      {/* ── Row 4: Date range + Sort ── */}
      <div style={{
        display:     'flex',
        gap:         '12px',
        alignItems:  'center',
        flexWrap:    'wrap',
      }}>

        {/* Date from */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.65rem',
            color:         'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            whiteSpace:    'nowrap',
          }}>
            From:
          </span>
          <input
            type="date"
            value={filters.dateFrom}
            onChange={e => setF('dateFrom', e.target.value)}
            style={{
              background:   'var(--bg-subtle)',
              border:       '1px solid var(--border)',
              borderRadius: 'var(--radius-xs)',
              color:        'var(--text-primary)',
              fontFamily:   'var(--font-mono)',
              fontSize:     '0.75rem',
              padding:      '5px 8px',
              outline:      'none',
              cursor:       'pointer',
            }}
          />
        </div>

        {/* Date to */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.65rem',
            color:         'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            whiteSpace:    'nowrap',
          }}>
            To:
          </span>
          <input
            type="date"
            value={filters.dateTo}
            onChange={e => setF('dateTo', e.target.value)}
            style={{
              background:   'var(--bg-subtle)',
              border:       '1px solid var(--border)',
              borderRadius: 'var(--radius-xs)',
              color:        'var(--text-primary)',
              fontFamily:   'var(--font-mono)',
              fontSize:     '0.75rem',
              padding:      '5px 8px',
              outline:      'none',
              cursor:       'pointer',
            }}
          />
        </div>

        {/* Divider */}
        <div style={{
          width:      '1px',
          height:     '20px',
          background: 'var(--border)',
          flexShrink: 0,
        }}/>

        {/* Sort buttons */}
        <span style={{
          fontFamily:    'var(--font-mono)',
          fontSize:      '0.65rem',
          color:         'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          whiteSpace:    'nowrap',
        }}>
          Sort:
        </span>
        <SortButton label="Date"   field="date"        currentSort={filters.sortBy} currentOrder={filters.sortOrder} onSort={handleSort} />
        <SortButton label="Amount" field="amount"      currentSort={filters.sortBy} currentOrder={filters.sortOrder} onSort={handleSort} />
        <SortButton label="Name"   field="description" currentSort={filters.sortBy} currentOrder={filters.sortOrder} onSort={handleSort} />
      </div>
    </div>
  )
}