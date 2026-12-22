import { createShakeDetector } from './domain/shake-detector.js';
import { requestMotionAccess, vibrate, watchMotion } from './infrastructure/motion-sensor.js';
import { createShakeToggle } from './ui/shake-toggle.js';

const VIBRATION_MS = 35;
const READY_AGAIN_MS = 1200;

export function createShake({ t, onShake, root = document }) {
  const button = root.querySelector('[data-shake-toggle]');
  const toggle = createShakeToggle({ button, status: root.querySelector('[data-shake-status]'), t });
  const detector = createShakeDetector();
  let stopWatching = null;

  function handleMotion(event) {
    const signal = detector.push(event, performance.now());
    if (signal === 'progress') toggle.update({ enabled: true, state: 'progress' });
    if (signal !== 'shake') return;

    toggle.update({ enabled: true, state: 'detected' });
    onShake();
    vibrate(VIBRATION_MS);
    setTimeout(() => {
      if (stopWatching) toggle.update({ enabled: true, state: 'active' });
    }, READY_AGAIN_MS);
  }

  function disable() {
    stopWatching();
    stopWatching = null;
    detector.reset();
    toggle.update({ enabled: false, state: 'idle' });
  }

  async function enable() {
    const access = await requestMotionAccess();
    if (access !== 'granted') {
      toggle.update({ enabled: false, state: access });
      return;
    }
    stopWatching ??= watchMotion(handleMotion);
    toggle.update({ enabled: true, state: 'active' });
  }

  button.addEventListener('click', () => (stopWatching ? disable() : enable()));

  return { render: toggle.render };
}
