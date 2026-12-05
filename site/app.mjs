import { clues, witnesses, bootPatterns, places, checkReport } from './case.mjs';
import { editions } from './copy.mjs';

const language = new URLSearchParams(location.search).get('lang') === 'zh' ? 'zh' : 'en';
const edition = editions[language];
const { ui, rooms, shapes } = edition;
const clueRecords = clues.map((clue) => ({ ...clue, ...edition.clues[clue.id] }));
const witnessRecords = witnesses.map((witness) => ({ ...witness, ...edition.witnesses[witness.id] }));
const records = [...clueRecords, ...witnessRecords];
const storageKey = 'starlight-detectives-case-01';
const byId = (id) => document.getElementById(id);
const form = byId('report-form');
const dialog = byId('detail-dialog');
const solution = byId('solution');
const feedback = byId('feedback');
const seen = restoreSeen();
let hintIndex = 0;

document.documentElement.lang = edition.lang;
document.title = `${ui.titleStart}${language === 'en' ? ' ' : ''}${ui.titleEnd} · ${ui.brand}`;
document.querySelector(`.language-nav a[lang="${edition.lang}"]`).setAttribute('aria-current', 'page');
document.querySelectorAll('[data-copy]').forEach((element) => { element.textContent = ui[element.dataset.copy]; });
document.querySelectorAll('[data-room]').forEach((element) => { element.textContent = rooms[element.dataset.room]; });
document.querySelectorAll('[data-label]').forEach((element) => { element.setAttribute('aria-label', ui[element.dataset.label]); });
document.querySelector('[data-alt]').alt = ui.art;
byId('solution-text').replaceChildren(...edition.solution.map((text) => {
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  return paragraph;
}));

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

byId('clue-list').innerHTML = clueRecords.map((clue, index) => `
  <button class="clue-card" data-open="${clue.id}" type="button">
    <span class="clue-number" aria-hidden="true">${index + 1}</span>
    <span><strong>${clue.title}</strong><small>${rooms[clue.place]}</small></span>
    <span class="clue-action"></span>
  </button>
`).join('');

byId('witness-list').innerHTML = witnessRecords.map((witness) => `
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

showOptions('people-options', 'person', witnessRecords);
showOptions('place-options', 'place', places.map((id) => ({ id, title: rooms[id] })));
showOptions('evidence-options', 'evidence', clueRecords, 'checkbox');

function updateSeen() {
  byId('read-count').textContent = seen.size;
  document.querySelector('.progress').setAttribute('aria-label', `${seen.size} / ${records.length} ${ui.progress}`);
  document.querySelectorAll('[data-open]').forEach((button) => {
    const viewed = seen.has(button.dataset.open);
    button.classList.toggle('viewed', viewed);
    const action = button.querySelector('.clue-action');
    if (action) action.textContent = viewed ? ui.again : ui.open;
  });
  form.querySelectorAll('input[name="evidence"]').forEach((input) => {
    input.disabled = !seen.has(input.value);
  });
}

function visualFor(record) {
  if (record.id === 'drip') return '<div class="drip-picture" aria-hidden="true"><i></i><i></i><i></i><span></span></div>';
  if (record.id === 'tracks') return `
    <div class="tracks-picture" role="img" aria-label="${ui.trailLabel}">
      <span>${ui.trailStart}</span><b aria-hidden="true">★　★　★ →</b><span>${rooms.storage}</span>
    </div>`;
  if (record.id === 'register') return `
    <dl class="boot-list">${bootPatterns.map((boot) => `
      <div><dt>${edition.witnesses[boot.person].title}</dt>
      <dd><span aria-hidden="true">${boot.icon}</span>${shapes[boot.shape]}</dd></div>
    `).join('')}</dl>`;
  return '';
}

const player = new Audio();
player.preload = 'none';
let playingButton = null;

function stopReading() {
  if (!playingButton) return;
  player.pause();
  player.removeAttribute('src');
  player.load();
  playingButton.querySelector('[data-copy]').textContent = ui.listen;
  playingButton.classList.remove('playing');
  playingButton = null;
}

player.addEventListener('ended', stopReading);

document.querySelectorAll('[data-audio]').forEach((button) => {
  button.addEventListener('click', async () => {
    const wasPlaying = playingButton === button;
    stopReading();
    if (wasPlaying) return;

    const status = button.closest('[data-player]').querySelector('[data-audio-status]');
    status.textContent = '';
    player.src = `./assets/voice/${language}/${button.dataset.audio}.mp3`;
    playingButton = button;
    button.querySelector('[data-copy]').textContent = ui.stop;
    button.classList.add('playing');

    try {
      await player.play();
    } catch (error) {
      if (error.name !== 'AbortError' && playingButton === button) {
        stopReading();
        status.textContent = ui.audioError;
      }
    }
  });
});

function openDetail({ label, title, text, audio, visual = '', done = ui.continue }) {
  stopReading();
  byId('detail-label').textContent = label;
  byId('detail-heading').textContent = title;
  byId('detail-visual').innerHTML = visual;
  byId('detail-text').textContent = text;
  byId('detail-done').textContent = done;
  byId('detail-audio').dataset.audio = audio;
  dialog.querySelector('[data-audio-status]').textContent = '';
  dialog.showModal();
}

dialog.addEventListener('close', stopReading);

document.querySelectorAll('[data-open]').forEach((button) => {
  const record = records.find(({ id }) => id === button.dataset.open);
  const clueIndex = clueRecords.indexOf(record);
  const label = clueIndex >= 0 ? `${ui.clue} ${clueIndex + 1}` : ui.witness;
  if (button.classList.contains('marker')) button.setAttribute('aria-label', `${label}: ${record.title}`);

  button.addEventListener('click', () => {
    seen.add(record.id);
    saveSeen();
    updateSeen();
    openDetail({ label, title: record.title, text: record.text, audio: record.id, visual: visualFor(record) });
  });
});

byId('hint-button').addEventListener('click', () => {
  const number = hintIndex + 1;
  openDetail({
    label: ui.hintLabel,
    title: `${ui.hint} ${number}`,
    text: edition.hints[hintIndex],
    audio: `hint-${number}`,
    done: ui.hintDone
  });
  hintIndex = Math.min(number, edition.hints.length - 1);
});

form.addEventListener('change', () => { feedback.textContent = ''; });

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const result = checkReport({ person: data.get('person'), place: data.get('place'), evidence: data.getAll('evidence') });
  if (result === 'solved') {
    stopReading();
    form.hidden = true;
    solution.hidden = false;
    solution.querySelector('h3').focus();
  } else {
    feedback.textContent = edition.feedback[result];
  }
});

byId('restart').addEventListener('click', () => {
  stopReading();
  solution.querySelector('[data-audio-status]').textContent = '';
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
