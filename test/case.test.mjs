import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { bootPatterns, checkReport, clues, places, witnesses } from '../site/case.mjs';
import { editions, narrationFor } from '../site/copy.mjs';

test('exactly one person, place and pair of evidence solves the case', () => {
  const solutions = [];
  for (const { id: person } of witnesses) {
    for (const place of places) {
      for (const [index, first] of clues.entries()) {
        for (const second of clues.slice(index + 1)) {
          const evidence = [first.id, second.id];
          if (checkReport({ person, place, evidence }) === 'solved') {
            solutions.push({ person, place, evidence });
          }
        }
      }
    }
  }
  assert.deepEqual(solutions, [{ person: 'rain', place: 'storage', evidence: ['tracks', 'register'] }]);
  assert.equal(bootPatterns.find(({ icon }) => icon === '★').person, solutions[0].person);
});

test('the report differentiates missing answers from an incorrect evidence pair', () => {
  const report = { person: 'rain', place: 'storage' };
  assert.equal(checkReport({ ...report, evidence: ['tracks'] }), 'incomplete');
  assert.equal(checkReport({ ...report, evidence: ['tracks', 'register', 'drip'] }), 'incomplete');
  assert.equal(checkReport({ ...report, evidence: ['tracks', 'drip'] }), 'evidence');
  assert.equal(checkReport({ ...report, evidence: ['register', 'tracks'] }), 'solved');
});

test('the Pages artifact includes all of the game files and illustrations', async () => {
  const names = ['index.html', 'app.mjs', 'case.mjs', 'copy.mjs', 'styles.css', 'assets/moon-museum.webp', 'assets/favicon.png'];
  for (const { portrait } of witnesses) names.push(`assets/${portrait}`);
  await Promise.all(names.map((name) => access(new URL(`../site/${name}`, import.meta.url))));
});

test('each edition has captions and bundled narration for the entire case', async () => {
  const page = await readFile(new URL('../site/index.html', import.meta.url), 'utf8');
  const captionKeys = [...page.matchAll(/data-(?:copy|label|alt)="([^"]+)"/g)].map((match) => match[1]);
  const segments = ['briefing', ...clues.map(({ id }) => id), ...witnesses.map(({ id }) => id), 'hint-1', 'hint-2', 'solution'];
  for (const [language, edition] of Object.entries(editions)) {
    for (const key of captionKeys) assert.ok(edition.ui[key], `${language} is missing ${key}`);
    assert.deepEqual(Object.keys(narrationFor(edition)).sort(), [...segments].sort());
    for (const segment of segments) {
      const clip = await readFile(new URL(`../site/assets/voice/${language}/${segment}.mp3`, import.meta.url));
      assert.ok(clip.length > 1024, `${language}/${segment} has an empty recording`);
    }
  }
});
