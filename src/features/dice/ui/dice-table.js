import { createDie } from './die.js';

// Matches --roll-duration in dice.css.
const ROLL_DURATION_MS = 800;

export function createDiceTable({ tray, formula, total }) {
  let dice = [];
  let settleTimer;

  function setCount(count) {
    if (dice.length === count) return;
    dice = Array.from({ length: count }, createDie);
    tray.replaceChildren(...dice.map((die) => die.element));
    tray.dataset.count = count;
    // Commit the initial position, otherwise the first roll has nothing to animate from.
    void tray.offsetWidth;
  }

  return {
    show(roll) {
      setCount(roll.values.length);
      dice.forEach((die, index) => die.show(roll.values[index], 1 + (index % 2)));
      tray.classList.add('is-rolling');

      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      clearTimeout(settleTimer);
      settleTimer = setTimeout(
        () => {
          tray.classList.remove('is-rolling');
          // A single die needs no sum.
          formula.textContent = roll.values.length > 1 ? `${roll.values.join(' + ')} =` : '';
          total.textContent = roll.total;
        },
        reducedMotion ? 0 : ROLL_DURATION_MS,
      );
    },
  };
}
