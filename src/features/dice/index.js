import { rollDice } from './domain/dice.js';
import { randomUint32 } from './infrastructure/crypto-random.js';
import { createDiceTable } from './ui/dice-table.js';

export function createDice(root = document) {
  const form = root.querySelector('[data-dice-form]');
  const table = createDiceTable({
    tray: root.querySelector('[data-dice-tray]'),
    formula: root.querySelector('[data-dice-formula]'),
    total: root.querySelector('[data-dice-total]'),
  });

  const roll = () => table.show(rollDice(Number(form.elements.count.value), randomUint32));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    roll();
  });

  return { roll };
}
