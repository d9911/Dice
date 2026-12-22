const DESIGN_URL = new URL('../design.md', import.meta.url);

async function loadDesign() {
  const response = await fetch(DESIGN_URL);
  if (!response.ok) throw new Error(`design.md: HTTP ${response.status}`);
  return new Blob([await response.text()], { type: 'text/plain' });
}

/** Copies design.md. The clipboard gets a promise, because Safari forbids writing after an await. */
export function copyDesign() {
  return navigator.clipboard.write([new ClipboardItem({ 'text/plain': loadDesign() })]);
}
