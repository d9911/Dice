const MAX_GAP_MS = 600;

/** One press does nothing, so a visitor who taps the empty place keeps the clipboard. */
export function onDoublePress(element, action) {
  let previousPressAt = -Infinity;
  element.addEventListener('click', ({ timeStamp }) => {
    const isSecond = timeStamp - previousPressAt < MAX_GAP_MS;
    previousPressAt = isSecond ? -Infinity : timeStamp;
    if (isSecond) action();
  });
}
