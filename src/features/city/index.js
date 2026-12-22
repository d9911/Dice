import { buildSkyline, createSeededRandom } from './domain/skyline.js';
import { buildingPath, streetsPath, windowsPath } from './ui/city-paths.js';

// Units of the viewBox in index.html. The SVG scales as a whole and covers any screen.
const WIDTH = 1600;
const HEIGHT = 900;
const HORIZON = 440;

const LAYERS = [
  { name: 'far', minWidth: 24, maxWidth: 58, maxHeight: 400, seed: 11, litShare: 0 },
  { name: 'near', minWidth: 54, maxWidth: 108, maxHeight: 330, seed: 29, litShare: 0.3 },
];

/** Draws the line city behind the page. It is the same on every visit. */
export function drawCity(root = document) {
  const streets = streetsPath({ width: WIDTH, height: HEIGHT, horizon: HORIZON, avenueGap: 200, crossings: 14 });
  const layers = LAYERS.map(({ name, litShare, seed, ...size }) => {
    const buildings = buildSkyline({ ...size, seed, length: WIDTH });
    const random = createSeededRandom(seed);
    const walls = buildings.map((building) => buildingPath(building, HORIZON)).join('');
    const windows = litShare ? buildings.map((building) => windowsPath(building, HORIZON, () => random() < litShare)).join('') : '';
    return `<path class="city__${name}" d="${walls}" /><path class="city__windows" d="${windows}" />`;
  });
  root.querySelector('[data-city]').innerHTML = `<path class="city__streets" d="${streets}" />${layers.join('')}`;
}
