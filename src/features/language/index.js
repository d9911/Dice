import { readSetting, writeSetting } from '../../shared/settings.js';
import { resolveLanguage } from './domain/resolve-language.js';
import en from './locales/en.js';
import es from './locales/es.js';
import ru from './locales/ru.js';
import { createLanguageMenu } from './ui/language-menu.js';

const STORAGE_KEY = 'diceLanguage';
const LOCALES = { en, es, ru };

export function createLanguage({ onChange, root = document }) {
  let language = resolveLanguage({
    query: new URLSearchParams(location.search).get('lang'),
    saved: readSetting(STORAGE_KEY),
    browser: navigator.language,
  });
  const t = (key) => LOCALES[language][key] ?? key;
  const menu = createLanguageMenu({ root: root.querySelector('[data-language-menu]'), onSelect: apply, t });

  function renderDocument() {
    document.documentElement.lang = language;
    document.title = t('pageTitle');
    root.querySelector('meta[name="description"]').content = t('description');
    root.querySelectorAll('[data-i18n]').forEach((element) => {
      element.textContent = t(element.dataset.i18n);
    });
    root.querySelectorAll('[data-i18n-aria]').forEach((element) => {
      element.setAttribute('aria-label', t(element.dataset.i18nAria));
    });
  }

  function apply(next = language) {
    language = next;
    writeSetting(STORAGE_KEY, language);
    renderDocument();
    menu.render(language);
    onChange();
  }

  return { t, apply };
}
