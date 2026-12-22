const THRESHOLD = 16; // m/s²
const SEQUENCE_MS = 750; // both impulses must fit in this window
const IMPULSE_GAP_MS = 180; // one swing is not counted twice
const COOLDOWN_MS = 1200;
const IMPULSES_TO_ROLL = 2;

const length = (x, y, z) => Math.hypot(x || 0, y || 0, z || 0);

/** Recognises a double shake in a stream of `devicemotion` samples. */
export function createShakeDetector() {
  let impulses = 0;
  let lastImpulseAt = -Infinity;
  let lastShakeAt = -Infinity;
  let previous = null;

  function magnitude({ acceleration, accelerationIncludingGravity: withGravity }) {
    if (acceleration) return length(acceleration.x, acceleration.y, acceleration.z);
    if (!withGravity) return 0;

    // Without a gravity-free reading, the change between samples cancels gravity out.
    const last = previous;
    previous = { x: withGravity.x || 0, y: withGravity.y || 0, z: withGravity.z || 0 };
    return last ? length(previous.x - last.x, previous.y - last.y, previous.z - last.z) : 0;
  }

  return {
    /** Returns 'progress' after the first impulse, 'shake' after the second, otherwise null. */
    push(sample, now) {
      if (magnitude(sample) < THRESHOLD) return null;
      if (now - lastImpulseAt < IMPULSE_GAP_MS) return null;
      if (now - lastImpulseAt > SEQUENCE_MS) impulses = 0;
      lastImpulseAt = now;
      impulses += 1;
      if (impulses < IMPULSES_TO_ROLL) return 'progress';

      impulses = 0;
      if (now - lastShakeAt < COOLDOWN_MS) return null;
      lastShakeAt = now;
      return 'shake';
    },
    reset() {
      impulses = 0;
      previous = null;
    },
  };
}
