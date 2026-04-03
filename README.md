# 💹 FinFlow — Finance Dashboard

A clean, interactive personal finance dashboard built with React + Vite + Tailwind CSS.

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm 9 or higher

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:5173 in your browser.

### Production Build
```bash
npm run build
npm run preview
```

---

## Project Structure
```
src/
├── components/
│   ├── layout/          Sidebar, Header, Layout wrapper
│   ├── dashboard/       Summary cards, Balance chart, Spending chart
│   ├── transactions/    Transaction table, Filters, Add/Edit modal
│   ├── insights/        Insight cards, Monthly comparison
│   └── ui/              Reusable: Button, Badge, Modal, Input
├── context/
│   └── AppContext.jsx   Global state — transactions, role, theme, filters
├── data/
│   └── mockData.js      60 seed transactions + categories + colors
├── hooks/
│   └── useLocalStorage.js
└── utils/
    └── export.js        CSV and JSON export
```

---

## Features

| Feature | Description |
|---|---|
| Dashboard overview | Summary cards + 2 charts |
| Transactions table | Filter, sort, search across all transactions |
| Role-based UI | Admin can add/edit/delete. Viewer is read-only. |
| Insights section | Top category, monthly comparison, observations |
| Dark / Light mode | Toggle persisted to localStorage |
| Data persistence | Transactions and role survive page refresh |
| Export | Download transactions as CSV or JSON |
| Responsive | Works on mobile, tablet, and desktop |

---

## Role Based Access

| Action | Viewer | Admin |
|---|---|---|
| View dashboard | ✅ | ✅ |
| View transactions | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |
| Export data | ✅ | ✅ |

Switch roles using the dropdown in the sidebar.

---

## Design System

| Token | Value |
|---|---|
| Display font | Syne (headings, logo) |
| Body font | Inter |
| Mono font | JetBrains Mono (numbers, badges) |
| Accent color | #00e5a0 (electric green) |
| Theme | Dark first, switchable to light |

---

## Tech Stack

- React 19
- Vite 6
- Tailwind CSS v4
- Recharts
- Lucide React