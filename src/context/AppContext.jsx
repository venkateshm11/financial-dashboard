// src/context/AppContext.jsx
import { createContext, useContext, useReducer, useEffect } from 'react'
import { INITIAL_TRANSACTIONS } from '../data/mockData'

// ─── 1. Initial State ────────────────────────────────────────────────────────
const loadFromStorage = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key)
    return stored !== null ? JSON.parse(stored) : fallback
  } catch {
    return fallback
  }
}

const initialState = {
  // Transactions — loaded from localStorage, fallback to mock data
  transactions: loadFromStorage('fd_transactions', INITIAL_TRANSACTIONS),

  // Role: 'viewer' | 'admin'
  role: loadFromStorage('fd_role', 'admin'),

  // Theme: 'dark' | 'light'
  theme: loadFromStorage('fd_theme', 'dark'),

  // Active page for navigation
  activePage: 'Dashboard',

  // Filters for the transactions section
  filters: {
    search:    '',
    type:      'all',       // 'all' | 'income' | 'expense'
    category:  'all',
    sortBy:    'date',      // 'date' | 'amount' | 'description'
    sortOrder: 'desc',      // 'asc' | 'desc'
    dateFrom:  '',
    dateTo:    '',
  },
}

// ─── 2. Reducer ──────────────────────────────────────────────────────────────
function appReducer(state, action) {
  switch (action.type) {

    // ── Transactions ──
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      }

    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(tx =>
          tx.id === action.payload.id ? action.payload : tx
        ),
      }

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(tx => tx.id !== action.payload),
      }

    case 'RESET_TRANSACTIONS':
      return {
        ...state,
        transactions: INITIAL_TRANSACTIONS,
      }

    // ── Role ──
    case 'SET_ROLE':
      return { ...state, role: action.payload }

    // ── Theme ──
    case 'SET_THEME':
      return { ...state, theme: action.payload }

    // ── Navigation ──
    case 'SET_PAGE':
      return { ...state, activePage: action.payload }

    // ── Filters ──
    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.payload.key]: action.payload.value },
      }

    case 'RESET_FILTERS':
      return {
        ...state,
        filters: initialState.filters,
      }

    default:
      return state
  }
}

// ─── 3. Context ──────────────────────────────────────────────────────────────
const AppContext = createContext(null)

// ─── 4. Provider ─────────────────────────────────────────────────────────────
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // ── Persist key slices to localStorage on every state change ──
  useEffect(() => {
    localStorage.setItem('fd_transactions', JSON.stringify(state.transactions))
  }, [state.transactions])

  useEffect(() => {
    localStorage.setItem('fd_role', JSON.stringify(state.role))
  }, [state.role])

  useEffect(() => {
    localStorage.setItem('fd_theme', JSON.stringify(state.theme))
    document.documentElement.setAttribute('data-theme', state.theme)
  }, [state.theme])

  // ── Action creators (cleaner API for components) ──
  const actions = {
    addTransaction:    (tx)       => dispatch({ type: 'ADD_TRANSACTION',    payload: tx }),
    editTransaction:   (tx)       => dispatch({ type: 'EDIT_TRANSACTION',   payload: tx }),
    deleteTransaction: (id)       => dispatch({ type: 'DELETE_TRANSACTION', payload: id }),
    resetTransactions: ()         => dispatch({ type: 'RESET_TRANSACTIONS' }),
    setRole:           (role)     => dispatch({ type: 'SET_ROLE',           payload: role }),
    setTheme:          (theme)    => dispatch({ type: 'SET_THEME',          payload: theme }),
    setPage:           (page)     => dispatch({ type: 'SET_PAGE',           payload: page }),
    setFilter:         (key, val) => dispatch({ type: 'SET_FILTER',         payload: { key, value: val } }),
    resetFilters:      ()         => dispatch({ type: 'RESET_FILTERS' }),
  }

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  )
}

// ─── 5. Custom hook (use this in every component) ────────────────────────────
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}

// ─── 6. Derived data helpers (selectors) ─────────────────────────────────────

/** Returns total income from a transactions array */
export const getTotalIncome = (txs) =>
  txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)

/** Returns total expenses from a transactions array */
export const getTotalExpenses = (txs) =>
  txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)

/** Returns current balance */
export const getBalance = (txs) => getTotalIncome(txs) - getTotalExpenses(txs)

/** Returns spending grouped by category: [{ name, value, color }] */
export const getSpendingByCategory = (txs, CATEGORY_COLORS) => {
  const map = {}
  txs.filter(t => t.type === 'expense').forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount
  })
  return Object.entries(map)
    .map(([name, value]) => ({ name, value, color: CATEGORY_COLORS[name] || '#888' }))
    .sort((a, b) => b.value - a.value)
}

/** Returns monthly summary for the last N months: [{ month, income, expenses, balance }] */
export const getMonthlyData = (txs, monthsBack = 6) => {
  const result = []
  for (let i = monthsBack - 1; i >= 0; i--) {
    const d = new Date()
    d.setMonth(d.getMonth() - i)
    const year  = d.getFullYear()
    const month = d.getMonth()
    const label = d.toLocaleString('default', { month: 'short', year: '2-digit' })

    const monthTxs = txs.filter(t => {
      const td = new Date(t.date)
      return td.getFullYear() === year && td.getMonth() === month
    })

    const income   = getTotalIncome(monthTxs)
    const expenses = getTotalExpenses(monthTxs)

    result.push({ month: label, income, expenses, balance: income - expenses })
  }
  return result
}

/** Apply all filters + sort to a transactions array */
export const getFilteredTransactions = (txs, filters) => {
  let result = [...txs]

  // Search
  if (filters.search) {
    const q = filters.search.toLowerCase()
    result = result.filter(t =>
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    )
  }

  // Type filter
  if (filters.type !== 'all') {
    result = result.filter(t => t.type === filters.type)
  }

  // Category filter
  if (filters.category !== 'all') {
    result = result.filter(t => t.category === filters.category)
  }

  // Date range
  if (filters.dateFrom) {
    result = result.filter(t => t.date >= filters.dateFrom)
  }
  if (filters.dateTo) {
    result = result.filter(t => t.date <= filters.dateTo)
  }

  // Sort
  result.sort((a, b) => {
    let valA = a[filters.sortBy]
    let valB = b[filters.sortBy]
    if (filters.sortBy === 'amount') {
      valA = Number(valA); valB = Number(valB)
    }
    if (valA < valB) return filters.sortOrder === 'asc' ? -1 : 1
    if (valA > valB) return filters.sortOrder === 'asc' ? 1 : -1
    return 0
  })

  return result
}