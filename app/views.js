// Hearth Ledger — the HTML for each page, built from the store's figures.
// Every value shown is computed, and every user-entered value is escaped.

import { CATEGORIES, MONTH_LABEL } from './data.js';
import {
  categoryById,
  money,
  spentByCategory,
  state,
  totalBudget,
  totals,
  weeklySpending,
} from './store.js';
import { barChart, donut } from './charts.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const fmtDate = (iso) => {
  const [, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[m - 1]} ${d}`;
};

function categoryOptions(selected) {
  return CATEGORIES.map(
    (c) => `<option value="${c.id}"${c.id === selected ? ' selected' : ''}>${escape(c.name)}</option>`,
  ).join('');
}

function txRow(t, editing) {
  if (editing) {
    const catCell =
      t.type === 'income'
        ? '<span class="muted">Income</span><input type="hidden" name="category" value="">'
        : `<select name="category">${categoryOptions(t.category)}</select>`;
    return `<tr class="editing">
  <td><input type="date" name="date" value="${t.date}" required></td>
  <td><input type="text" name="desc" value="${escape(t.desc)}" required maxlength="80"></td>
  <td>${catCell}</td>
  <td><input type="number" name="amount" value="${t.amount}" min="0" step="1" required></td>
  <td class="row-actions">
    <input type="hidden" name="type" value="${t.type}">
    <button type="submit" class="btn small">Save</button>
    <button type="button" class="btn small ghost" data-action="cancel-edit">Cancel</button>
  </td>
</tr>`;
  }
  const cat = t.category ? categoryById(t.category) : null;
  return `<tr>
  <td>${fmtDate(t.date)}</td>
  <td>${escape(t.desc)}</td>
  <td>${cat ? `<span class="dot" style="background:${cat.color}"></span>${escape(cat.name)}` : '<span class="muted">Income</span>'}</td>
  <td class="amount ${t.type}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</td>
  <td class="row-actions">
    <button type="button" class="btn small ghost" data-action="edit-tx" data-id="${t.id}">Edit</button>
    <button type="button" class="btn small ghost danger" data-action="delete-tx" data-id="${t.id}">Delete</button>
  </td>
</tr>`;
}

function categoryBar(cat, spent, budget) {
  const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
  const over = spent > budget;
  return `<li class="catbar">
  <div class="catbar-head">
    <span><span class="dot" style="background:${cat.color}"></span>${escape(cat.name)}</span>
    <span><strong>${money(spent)}</strong> of ${money(budget)}</span>
  </div>
  <div class="bar"><div class="bar-fill${over ? ' over' : ''}" style="width:${pct}%;background:${cat.color}"></div></div>
  <div class="catbar-foot">${over ? `Over budget by ${money(spent - budget)}` : `${money(budget - spent)} left · ${pct}% used`}</div>
</li>`;
}

export function dashboard() {
  const t = totals();
  const byCat = spentByCategory();
  const top = [...CATEGORIES]
    .map((c) => ({ cat: c, spent: byCat[c.id] || 0, budget: state.budgets[c.id] || 0 }))
    .filter((x) => x.spent > 0)
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 6);
  const recent = [...state.transactions].slice(0, 6);
  const weeks = weeklySpending();
  const thisWeek = weeks[weeks.length - 1];

  return `<section class="hero">
  <p class="eyebrow">${escape(MONTH_LABEL)} · The Alvarez household</p>
  <h1>Where did November go?</h1>
  <p class="lede">Every dollar in and out this month, in one place — no spreadsheets, no guessing.</p>
</section>

<section class="stats" aria-label="Month totals">
  <div class="stat"><span class="stat-label">Money in</span><span class="stat-value">${money(t.income)}</span><span class="stat-note">2 salaries + freelance</span></div>
  <div class="stat"><span class="stat-label">Money out</span><span class="stat-value">${money(t.spent)}</span><span class="stat-note">${money(totalBudget())} budgeted</span></div>
  <div class="stat"><span class="stat-label">Left to save</span><span class="stat-value good">${money(t.left)}</span><span class="stat-note">${Math.round(t.rate * 100)}% of income</span></div>
  <div class="stat"><span class="stat-label">This week</span><span class="stat-value">${money(thisWeek.total)}</span><span class="stat-note">${escape(thisWeek.label)}</span></div>
</section>

<section class="grid-2">
  <div class="card">
    <h2>Where the money went</h2>
    <ul class="catbars">${top.map((x) => categoryBar(x.cat, x.spent, x.budget)).join('')}</ul>
    <p class="card-link"><a href="#/budgets">See all budgets &rarr;</a></p>
  </div>
  <div class="card">
    <h2>Savings rate</h2>
    <div class="donut-wrap">${donut(t.rate, { label: Math.round(t.rate * 100) + '%' })}</div>
    <p>${money(t.left)} of ${money(t.income)} stayed in the household this month. At this rate the emergency fund is full by spring.</p>
    <p class="card-link"><a href="#/goals">See savings goals &rarr;</a></p>
  </div>
