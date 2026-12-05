import { clues, witnesses, bootPatterns, places, hints, checkReport } from './case.mjs';

const records = [...clues, ...witnesses];
const storageKey = 'starlight-detectives-case-01';
const byId = (id) => document.getElementById(id);
const form = byId('report-form');
const dialog = byId('detail-dialog');
const solution = byId('solution');
const feedback = byId('feedback');
const seen = restoreSeen();
let hintIndex = 0;

function restoreSeen() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return new Set(records.filter((record) => Array.isArray(saved) && saved.includes(record.id))
      .map((record) => record.id));
  } catch {
    return new Set();
  }
}

function saveSeen() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...seen]));
  } catch {
    // The current tab still tracks discoveries when storage is unavailable.
  }
}

byId('clue-list').innerHTML = clues.map((clue, index) => `
  <button class="clue-card" data-open="${clue.id}" type="button">
    <span class="clue-number" aria-hidden="true">${index + 1}</span>
    <span><strong>${clue.title}</strong><small>${clue.place}</small></span>
    <span class="clue-action"></span>
  </button>
`).join('');

byId('witness-list').innerHTML = witnesses.map((witness) => `
  <button class="witness-card" data-open="${witness.id}" type="button">
    <img src="./assets/${witness.portrait}" alt="" width="460" height="615" loading="lazy">
    <span class="witness-copy">
      <span><strong>${witness.title}</strong><small>${witness.job}</small></span>
      <span class="clue-action"></span>
    </span>
  </button>
`).join('');

function showOptions(id, name, values, type = 'radio') {
  byId(id).innerHTML = values.map((option) => `
    <label class="option">
      <input type="${type}" name="${name}" value="${option.id}">
      <span>${option.title}</span>
    </label>
  `).join('');
}

showOptions('people-options', 'person', witnesses);
showOptions('place-options', 'place', places);
showOptions('evidence-options', 'evidence', clues, 'checkbox');

function updateSeen() {
  byId('read-count').textContent = seen.size;
  document.querySelectorAll('[data-open]').forEach((button) => {
    const viewed = seen.has(button.dataset.open);
    button.classList.toggle('viewed', viewed);
    const action = button.querySelector('.clue-action');
    if (action) action.textContent = viewed ? '再看看' : '翻开';
  });
  form.querySelectorAll('input[name="evidence"]').forEach((input) => {
    input.disabled = !seen.has(input.value);
  });
}

function visualFor(record) {
  if (record.visual === 'drip') return '<div class="drip-picture" aria-hidden="true"><i></i><i></i><i></i><span></span></div>';
  if (record.visual === 'tracks') return `
    <div class="tracks-picture" aria-label="从展台沿着星星脚印走到储物间">
      <span>展台</span><b aria-hidden="true">★　★　★ →</b><span>储物间</span>
    </div>`;
  if (record.visual === 'register') return `
    <dl class="boot-list">${bootPatterns.map((boot) => `
      <div><dt>${witnesses.find(({ id }) => id === boot.person).title}</dt>
      <dd><span aria-hidden="true">${boot.icon}</span>${boot.name}</dd></div>
    `).join('')}</dl>`;
  return '';
}

function openDetail({ label, title, text, visual = '', done = '继续调查' }) {
  byId('detail-label').textContent = label;
  byId('detail-heading').textContent = title;
  byId('detail-visual').innerHTML = visual;
  byId('detail-text').textContent = text;
  byId('detail-done').textContent = done;
  dialog.showModal();
}

document.querySelectorAll('[data-open]').forEach((button) => {
  button.addEventListener('click', () => {
    const record = records.find(({ id }) => id === button.dataset.open);
    const clueIndex = clues.indexOf(record);
    seen.add(record.id);
    saveSeen();
    updateSeen();
    openDetail({
      label: clueIndex >= 0 ? `现场线索 ${clueIndex + 1}` : '证词',
      title: record.title,
      text: record.text,
      visual: visualFor(record)
    });
  });
});

byId('hint-button').addEventListener('click', () => {
  openDetail({ label: '侦探提示', title: `提示 ${hintIndex + 1}`, text: hints[hintIndex], done: '我去看看' });
  hintIndex = Math.min(hintIndex + 1, hints.length - 1);
});

const messages = {
  incomplete: '先选一个人、一个地点，再选两条线索。',
  recheck: '再看看湿脚印通到哪里，然后对一对雨靴的鞋底图案。',
  evidence: '方向对了！试试选出一条能看见鞋底图案的线索，再找一条能把图案和人对上的线索。'
};

form.addEventListener('change', () => { feedback.textContent = ''; });

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const result = checkReport({ person: data.get('person'), place: data.get('place'), evidence: data.getAll('evidence') });
  if (result === 'solved') {
    form.hidden = true;
    solution.hidden = false;
    solution.querySelector('h3').focus();
  } else {
    feedback.textContent = messages[result];
  }
});

byId('restart').addEventListener('click', () => {
  seen.clear();
  hintIndex = 0;
  saveSeen();
  form.reset();
  updateSeen();
  feedback.textContent = '';
  solution.hidden = true;
  form.hidden = false;
  byId('main').focus();
  byId('main').scrollIntoView();
});

updateSeen();
