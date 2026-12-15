/**
 * Theme persistence contract, shared by the server layout and the client toggle.
 *
 * The choice lives in a cookie so the server can render it straight into
 * `<html data-theme>` on the first paint. That keeps the theme flash-free
 * without shipping an inline bootstrap script through React (React 19 never
 * executes client-rendered scripts and warns when it encounters one).
 */

export const THEME_COOKIE = "lamahat-theme";

/** One year, in seconds. */
export const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export type Theme = "dark" | "light";

/** Normalise any stored value to a valid theme; anything unknown falls back to dark. */
export function parseTheme(value: string | undefined | null): Theme {
  return value === "light" ? "light" : "dark";
}
