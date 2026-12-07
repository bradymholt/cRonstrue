/**
 * Whether the first item of a comma separated cron field list is a range (e.g. "5-10,20").
 * A range is described with its own "from ... to ...", so locales use this to leave out a
 * preposition like "at" or "on" that would otherwise be repeated in front of it.
 */
export function startsWithRange(s?: string): boolean {
  return !!s && s.split(",")[0].indexOf("-") > -1;
}
