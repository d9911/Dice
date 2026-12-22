export function createLanguageMenu({ root, onSelect, t }) {
  const button = root.querySelector('[aria-haspopup]');
  const panel = root.querySelector('[role="menu"]');
  const options = [...panel.querySelectorAll('[data-language]')];
  const isOpen = () => !panel.hidden;

  function close({ returnFocus = false } = {}) {
    button.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    if (returnFocus) button.focus();
  }

  function open({ last = false } = {}) {
    button.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    const current = options.find((option) => option.getAttribute('aria-checked') === 'true');
    (last ? options.at(-1) : (current ?? options[0])).focus();
  }

  function nextIndex(key) {
    const index = options.indexOf(document.activeElement);
    const moves = {
      ArrowDown: (index + 1) % options.length,
      ArrowUp: (index - 1 + options.length) % options.length,
      Home: 0,
      End: options.length - 1,
    };
    return moves[key];
  }

  button.addEventListener('click', () => (isOpen() ? close() : open()));
  button.addEventListener('keydown', (event) => {
    if (!['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    open({ last: event.key === 'ArrowUp' });
  });
  panel.addEventListener('click', (event) => {
    const option = event.target.closest('[data-language]');
    if (!option) return;
    onSelect(option.dataset.language);
    close({ returnFocus: true });
  });
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close({ returnFocus: true });
      return;
    }
    const index = nextIndex(event.key);
    if (index === undefined) return;
    event.preventDefault();
    options[index].focus();
  });
  root.addEventListener('focusout', ({ relatedTarget }) => {
    if (relatedTarget && !root.contains(relatedTarget)) close();
  });
  document.addEventListener('pointerdown', (event) => {
    if (!root.contains(event.target)) close();
  });

  return {
    render(language) {
      options.forEach((option) => option.setAttribute('aria-checked', String(option.dataset.language === language)));
      const selected = options.find((option) => option.dataset.language === language);
      button.querySelector('[data-menu-prefix]').textContent = `${t('language')}: `;
      button.querySelector('[data-menu-label]').textContent = selected.textContent;
    },
  };
}
