import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildSkyline } from './skyline.js';

const options = { length: 1600, minWidth: 40, maxWidth: 90, maxHeight: 300, seed: 7 };

test('the same seed builds the same city', () => {
  assert.deepEqual(buildSkyline(options), buildSkyline(options));
  assert.notDeepEqual(buildSkyline(options), buildSkyline({ ...options, seed: 8 }));
});

test('buildings fill the street without gaps and respect the limits', () => {
  let x = 0;
  for (const building of buildSkyline(options)) {
    assert.equal(building.x, x);
    assert.ok(building.width >= 40 && building.width <= 90);
    assert.ok(building.height > 0 && building.height <= 300);
    x += building.width;
  }
  assert.ok(x >= options.length);
});
