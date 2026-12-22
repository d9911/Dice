import { copyDesign } from './infrastructure/copy-design.js';
import { onDoublePress } from './ui/double-press.js';

const RESULT_VISIBLE_MS = 3000;

/** Unmarked shortcut of the site owner: two quick presses copy the design prompt. */
export function createDesignPrompt({ t, root = document }) {
  const status = root.querySelector('[data-design-status]');
  let hideTimer;

  function showResult(key) {
    status.textContent = t(key);
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      status.textContent = '';
    }, RESULT_VISIBLE_MS);
  }

  onDoublePress(root.querySelector('[data-design-spot]'), async () => {
    try {
      await copyDesign();
      showResult('designCopied');
    } catch (error) {
      console.error(error);
      showResult('designCopyFailed');
    }
  });
}
