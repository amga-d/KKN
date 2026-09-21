/**
 * Emailless (username + password) auth helpers.
 *
 * Supabase's email/password provider is the only credential provider we use, so
 * a "username" account is really an account whose email is a synthetic, non-
 * routable address: `<username>@ngomong.local`. Supabase's own email-uniqueness
 * then guarantees username uniqueness for free, and because the domain never
 * receives mail, these accounts require email confirmation to be turned OFF in
 * the Supabase dashboard (Authentication → Providers → Email → Confirm email).
 */

/** Internal, non-routable domain that backs every username account. */
export const USERNAME_DOMAIN = "ngomong.local";

const USERNAME_RE = /^[a-z0-9._-]{3,20}$/;

/** Lowercase + trim; strip characters that aren't allowed in a username. */
export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
}

/** True when the normalized username is 3–20 chars of [a-z0-9._-]. */
export function isValidUsername(raw: string): boolean {
  return USERNAME_RE.test(normalizeUsername(raw));
}

/** Map a username to its synthetic login email. */
export function usernameToEmail(raw: string): string {
  return `${normalizeUsername(raw)}@${USERNAME_DOMAIN}`;
}

/** A sign-in identifier is treated as a real email only when it contains "@". */
export function looksLikeEmail(identifier: string): boolean {
  return identifier.includes("@");
}

/**
 * Resolve whatever the learner typed in the sign-in field to the email Supabase
 * expects: a real email is used as-is (backward compatible with existing
 * Google/email accounts); anything else is treated as a username.
 */
export function identifierToEmail(identifier: string): string {
  const value = identifier.trim();
  return looksLikeEmail(value) ? value.toLowerCase() : usernameToEmail(value);
}

/** Recover the username from a synthetic email for display, or null. */
export function emailToUsername(email: string | null | undefined): string | null {
  if (!email) return null;
  const suffix = `@${USERNAME_DOMAIN}`;
  return email.endsWith(suffix) ? email.slice(0, -suffix.length) : null;
}
