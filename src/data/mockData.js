// src/data/mockData.js

export const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Healthcare',
  'Utilities',
  'Rent',
  'Salary',
  'Freelance',
  'Investment',
]

export const CATEGORY_COLORS = {
  'Food & Dining':  '#ff4d6a',
  'Transportation': '#4d9fff',
  'Shopping':       '#ffd166',
  'Entertainment':  '#b47dff',
  'Healthcare':     '#00e5a0',
  'Utilities':      '#ff9f43',
  'Rent':           '#ee5a24',
  'Salary':         '#00e5a0',
  'Freelance':      '#4d9fff',
  'Investment':     '#b47dff',
}

export const CATEGORY_ICONS = {
  'Food & Dining':  '🍔',
  'Transportation': '🚗',
  'Shopping':       '🛍️',
  'Entertainment':  '🎬',
  'Healthcare':     '🏥',
  'Utilities':      '⚡',
  'Rent':           '🏠',
  'Salary':         '💼',
  'Freelance':      '💻',
  'Investment':     '📈',
}

// Helper to generate an ISO date string N days ago
const daysAgo = (n) => {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().split('T')[0]
}

let _id = 1
const tx = (date, description, amount, category, type) => ({
  id: String(_id++),
  date,
  description,
  amount,
  category,
  type, // 'income' | 'expense'
})

