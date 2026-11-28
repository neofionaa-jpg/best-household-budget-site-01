// Hearth Ledger — the seed data for November 2026.
// One household, one month: two salaries, one rent payment, and the everyday
// spending of a family of four. Every figure on the site is computed from
// these rows, so the totals always reconcile.

export const MONTH_LABEL = 'November 2026';

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#7a5c3e' },
  { id: 'utilities', name: 'Utilities', color: '#4a7a8c' },
  { id: 'groceries', name: 'Groceries', color: '#4e7a3a' },
  { id: 'transport', name: 'Transport', color: '#8c6a4a' },
  { id: 'dining', name: 'Dining out', color: '#c65d2e' },
  { id: 'entertainment', name: 'Entertainment', color: '#7a5a9e' },
  { id: 'subscriptions', name: 'Subscriptions', color: '#5a6b8c' },
  { id: 'health', name: 'Health', color: '#3a8c7a' },
  { id: 'kids', name: 'Kids', color: '#b08c2e' },
  { id: 'clothing', name: 'Clothing', color: '#9e5a6b' },
  { id: 'household', name: 'Household', color: '#6b7a5a' },
  { id: 'pets', name: 'Pets', color: '#a06a3a' },
  { id: 'misc', name: 'Everything else', color: '#7a7a7a' },
];

export const BUDGETS = {
  housing: 2000,
  utilities: 350,
  groceries: 1100,
  transport: 650,
  dining: 280,
  entertainment: 80,
  subscriptions: 35,
  health: 250,
  kids: 300,
  clothing: 150,
  household: 80,
  pets: 100,
  misc: 100,
};

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', note: 'Six months of essentials, for the unexpected.', target: 6000, saved: 4850 },
  { id: 'g2', name: 'Family holiday — coast trip', note: 'A week by the sea next summer, train tickets included.', target: 2400, saved: 1150 },
  { id: 'g3', name: 'New washing machine', note: 'The old one rattles on spin cycle. Replace before it gives up.', target: 750, saved: 320 },
];

