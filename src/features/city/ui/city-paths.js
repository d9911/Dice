const WINDOW_STEP = { x: 14, y: 16 };
const WINDOW_WIDTH = 6;

/** Outline of one building: up the left wall, over the roof, down the right wall. */
export function buildingPath({ x, width, height, roof }, ground) {
  const right = x + width;
  const top = ground - height;
  const corner = Math.round(Math.min(width, height) * 0.3);
  const roofs = {
    flat: `V${top}H${right}`,
    cut: `V${top}H${right - corner}L${right} ${top + corner}`,
    step: `V${top + corner}H${x + corner}V${top}H${right}`,
    mast: `V${top}H${x + width / 2}v${-corner}v${corner}H${right}`,
  };
  return `M${x} ${ground}${roofs[roof]}V${ground}`;
}

/** Short strokes for the windows that are lit; `isLit` decides for each one. */
export function windowsPath({ x, width, height }, ground, isLit) {
  let path = '';
  const inset = Math.round(Math.min(width, height) * 0.3) + 10; // stays below every kind of roof
  for (let y = ground - height + inset; y < ground - 8; y += WINDOW_STEP.y) {
    for (let left = x + 10; left + WINDOW_WIDTH <= x + width - 8; left += WINDOW_STEP.x) {
      if (isLit()) path += `M${left} ${y}h${WINDOW_WIDTH}`;
    }
  }
  return path;
}

/** Streets in perspective: avenues meet at the vanishing point, cross streets get closer towards the horizon. */
export function streetsPath({ width, height, horizon, avenueGap, crossings }) {
  const centre = width / 2;
  let path = `M0 ${horizon}H${width}`;
  for (let offset = -centre * 5; offset <= centre * 5; offset += avenueGap) path += `M${centre} ${horizon}L${centre + offset} ${height}`;
  for (let index = 1; index <= crossings; index += 1) {
    const y = Math.round(horizon + (height - horizon) / index);
    path += `M0 ${y}H${width}`;
  }
  return path;
}
