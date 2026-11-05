import { LANGS, T } from './translations.js';

// ── STATE ─────────────────────────────────────────────────────────────────────
let tasks = JSON.parse(localStorage.getItem('taskr_tasks') || '[]');
let filter = 'all';
let langCode = localStorage.getItem('taskr_lang') || 'en';

function tr(k) { return (T[langCode] || T.en)[k] || T.en[k] || k; }
function save() { localStorage.setItem('taskr_tasks', JSON.stringify(tasks)); }

// ── APPLY LANGUAGE ────────────────────────────────────────────────────────────
function applyLang(code) {
    langCode = code;
    localStorage.setItem('taskr_lang', code);
    const lang = LANGS.find(l => l.code === code) || LANGS[0];
    document.documentElement.lang = code;
    document.documentElement.dir = lang.dir;

    const lines = tr('headline').split('\n');
    document.getElementById('h1-headline').innerHTML = lines.join('<br>');
    document.getElementById('tagline-text').textContent = tr('tagline');
    document.getElementById('lbl-total').textContent = tr('total');
    document.getElementById('lbl-open').textContent = tr('open');
    document.getElementById('lbl-done').textContent = tr('done');
    document.getElementById('task-input').placeholder = tr('placeholder');
    document.getElementById('opt-med').textContent = tr('med');
    document.getElementById('opt-high').textContent = tr('high');
    document.getElementById('opt-low').textContent = tr('low');
    document.getElementById('btn-add').textContent = tr('add');
    document.getElementById('f-all').textContent = tr('fAll');
    document.getElementById('f-open').textContent = tr('fOpen');
    document.getElementById('f-done').textContent = tr('fDone');
    document.getElementById('f-high').textContent = tr('fHigh');
    document.getElementById('f-medium').textContent = tr('fMedium');
    document.getElementById('f-low').textContent = tr('fLow');
    document.getElementById('btn-clear').textContent = tr('clear');
    document.getElementById('settings-title').textContent = tr('settings');
    document.getElementById('lbl-lang-section').textContent = tr('langSection');

    document.querySelectorAll('.lang-btn').forEach(b =>
        b.classList.toggle('active', b.dataset.code === code)
    );
    render();
}

// ── SETTINGS MODAL ────────────────────────────────────────────────────────────
function buildLangGrid() {
    document.getElementById('lang-grid').innerHTML = LANGS.map(l => `
    <button class="lang-btn ${l.code === langCode ? 'active' : ''}" data-code="${l.code}">
      <span class="flag">${l.flag}</span>
      <span class="lang-name">
<span class="lang-native">${l.native}</span>
<span class="lang-en">${l.en}</span>
      </span>
    </button>
  `).join('');
}

function openSettings() { buildLangGrid(); document.getElementById('settings-overlay').classList.add('open'); }
function closeSettings() { document.getElementById('settings-overlay').classList.remove('open'); }
function handleOverlayClick(e) { if (e.target === e.currentTarget) closeSettings(); }

// ── TASKS ─────────────────────────────────────────────────────────────────────
function addTask() {
    const input = document.getElementById('task-input');
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    const priority = document.getElementById('priority-select').value;
    tasks.unshift({
        id: Date.now(), text, priority, done: false,
        created: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
    });
    save(); render();
    input.value = ''; input.focus();
}

function toggleDone(id) {
    const tk = tasks.find(t => t.id === id);
    if (tk) { tk.done = !tk.done; save(); render(); }
}

function deleteTask(id) {
    const el = document.querySelector(`[data-id="${id}"]`);
    if (!el) return;
    el.classList.add('removing');
    el.addEventListener('animationend', () => { tasks = tasks.filter(t => t.id !== id); save(); render(); }, { once: true });
}

function setFilter(f, btn) {
    filter = f;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
}

function clearDone() { tasks = tasks.filter(tk => !tk.done); save(); render(); }

function escHtml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function pLabel(p) { return p === 'high' ? tr('pHigh') : p === 'medium' ? tr('pMed') : tr('pLow'); }

function render() {
    const list = document.getElementById('task-list');
    let vis = tasks;
    if (filter === 'open') vis = tasks.filter(tk => !tk.done);
    if (filter === 'done') vis = tasks.filter(tk => tk.done);
    if (filter === 'high') vis = tasks.filter(tk => tk.priority === 'high');
    if (filter === 'medium') vis = tasks.filter(tk => tk.priority === 'medium');
    if (filter === 'low') vis = tasks.filter(tk => tk.priority === 'low');

    document.getElementById('stat-total').textContent = tasks.length;
    document.getElementById('stat-open').textContent = tasks.filter(tk => !tk.done).length;
    document.getElementById('stat-done').textContent = tasks.filter(tk => tk.done).length;

    if (!vis.length) {
        list.innerHTML = `<div class="empty"><div class="empty-icon">✦</div><p>${filter === 'all' ? tr('emptyAll') : tr('emptyOther')}</p></div>`;
        return;
    }

    list.innerHTML = vis.map(tk => `
    <div class="task-item ${tk.done ? 'done' : ''}" data-id="${tk.id}" data-priority="${tk.priority}">
      <button class="check-btn ${tk.done ? 'checked' : ''}" type="button" data-action="toggle-task" data-id="${tk.id}" aria-pressed="${tk.done}"></button>
      <div class="task-content">
<div class="task-text">${escHtml(tk.text)}</div>
<div class="task-meta">
  <span class="priority-badge ${tk.priority}">${pLabel(tk.priority)}</span>
  <span class="task-date">${tk.created}</span>
</div>
      </div>
      <button class="del-btn" type="button" data-action="delete-task" data-id="${tk.id}">✕</button>
    </div>
  `).join('');
}

document.querySelector('[data-action="open-settings"]').addEventListener('click', openSettings);
document.querySelector('[data-action="add-task"]').addEventListener('click', addTask);
document.querySelector('[data-action="clear-done"]').addEventListener('click', clearDone);
document.querySelector('[data-action="close-settings"]').addEventListener('click', closeSettings);
document.getElementById('settings-overlay').addEventListener('click', handleOverlayClick);
document.getElementById('lang-grid').addEventListener('click', event => {
    const button = event.target.closest('.lang-btn');
    if (button) applyLang(button.dataset.code);
});
document.querySelector('.filters').addEventListener('click', event => {
    const button = event.target.closest('.filter-btn');
    if (button) setFilter(button.dataset.filter, button);
});
document.getElementById('task-list').addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;

    const id = Number(button.dataset.id);
    if (button.dataset.action === 'toggle-task') toggleDone(id);
    if (button.dataset.action === 'delete-task') deleteTask(id);
});
document.getElementById('task-input').addEventListener('keydown', event => {
    if (event.key === 'Enter') addTask();
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeSettings();
});

applyLang(langCode);
