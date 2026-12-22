export const SIDES = 6;

// 2^32 does not divide by 6: the last 4 values would make faces 1–4 slightly more likely, so they are drawn again.
const FAIR_LIMIT = 2 ** 32 - (2 ** 32 % SIDES);

function rollDie(randomUint32) {
  let number = randomUint32();
  while (number >= FAIR_LIMIT) number = randomUint32();
  return 1 + (number % SIDES);
}

/** Rolls `count` dice. `randomUint32` returns an integer from 0 to 2^32 - 1. */
export function rollDice(count, randomUint32) {
  const values = Array.from({ length: count }, () => rollDie(randomUint32));
  const total = values.reduce((sum, value) => sum + value, 0);
  return { values, total };
}
