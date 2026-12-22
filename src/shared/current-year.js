/** Keeps the last year of the project up to date. The year in the HTML is the fallback without JavaScript. */
export function showCurrentYear(root = document) {
  const year = String(new Date().getFullYear());
  root.querySelectorAll('[data-current-year]').forEach((element) => {
    element.dateTime = year;
    element.textContent = year;
  });
}
