import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('design.md contains the current tokens of the site', () => {
  assert.ok(read('./design.md').includes(read('../../app/styles/tokens.css').trim()));
});
