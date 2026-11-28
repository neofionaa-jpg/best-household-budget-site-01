// Hearth Ledger — state and the figures the site shows.
// Everything is computed from the transactions, budgets and goals, so the
// dashboard, budgets page and insights can never disagree. Changes are kept
// in this browser only (localStorage); nothing leaves the device.

import { BUDGETS, CATEGORIES, GOALS, TRANSACTIONS } from './data.js';

const KEY = 'hearth-ledger-v1';

function seed() {
  return {
    transactions: structuredClone(TRANSACTIONS),
    budgets: { ...BUDGETS },
    goals: structuredClone(GOALS),
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !parsed.budgets || !Array.isArray(parsed.goals)) return seed();
    return parsed;
  } catch {
    return seed();
  }
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the page still works for this visit.
  }
}

export function resetDemo() {
  const fresh = seed();
  state.transactions = fresh.transactions;
  state.budgets = fresh.budgets;
  state.goals = fresh.goals;
  save();
}

export const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
export const moneySigned = (n) => (n < 0 ? '−$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: 'Uncategorized', color: '#7a7a7a' };
}

export function totals() {
  let income = 0;
  let spent = 0;
  for (const t of state.transactions) {
    if (t.type === 'income') income += t.amount;
    else spent += t.amount;
  }
  return { income, spent, left: income - spent, rate: income > 0 ? (income - spent) / income : 0 };
}

export function spentByCategory() {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of state.transactions) {
    if (t.type === 'expense' && t.category) out[t.category] = (out[t.category] || 0) + t.amount;
  }
  return out;
}

export function totalBudget() {
  return Object.values(state.budgets).reduce((a, b) => a + b, 0);
}

// Spending grouped by calendar week (Mon–Sun) of November 2026.
export function weeklySpending() {
  const weeks = [
    { label: 'Nov 2–8', start: '2026-11-02', end: '2026-11-08', total: 0 },
    { label: 'Nov 9–15', start: '2026-11-09', end: '2026-11-15', total: 0 },
    { label: 'Nov 16–22', start: '2026-11-16', end: '2026-11-22', total: 0 },
    { label: 'Nov 23–29', start: '2026-11-23', end: '2026-11-29', total: 0 },
  ];
  for (const t of state.transactions) {
    if (t.type !== 'expense') continue;
    if (t.date < '2026-11-02') {
      // Nov 1 belongs to the first week shown.
      weeks[0].total += t.amount;
      continue;
    }
    const w = weeks.find((wk) => t.date >= wk.start && t.date <= wk.end);
    if (w) w.total += t.amount;
  }
  return weeks;
}

export function addTransaction(t) {
  const id = 'u' + Date.now().toString(36) + Math.floor(Math.random() * 1000);
  state.transactions.push({ id, ...t });
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  save();
  return id;
}

export function updateTransaction(id, patch) {
  const t = state.transactions.find((x) => x.id === id);
  if (!t) return false;
  Object.assign(t, patch);
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  save();
  return true;
}

export function deleteTransaction(id) {
  const i = state.transactions.findIndex((x) => x.id === id);
  if (i === -1) return false;
  state.transactions.splice(i, 1);
  save();
  return true;
}

export function setBudget(categoryId, amount) {
  state.budgets[categoryId] = amount;
  save();
}

export function addToGoal(id, amount) {
  const g = state.goals.find((x) => x.id === id);
  if (!g) return false;
  g.saved = Math.min(g.target, Math.max(0, g.saved + amount));
  save();
  return true;
}

export function addGoal(name, target, note) {
  const id = 'g' + Date.now().toString(36);
  state.goals.push({ id, name, note: note || '', target, saved: 0 });
  save();
  return id;
}
