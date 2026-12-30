// Theme resolution: 'system' defers to the OS preference, an explicit
// choice always wins.
export function resolveTheme(pref, prefersDark) {
  return pref === 'system' ? (prefersDark ? 'dark' : 'light') : pref;
}
