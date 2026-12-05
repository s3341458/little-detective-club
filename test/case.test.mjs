import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { test } from 'node:test';
import { bootPatterns, checkReport, clues, places, witnesses } from '../site/case.mjs';

test('exactly one person, place and pair of evidence solves the case', () => {
  const solutions = [];
  for (const { id: person } of witnesses) {
    for (const { id: place } of places) {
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
  const names = ['index.html', 'app.mjs', 'case.mjs', 'styles.css', 'assets/moon-museum.webp', 'assets/favicon.png'];
  for (const { portrait } of witnesses) names.push(`assets/${portrait}`);
  await Promise.all(names.map((name) => access(new URL(`../site/${name}`, import.meta.url))));
});
