const HINT_VISIBLE_MS = 3200;

const STATUS_TEXT = {
  idle: 'shakeHint',
  active: 'shakeActive',
  progress: 'shakeProgress',
  detected: 'shakeDetected',
  unsupported: 'shakeUnsupported',
  denied: 'shakeDenied',
  secure: 'shakeSecure',
  error: 'shakeError',
};

export function createShakeToggle({ button, status, t }) {
  let enabled = false;
  let state = 'idle';
  let hintTimer;

  function render() {
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-label', t(enabled ? 'shakeDisable' : 'shakeEnable'));
    status.dataset.state = state;
    status.textContent = t(STATUS_TEXT[state]);
  }

  return {
    render,
    update(next) {
      ({ enabled, state } = next);
      render();
      clearTimeout(hintTimer);
      status.classList.add('is-visible');
      hintTimer = setTimeout(() => status.classList.remove('is-visible'), HINT_VISIBLE_MS);
    },
  };
}
