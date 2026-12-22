import { readSetting, writeSetting } from '../../shared/settings.js';

const STORAGE_KEY = 'theme';
// Same values as --bg in app/styles/tokens.css: the browser bar continues the page background.
const BROWSER_BAR = { dark: '#070b18', light: '#e4ebf5' };

export function createTheme({ t, root = document }) {
  const button = root.querySelector('[data-theme-toggle]');
  const browserBar = root.querySelector('meta[name="theme-color"]');
  let theme = readSetting(STORAGE_KEY) === 'light' ? 'light' : 'dark';

  function render() {
    document.documentElement.dataset.theme = theme;
    browserBar.content = BROWSER_BAR[theme];
    button.setAttribute('aria-label', t(theme === 'light' ? 'dark' : 'light'));
  }

  button.addEventListener('click', () => {
    theme = theme === 'light' ? 'dark' : 'light';
    writeSetting(STORAGE_KEY, theme);
    render();
  });

  return { render };
}
