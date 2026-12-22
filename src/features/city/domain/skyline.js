const ROOFS = ['flat', 'cut', 'step', 'mast'];

/** Repeatable random numbers from 0 to 1 (mulberry32): the same seed always builds the same city. */
export function createSeededRandom(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
  };
}

/**
 * Fills a street of `length` with buildings, side by side.
 * They are low in the middle and grow towards the ends, so the centre stays free for the dice.
 */
export function buildSkyline({ length, minWidth, maxWidth, maxHeight, seed }) {
  const random = createSeededRandom(seed);
  const buildings = [];
  for (let x = 0; x < length;) {
    const width = Math.round(minWidth + random() * (maxWidth - minWidth));
    const distance = Math.min(1, Math.abs(x + width / 2 - length / 2) / (length / 2)); // 0 in the middle, 1 at the ends
    const height = Math.round(maxHeight * (0.2 + 0.8 * distance) * (0.55 + 0.45 * random()));
    buildings.push({ x, width, height, roof: ROOFS[Math.floor(random() * ROOFS.length)] });
    x += width;
  }
  return buildings;
}