// type: 'income' | 'expense'. Amounts in whole dollars.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Salary — Maya (Riverstone Studio)', category: null, amount: 4200, type: 'income' },
  { id: 't02', date: '2026-11-01', desc: 'Salary — Jordan (Northgate Logistics)', category: null, amount: 3400, type: 'income' },
  { id: 't03', date: '2026-11-14', desc: 'Freelance — Jordan, weekend delivery shifts', category: null, amount: 420, type: 'income' },
  { id: 't04', date: '2026-11-28', desc: 'Savings interest', category: null, amount: 12, type: 'income' },

  { id: 't05', date: '2026-11-01', desc: 'Rent — Maple Court flat', category: 'housing', amount: 1850, type: 'expense' },
  { id: 't06', date: '2026-11-05', desc: 'Home insurance', category: 'housing', amount: 142, type: 'expense' },
  { id: 't07', date: '2026-11-03', desc: 'Internet — Brightline 200', category: 'utilities', amount: 65, type: 'expense' },
  { id: 't08', date: '2026-11-08', desc: 'Electric — City Power', category: 'utilities', amount: 96, type: 'expense' },
  { id: 't09', date: '2026-11-10', desc: 'Mobile — two lines', category: 'utilities', amount: 84, type: 'expense' },
  { id: 't10', date: '2026-11-12', desc: 'Water — City Water', category: 'utilities', amount: 58, type: 'expense' },

  { id: 't11', date: '2026-11-02', desc: 'GreenMart weekly shop', category: 'groceries', amount: 186, type: 'expense' },
  { id: 't12', date: '2026-11-07', desc: 'GreenMart weekly shop', category: 'groceries', amount: 142, type: 'expense' },
  { id: 't13', date: '2026-11-12', desc: 'GreenMart weekly shop', category: 'groceries', amount: 168, type: 'expense' },
  { id: 't14', date: '2026-11-17', desc: 'GreenMart weekly shop', category: 'groceries', amount: 154, type: 'expense' },
  { id: 't15', date: '2026-11-22', desc: 'GreenMart weekly shop', category: 'groceries', amount: 171, type: 'expense' },
  { id: 't16', date: '2026-11-26', desc: 'GreenMart weekly shop', category: 'groceries', amount: 132, type: 'expense' },
  { id: 't17', date: '2026-11-28', desc: 'GreenMart top-up shop', category: 'groceries', amount: 118, type: 'expense' },

  { id: 't18', date: '2026-11-01', desc: 'Bus passes — Maya & Jordan', category: 'transport', amount: 96, type: 'expense' },
  { id: 't19', date: '2026-11-04', desc: 'Fuel — Shell', category: 'transport', amount: 52, type: 'expense' },
  { id: 't20', date: '2026-11-06', desc: 'Car insurance — monthly', category: 'transport', amount: 128, type: 'expense' },
  { id: 't21', date: '2026-11-15', desc: 'Fuel — Shell', category: 'transport', amount: 48, type: 'expense' },
  { id: 't22', date: '2026-11-19', desc: 'Car service — annual', category: 'transport', amount: 210, type: 'expense' },
  { id: 't23', date: '2026-11-24', desc: 'Fuel — Shell', category: 'transport', amount: 55, type: 'expense' },

  { id: 't24', date: '2026-11-06', desc: 'Pizza night — Bella’s', category: 'dining', amount: 46, type: 'expense' },
  { id: 't25', date: '2026-11-13', desc: 'Lunch out — Riverside Cafe', category: 'dining', amount: 58, type: 'expense' },
  { id: 't26', date: '2026-11-20', desc: 'Takeaway — Noodle House', category: 'dining', amount: 38, type: 'expense' },
  { id: 't27', date: '2026-11-25', desc: 'Dinner — The Old Mill', category: 'dining', amount: 72, type: 'expense' },
  { id: 't28', date: '2026-11-27', desc: 'Takeaway — Taco Truck', category: 'dining', amount: 44, type: 'expense' },

  { id: 't29', date: '2026-11-09', desc: 'Cinema — family film', category: 'entertainment', amount: 34, type: 'expense' },

  { id: 't30', date: '2026-11-02', desc: 'Streaming — Streamly', category: 'subscriptions', amount: 15, type: 'expense' },
  { id: 't31', date: '2026-11-07', desc: 'Music — TuneWave', category: 'subscriptions', amount: 11, type: 'expense' },
  { id: 't32', date: '2026-11-15', desc: 'Cloud storage — CloudBox', category: 'subscriptions', amount: 3, type: 'expense' },

  { id: 't33', date: '2026-11-01', desc: 'Gym — Riverside Fitness', category: 'health', amount: 45, type: 'expense' },
  { id: 't34', date: '2026-11-11', desc: 'Pharmacy — cold medicine', category: 'health', amount: 28, type: 'expense' },
  { id: 't35', date: '2026-11-18', desc: 'Dentist — check-up', category: 'health', amount: 120, type: 'expense' },

  { id: 't36', date: '2026-11-03', desc: 'School lunches — November', category: 'kids', amount: 60, type: 'expense' },
  { id: 't37', date: '2026-11-10', desc: 'After-school club', category: 'kids', amount: 85, type: 'expense' },
  { id: 't38', date: '2026-11-21', desc: 'Kids’ shoes — Sam', category: 'kids', amount: 64, type: 'expense' },
  { id: 't39', date: '2026-11-22', desc: 'School trip — museum', category: 'kids', amount: 75, type: 'expense' },

  { id: 't40', date: '2026-11-16', desc: 'Winter coats — Maya & Sam', category: 'clothing', amount: 132, type: 'expense' },

  { id: 't41', date: '2026-11-08', desc: 'Cleaning supplies', category: 'household', amount: 34, type: 'expense' },
  { id: 't42', date: '2026-11-23', desc: 'Light bulbs & batteries', category: 'household', amount: 19, type: 'expense' },

  { id: 't43', date: '2026-11-17', desc: 'Vet — Biscuit’s check-up', category: 'pets', amount: 86, type: 'expense' },

  { id: 't44', date: '2026-11-14', desc: 'Birthday gift — Aunt Rosa', category: 'misc', amount: 42, type: 'expense' },
  { id: 't45', date: '2026-11-27', desc: 'Haircut — Jordan', category: 'misc', amount: 36, type: 'expense' },
];
