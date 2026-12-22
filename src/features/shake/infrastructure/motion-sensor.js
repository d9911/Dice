/** Resolves to 'granted', 'secure', 'unsupported', 'denied' or 'error'. */
export async function requestMotionAccess() {
  if (!window.isSecureContext) return 'secure';
  if (typeof window.DeviceMotionEvent === 'undefined') return 'unsupported';
  // Only iOS asks for permission; other browsers have no such method.
  if (typeof DeviceMotionEvent.requestPermission !== 'function') return 'granted';

  try {
    return (await DeviceMotionEvent.requestPermission()) === 'granted' ? 'granted' : 'denied';
  } catch (error) {
    console.warn('Motion sensor initialization failed.', error);
    return 'error';
  }
}

export function watchMotion(handler) {
  window.addEventListener('devicemotion', handler, { passive: true });
  return () => window.removeEventListener('devicemotion', handler);
}

export function vibrate(durationMs) {
  navigator.vibrate?.(durationMs);
}
