// Hearth Ledger — routing and wiring. Pages are hash routes; every control
// on them is wired here by delegation, so the page HTML stays declarative.
//
//   #/                dashboard
//   #/transactions    every transaction, filterable, add / edit / delete
//   #/budgets         monthly limit per category, editable
//   #/goals           savings goals, add money, start a new goal
//   #/insights        weekly chart, averages, and what the numbers say
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import {
  addGoal,
  addToGoal,
  addTransaction,
  deleteTransaction,
  resetDemo,
  setBudget,
  updateTransaction,
} from './store.js';
import { budgetsPage, dashboard, goalsPage, insightsPage, missing, transactionsPage } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('nav a')];

const filter = { q: '', category: '', type: '' };
let editingId = null;

function route() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/transactions')) return 'transactions';
  if (hash.startsWith('#/budgets')) return 'budgets';
  if (hash.startsWith('#/goals')) return 'goals';
  if (hash.startsWith('#/insights')) return 'insights';
  return 'dashboard';
}

function render() {
  window.__shotReady = false;
  const page = route();
  const titles = {
    dashboard: 'Hearth Ledger — a household budget that adds up',
    transactions: 'Transactions | Hearth Ledger',
    budgets: 'Budgets | Hearth Ledger',
    goals: 'Savings goals | Hearth Ledger',
    insights: 'Insights | Hearth Ledger',
  };
  document.title = titles[page] || 'Hearth Ledger';
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.page === page));
  if (page === 'transactions') app.innerHTML = transactionsPage(filter, editingId);
  else if (page === 'budgets') app.innerHTML = budgetsPage();
  else if (page === 'goals') app.innerHTML = goalsPage();
  else if (page === 'insights') app.innerHTML = insightsPage();
  else app.innerHTML = dashboard();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', () => {
  editingId = null;
  render();
});

// Filters: re-render, then put the cursor back where it was.
function refocusSearch() {
  const box = document.getElementById('filter-search');
  if (box && document.activeElement !== box) {
    box.focus();
    box.setSelectionRange(box.value.length, box.value.length);
  }
}

app.addEventListener('input', (e) => {
  if (e.target.id === 'filter-search') {
    filter.q = e.target.value;
    const wasFocused = document.activeElement === e.target;
    render();
    if (wasFocused) refocusSearch();
  }
});

app.addEventListener('change', (e) => {
  if (e.target.id === 'filter-category') {
    filter.category = e.target.value;
    render();
  } else if (e.target.id === 'filter-type') {
    filter.type = e.target.value;
    render();
  }
});

app.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'edit-tx') {
    editingId = btn.dataset.id;
    render();
  } else if (action === 'cancel-edit') {
    editingId = null;
    render();
  } else if (action === 'delete-tx') {
    deleteTransaction(btn.dataset.id);
    render();
  } else if (action === 'clear-filters') {
    filter.q = '';
    filter.category = '';
    filter.type = '';
    render();
  } else if (action === 'reset-demo') {
    resetDemo();
    filter.q = '';
    filter.category = '';
    filter.type = '';
    editingId = null;
    render();
  }
});

app.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  if (form.id === 'add-form') {
    addTransaction({
      date: data.get('date'),
      desc: String(data.get('desc')).trim(),
      category: data.get('type') === 'income' ? null : data.get('category'),
      amount: Math.max(0, Math.round(Number(data.get('amount')) || 0)),
      type: data.get('type'),
    });
    location.hash = '#/transactions';
    render();
  } else if (form.id === 'edit-form') {
    const type = data.get('type');
    updateTransaction(editingId, {
      date: data.get('date'),
      desc: String(data.get('desc')).trim(),
      category: type === 'income' ? null : data.get('category'),
      amount: Math.max(0, Math.round(Number(data.get('amount')) || 0)),
      type,
    });
    editingId = null;
    render();
  } else if (form.classList.contains('budget-form')) {
    setBudget(form.dataset.cat, Math.max(0, Math.round(Number(data.get('budget')) || 0)));
    render();
  } else if (form.classList.contains('goal-form')) {
    addToGoal(form.dataset.id, Math.max(0, Math.round(Number(data.get('amount')) || 0)));
    render();
  } else if (form.id === 'new-goal-form') {
    addGoal(String(data.get('name')).trim(), Math.max(1, Math.round(Number(data.get('target')) || 1)), String(data.get('note') || '').trim());
    render();
  }
});

render();
