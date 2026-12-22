import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveLanguage } from './resolve-language.js';

test('URL beats the saved choice, the saved choice beats the browser', () => {
  assert.equal(resolveLanguage({ query: 'es', saved: 'ru', browser: 'en-US' }), 'es');
  assert.equal(resolveLanguage({ query: null, saved: 'ru', browser: 'en-US' }), 'ru');
  assert.equal(resolveLanguage({ query: 'de', saved: null, browser: 'es-MX' }), 'es');
});

test('an unsupported browser language falls back to English', () => {
  assert.equal(resolveLanguage({ query: null, saved: 'xx', browser: 'de-DE' }), 'en');
});
