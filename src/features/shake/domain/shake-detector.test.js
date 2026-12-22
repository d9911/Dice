import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createShakeDetector } from './shake-detector.js';

const strong = { acceleration: { x: 20, y: 0, z: 0 } };
const weak = { acceleration: { x: 3, y: 0, z: 0 } };

test('two strong impulses make a shake', () => {
  const detector = createShakeDetector();
  assert.equal(detector.push(weak, 0), null);
  assert.equal(detector.push(strong, 100), 'progress');
  assert.equal(detector.push(strong, 200), null, 'same swing');
  assert.equal(detector.push(strong, 400), 'shake');
});

test('a late second impulse starts a new sequence', () => {
  const detector = createShakeDetector();
  detector.push(strong, 0);
  assert.equal(detector.push(strong, 800), 'progress');
});

test('a repeated shake is ignored during the cooldown', () => {
  const detector = createShakeDetector();
  detector.push(strong, 0);
  detector.push(strong, 200);
  detector.push(strong, 400);
  assert.equal(detector.push(strong, 600), null);
});

test('resting gravity is not an impulse when only the raw reading exists', () => {
  const detector = createShakeDetector();
  const resting = { acceleration: null, accelerationIncludingGravity: { x: 0, y: 0, z: 19 } };
  const swung = { acceleration: null, accelerationIncludingGravity: { x: 20, y: 0, z: 19 } };
  assert.equal(detector.push(resting, 0), null);
  assert.equal(detector.push(resting, 300), null);
  assert.equal(detector.push(swung, 600), 'progress');
});