export const INITIAL_TRANSACTIONS = [
  // ── Month 0 (this month) ──────────────────────────────
  tx(daysAgo(1),  'Monthly Salary',          85000, 'Salary',         'income'),
  tx(daysAgo(2),  'Swiggy Order',              450, 'Food & Dining',  'expense'),
  tx(daysAgo(3),  'Uber Ride',                 220, 'Transportation', 'expense'),
  tx(daysAgo(4),  'Netflix Subscription',      649, 'Entertainment',  'expense'),
  tx(daysAgo(5),  'Grocery - DMart',          2100, 'Food & Dining',  'expense'),
  tx(daysAgo(6),  'Freelance Project A',      12000, 'Freelance',     'income'),
  tx(daysAgo(7),  'Electricity Bill',          1800, 'Utilities',     'expense'),
  tx(daysAgo(8),  'Amazon Shopping',           3400, 'Shopping',      'expense'),
  tx(daysAgo(9),  'Doctor Consultation',        800, 'Healthcare',    'expense'),
  tx(daysAgo(10), 'Mutual Fund SIP',           5000, 'Investment',    'expense'),

  // ── Month 1 (last month) ─────────────────────────────
  tx(daysAgo(32), 'Monthly Salary',           85000, 'Salary',        'income'),
  tx(daysAgo(33), 'Zomato Order',               380, 'Food & Dining', 'expense'),
  tx(daysAgo(34), 'Ola Cab',                    310, 'Transportation','expense'),
  tx(daysAgo(35), 'Spotify Premium',            119, 'Entertainment', 'expense'),
  tx(daysAgo(36), 'Supermarket Run',           1850, 'Food & Dining', 'expense'),
  tx(daysAgo(37), 'Freelance Project B',       8500, 'Freelance',     'income'),
  tx(daysAgo(38), 'Water Bill',                 600, 'Utilities',     'expense'),
  tx(daysAgo(39), 'Flipkart Sale Purchase',    4200, 'Shopping',      'expense'),
  tx(daysAgo(40), 'Pharmacy',                   950, 'Healthcare',    'expense'),
  tx(daysAgo(41), 'Stock Purchase — TCS',      7500, 'Investment',    'expense'),
  tx(daysAgo(42), 'Rent Payment',             18000, 'Rent',          'expense'),
  tx(daysAgo(43), 'Petrol Fill',                900, 'Transportation','expense'),
  tx(daysAgo(44), 'Restaurant Dinner',         1400, 'Food & Dining', 'expense'),

  // ── Month 2 ───────────────────────────────────────────
  tx(daysAgo(62), 'Monthly Salary',           85000, 'Salary',        'income'),
  tx(daysAgo(63), 'Freelance Project C',      15000, 'Freelance',     'income'),
  tx(daysAgo(64), 'Rent Payment',             18000, 'Rent',          'expense'),
  tx(daysAgo(65), 'Grocery Store',             2300, 'Food & Dining', 'expense'),
  tx(daysAgo(66), 'Movie Tickets',              700, 'Entertainment', 'expense'),
  tx(daysAgo(67), 'Bus Pass Monthly',           500, 'Transportation','expense'),
  tx(daysAgo(68), 'Internet Bill',             1200, 'Utilities',     'expense'),
  tx(daysAgo(69), 'Gym Membership',            1500, 'Healthcare',    'expense'),
  tx(daysAgo(70), 'Clothes Shopping',          3800, 'Shopping',      'expense'),
  tx(daysAgo(71), 'SIP Investment',            5000, 'Investment',    'expense'),
  tx(daysAgo(72), 'Swiggy Instamart',           620, 'Food & Dining', 'expense'),

  // ── Month 3 ───────────────────────────────────────────
  tx(daysAgo(92), 'Monthly Salary',           85000, 'Salary',        'income'),
  tx(daysAgo(93), 'Freelance Project D',       9000, 'Freelance',     'income'),
  tx(daysAgo(94), 'Rent Payment',             18000, 'Rent',          'expense'),
  tx(daysAgo(95), 'Electricity Bill',          2100, 'Utilities',     'expense'),
  tx(daysAgo(96), 'Amazon Order',              2700, 'Shopping',      'expense'),
  tx(daysAgo(97), 'Rapido Ride',                180, 'Transportation','expense'),
  tx(daysAgo(98), 'Dental Checkup',           1200, 'Healthcare',     'expense'),
  tx(daysAgo(99), 'Netflix + Hotstar',          998, 'Entertainment', 'expense'),
  tx(daysAgo(100),'Restaurant Lunch',           850, 'Food & Dining', 'expense'),
  tx(daysAgo(101),'Stock — Infosys',           6000, 'Investment',    'expense'),

  // ── Month 4 ───────────────────────────────────────────
  tx(daysAgo(122),'Monthly Salary',           85000, 'Salary',        'income'),
  tx(daysAgo(123),'Freelance Project E',      11000, 'Freelance',     'income'),
  tx(daysAgo(124),'Rent Payment',             18000, 'Rent',          'expense'),
  tx(daysAgo(125),'Grocery + Vegetables',      1900, 'Food & Dining', 'expense'),
  tx(daysAgo(126),'Ola Electric Ride',          250, 'Transportation','expense'),
  tx(daysAgo(127),'Mobile Recharge',            299, 'Utilities',     'expense'),
  tx(daysAgo(128),'Meesho Order',              1600, 'Shopping',      'expense'),
  tx(daysAgo(129),'Blood Test',                 700, 'Healthcare',    'expense'),
  tx(daysAgo(130),'Concert Tickets',           2500, 'Entertainment', 'expense'),
  tx(daysAgo(131),'Mutual Fund SIP',           5000, 'Investment',    'expense'),

  // ── Month 5 ───────────────────────────────────────────
  tx(daysAgo(152),'Monthly Salary',           85000, 'Salary',        'income'),
  tx(daysAgo(153),'Bonus Payout',             20000, 'Salary',        'income'),
  tx(daysAgo(154),'Rent Payment',             18000, 'Rent',          'expense'),
  tx(daysAgo(155),'Big Basket Order',          2800, 'Food & Dining', 'expense'),
  tx(daysAgo(156),'Cab to Airport',           1100, 'Transportation', 'expense'),
  tx(daysAgo(157),'Annual Insurance',          8000, 'Healthcare',    'expense'),
  tx(daysAgo(158),'Electronics Purchase',     12000, 'Shopping',      'expense'),
  tx(daysAgo(159),'Gas Bill',                   450, 'Utilities',     'expense'),
  tx(daysAgo(160),'OTT Bundle',                999, 'Entertainment',  'expense'),
  tx(daysAgo(161),'Stock Portfolio',           9000, 'Investment',    'expense'),
]