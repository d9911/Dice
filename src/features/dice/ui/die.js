// Pip centres on a 100 × 100 face.
const PIPS = {
  1: [[50, 50]],
  2: [
    [28, 28],
    [72, 72],
  ],
  3: [
    [28, 28],
    [50, 50],
    [72, 72],
  ],
  4: [
    [28, 28],
    [72, 28],
    [28, 72],
    [72, 72],
  ],
  5: [
    [28, 28],
    [72, 28],
    [50, 50],
    [28, 72],
    [72, 72],
  ],
  6: [
    [28, 26],
    [72, 26],
    [28, 50],
    [72, 50],
    [28, 74],
    [72, 74],
  ],
};

// Cube rotation in degrees that turns a face towards the viewer. Opposite faces add up to 7.
const FACING = {
  1: { x: 0, y: 0 },
  2: { x: -90, y: 0 },
  3: { x: 0, y: -90 },
  4: { x: 0, y: 90 },
  5: { x: 90, y: 0 },
  6: { x: 0, y: 180 },
};

const face = (value) => `
  <svg class="die__face" data-face="${value}" viewBox="0 0 100 100">
    ${PIPS[value].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" />`).join('')}
  </svg>`;

export function createDie() {
  const element = document.createElement('div');
  element.className = 'die';
  element.innerHTML = `<div class="die__cube">${Object.keys(PIPS).map(face).join('')}</div>`;
  const cube = element.firstElementChild;
  const faces = [...cube.children];
  let turns = 0;

  return {
    element,
    /** Spins to `value`; every roll adds full turns, so the cube never rotates backwards. */
    show(value, extraTurns) {
      turns += extraTurns;
      const { x, y } = FACING[value];
      cube.style.transform = `rotateX(${x + turns * 360}deg) rotateY(${y + turns * 360}deg)`;
      faces.forEach((item) => item.classList.toggle('is-result', item.dataset.face === String(value)));
    },
  };
}
