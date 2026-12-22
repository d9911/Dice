import { drawCity } from '../features/city/index.js';
import { createDesignPrompt } from '../features/design-prompt/index.js';
import { createDice } from '../features/dice/index.js';
import { createLanguage } from '../features/language/index.js';
import { createShake } from '../features/shake/index.js';
import { createTheme } from '../features/theme/index.js';
import { showCurrentYear } from '../shared/current-year.js';

// Features do not import each other; this file is the only place where they meet.
drawCity();
const dice = createDice();
const language = createLanguage({
  onChange: () => {
    theme.render();
    shake.render();
  },
});
const theme = createTheme({ t: language.t });
const shake = createShake({ t: language.t, onShake: dice.roll });
createDesignPrompt({ t: language.t });

showCurrentYear();
language.apply();
dice.roll();