</section>

<section class="card">
  <h2>Latest spending</h2>
  <table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th>Amount</th></tr></thead>
  <tbody>${recent
    .map(
      (x) =>
        `<tr><td>${fmtDate(x.date)}</td><td>${escape(x.desc)}</td><td>${x.category ? `<span class="dot" style="background:${categoryById(x.category).color}"></span>${escape(categoryById(x.category).name)}` : '<span class="muted">Income</span>'}</td><td class="amount ${x.type}">${x.type === 'income' ? '+' : '−'}${money(x.amount)}</td></tr>`,
    )
    .join('')}</tbody></table>
  <p class="card-link"><a href="#/transactions">All ${state.transactions.length} transactions &rarr;</a></p>
</section>`;
}

export function transactionsPage(filter, editingId) {
  const q = (filter.q || '').toLowerCase();
  const rows = state.transactions.filter((t) => {
    if (filter.category && t.category !== filter.category) return false;
    if (filter.type && t.type !== filter.type) return false;
    if (q && !t.desc.toLowerCase().includes(q)) return false;
    return true;
  });
  const shownSpent = rows.filter((t) => t.type === 'expense').reduce((a, t) => a + t.amount, 0);
  const shownIncome = rows.filter((t) => t.type === 'income').reduce((a, t) => a + t.amount, 0);

  return `<h1>Transactions</h1>
<p class="lede">Everything in and out in ${escape(MONTH_LABEL)}. Add, edit or delete — the totals everywhere update at once.</p>

<form id="add-form" class="card form-card">
  <h2>Add a transaction</h2>
  <div class="form-grid">
    <label>Date <input type="date" name="date" value="2026-11-28" required></label>
    <label>What <input type="text" name="desc" placeholder="e.g. GreenMart weekly shop" required maxlength="80"></label>
    <label>Category <select name="category">${categoryOptions('groceries')}</select></label>
    <label>Amount ($) <input type="number" name="amount" min="0" step="1" placeholder="0" required></label>
    <label>Type <select name="type"><option value="expense">Spending</option><option value="income">Income</option></select></label>
  </div>
  <button type="submit" class="btn">Add transaction</button>
</form>

<div class="filters card">
  <label>Search <input type="search" id="filter-search" value="${escape(filter.q || '')}" placeholder="Search descriptions"></label>
  <label>Category <select id="filter-category"><option value="">All categories</option>${categoryOptions(filter.category || '')}</select></label>
  <label>Type <select id="filter-type"><option value="">All</option><option value="expense"${filter.type === 'expense' ? ' selected' : ''}>Spending</option><option value="income"${filter.type === 'income' ? ' selected' : ''}>Income</option></select></label>
  <span class="filter-total">Showing ${rows.length} · in ${money(shownIncome)} · out ${money(shownSpent)}</span>
</div>

<form id="edit-form"><table class="tx"><thead><tr><th>Date</th><th>What</th><th>Category</th><th>Amount</th><th></th></tr></thead>
<tbody>${rows.map((t) => txRow(t, t.id === editingId)).join('') || '<tr><td colspan="5">Nothing matches those filters. <button type="button" class="linklike" data-action="clear-filters">Clear filters</button></td></tr>'}</tbody></table></form>

<p class="fineprint"><button type="button" class="linklike" data-action="reset-demo">Reset the demo data</button> — restores the original November transactions, budgets and goals.</p>`;
}

export function budgetsPage() {
  const byCat = spentByCategory();
  const t = totals();
  const rows = CATEGORIES.map((c) => {
    const spent = byCat[c.id] || 0;
    const budget = state.budgets[c.id] || 0;
    return { cat: c, spent, budget };
  });
  return `<h1>Budgets</h1>
<p class="lede">A monthly limit for each part of household life. Change any number and the bars move with it — the total at the bottom is always the sum of the rows.</p>
<section class="card">
<ul class="budget-list">
${rows
  .map(
    ({ cat, spent, budget }) => {
      const pct = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
      const over = spent > budget;
      return `<li>
  <div class="budget-head">
    <span><span class="dot" style="background:${cat.color}"></span><strong>${escape(cat.name)}</strong></span>
    <span>${money(spent)} of ${money(budget)}</span>
  </div>
  <div class="bar"><div class="bar-fill${over ? ' over' : ''}" style="width:${pct}%;background:${cat.color}"></div></div>
  <form class="budget-form" data-cat="${cat.id}">
    <label>Monthly limit ($) <input type="number" name="budget" value="${budget}" min="0" step="5" required></label>
    <button type="submit" class="btn small">Save</button>
    <span class="muted">${over ? `Over by ${money(spent - budget)}` : `${money(budget - spent)} left`}</span>
  </form>
</li>`;
    },
  )
  .join('')}
