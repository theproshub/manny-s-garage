/**
 * The vacation switch.
 *
 * While true:
 *   - the vacation notice opens when someone arrives on the site;
 *   - every booking and call link is greyed out and cannot be followed —
 *     `/book…`, `tel:`/`sms:`, and the outside ARI and Square calendars
 *     (see AWAY_BLOCKED_LINKS and the `html[data-away]` rules in globals.css);
 *   - the framed calendars on `/book/<trade>` are replaced by a closed notice,
 *     so going straight to the URL cannot book either.
 *
 * Set it to false when Manny is back; nothing else needs to change.
 */
export const SHOP_AWAY = true;

/**
 * Links that would let a visitor book or call. Kept as one CSS selector so the
 * stylesheet, the click guard and this comment cannot drift apart: the same
 * string is used by AwayGuard, and globals.css repeats it under
 * `html[data-away]` (CSS cannot import it).
 */
export const AWAY_BLOCKED_LINKS = [
  'a[href^="/book"]',
  'a[href^="tel:"]',
  'a[href^="sms:"]',
  'a[href*="squareup.com"]',
  'a[href*="portal.ari.app"]',
].join(", ");

/** Fired to reopen the vacation notice, e.g. when a blocked link is clicked. */
export const OPEN_VACATION_NOTICE = "vacation-notice:open";
