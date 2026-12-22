import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rollDice } from './dice.js';

test('maps random numbers to faces 1–6 and sums them', () => {
  const source = [0, 5, 6, 9];
  const roll = rollDice(4, () => source.shift());
  assert.deepEqual(roll, { values: [1, 6, 1, 4], total: 12 });
});

test('draws again when the number would favour faces 1–4', () => {
  const source = [2 ** 32 - 1, 2 ** 32 - 4, 2 ** 32 - 5];
  assert.deepEqual(rollDice(1, () => source.shift()).values, [6]);
  assert.equal(source.length, 0);
});