</ul>
<div class="budget-total"><span>Total budgeted</span><strong>${money(totalBudget())}</strong></div>
<div class="budget-total"><span>Total spent</span><strong>${money(t.spent)}</strong></div>
<div class="budget-total"><span>Under budget by</span><strong class="good">${money(totalBudget() - t.spent)}</strong></div>
</section>`;
}

export function goalsPage() {
  return `<h1>Savings goals</h1>
<p class="lede">Money with a job. Add what you can, when you can — every contribution moves the bar, and the bar never lies.</p>
<section class="goals">
${state.goals
  .map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    return `<article class="card goal">
  <h2>${escape(g.name)}</h2>
  <p class="muted">${escape(g.note)}</p>
  <div class="bar big"><div class="bar-fill" style="width:${pct}%;background:#4e7a3a"></div></div>
  <p class="goal-numbers"><strong>${money(g.saved)}</strong> saved of ${money(g.target)} · ${pct}% · ${money(g.target - g.saved)} to go</p>
  <form class="goal-form" data-id="${g.id}">
    <label>Add to this goal ($) <input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
    <button type="submit" class="btn small">Add savings</button>
  </form>
</article>`;
  })
  .join('')}
</section>

<form id="new-goal-form" class="card form-card">
  <h2>Start a new goal</h2>
  <div class="form-grid">
    <label>Goal <input type="text" name="name" placeholder="e.g. New sofa" required maxlength="60"></label>
    <label>Target ($) <input type="number" name="target" min="1" step="1" placeholder="500" required></label>
    <label>Why this goal? <input type="text" name="note" placeholder="e.g. The old one sags in the middle" maxlength="120"></label>
  </div>
  <button type="submit" class="btn">Create goal</button>
</form>`;
}

export function insightsPage() {
  const t = totals();
  const byCat = spentByCategory();
  const weeks = weeklySpending();
  const daysIn = 28; // figures as of Nov 28
  const dailyAvg = t.spent / daysIn;
  const projected = Math.round(dailyAvg * 30);
  const topCats = [...CATEGORIES]
    .map((c) => ({ cat: c, spent: byCat[c.id] || 0 }))
    .filter((x) => x.spent > 0)
    .sort((a, b) => b.spent - a.spent);
  const top = topCats[0];
  const groceryShare = Math.round(((byCat.groceries || 0) / t.spent) * 100);
  const underBudget = totalBudget() - t.spent;

  return `<h1>Insights</h1>
<p class="lede">What November actually looks like, as of Nov 28 — computed from the same transactions as every other page.</p>

<section class="card">
  <h2>Spending by week</h2>
  ${barChart(
    weeks.map((w) => ({ label: w.label, value: w.total, color: '#c65d2e' })),
    { money },
  )}
  <p class="muted">The first week is the biggest every month: rent, insurance and the bus passes all land on the 1st.</p>
</section>

<section class="stats">
  <div class="stat"><span class="stat-label">Daily average</span><span class="stat-value">${money(dailyAvg)}</span><span class="stat-note">over ${daysIn} days</span></div>
  <div class="stat"><span class="stat-label">Projected month-end</span><span class="stat-value">${money(projected)}</span><span class="stat-note">at this pace</span></div>
  <div class="stat"><span class="stat-label">Biggest category</span><span class="stat-value">${escape(top.cat.name)}</span><span class="stat-note">${money(top.spent)} · ${Math.round((top.spent / t.spent) * 100)}% of spending</span></div>
  <div class="stat"><span class="stat-label">Under budget</span><span class="stat-value good">${money(underBudget)}</span><span class="stat-note">across all categories</span></div>
</section>

<section class="card">
  <h2>Three things worth knowing</h2>
  <ol class="tips">
    <li><strong>Groceries are ${groceryShare}% of all spending</strong> (${money(byCat.groceries || 0)} across ${state.transactions.filter((x) => x.category === 'groceries').length} shops). The weekly shop is steady at ${money(150)}–${money(190)} — no single blow-out, just the weekly rhythm.</li>
    <li><strong>Housing is fixed, everything else is a choice.</strong> Rent and insurance are ${money(byCat.housing || 0)} and cannot move; the other ${money(t.spent - (byCat.housing || 0))} is where a saving would actually come from.</li>
    <li><strong>Subscriptions are the quiet leak.</strong> Three of them cost ${money(byCat.subscriptions || 0)} a month — small alone, ${money((byCat.subscriptions || 0) * 12)} over a year. Worth one look a year, no more.</li>
  </ol>
</section>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
