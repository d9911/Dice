export const LANGUAGES = ['en', 'es', 'ru'];

/** Order of preference: ?lang= in the URL, the saved choice, the browser language, English. */
export function resolveLanguage({ query, saved, browser }) {
  if (LANGUAGES.includes(query)) return query;
  if (LANGUAGES.includes(saved)) return saved;
  return LANGUAGES.find((language) => browser.toLowerCase().startsWith(language)) ?? 'en';
}
