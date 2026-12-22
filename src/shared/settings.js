// Browsers with blocked site data throw on any localStorage access; the app then runs with defaults.
export function readSetting(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The choice still applies until the page is reloaded.
  }
}
