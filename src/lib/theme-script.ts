/**
 * Runs before first paint so a dark-mode visitor never sees a cream flash.
 *
 * Lives in its own module on purpose: it is a plain string imported by the
 * root layout (a server component). Exporting it from providers.tsx — which
 * also exports React components — is what makes Fast Refresh fall back to a
 * full page reload on every edit.
 *
 * It writes `data-theme` rather than a class, because React renders
 * <html className={...}> itself and two owners for one attribute is how
 * hydration ends up removing nodes it no longer owns.
 */
export const THEME_KEY = "ks.theme";

export const themeBootScript = `
(function(){
  try {
    var s = localStorage.getItem('${THEME_KEY}');
    var d = s ? s === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', d ? 'dark' : 'light');
  } catch (e) {}
})();
`;
