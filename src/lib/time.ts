/**
 * Relative time formatting for The Insider.
 *
 * Rules (per product spec):
 *  - Under 60s:  "1 second ago" ... "59 seconds ago"
 *  - Under 60m:  "1 minute ago" ... "59 minutes ago"
 *  - Under 24h:  "1 hour ago" ... "23 hours ago"
 *  - 24h or more: absolute time, e.g. "11:00 AM, 17th June 2026"
 */

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function ordinal(day: number): string {
  const j = day % 10;
  const k = day % 100;
  if (j === 1 && k !== 11) return `${day}st`;
  if (j === 2 && k !== 12) return `${day}nd`;
  if (j === 3 && k !== 13) return `${day}rd`;
  return `${day}th`;
}

export function formatAbsolute(date: Date): string {
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  if (hours === 0) hours = 12;
  const time = `${hours}:${minutes} ${ampm}`;
  return `${time}, ${ordinal(date.getDate())} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatRelative(input: string | Date): string {
  const date = typeof input === "string" ? new Date(input) : input;
  const diffMs = Date.now() - date.getTime();
  const seconds = Math.max(0, Math.floor(diffMs / 1000));

  if (seconds < 1) return "just now";
  if (seconds < 60) return `${seconds} second${seconds === 1 ? "" : "s"} ago`;

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;

  return formatAbsolute(date);
}

/** True while we should keep ticking (under 24h). */
export function isRecent(input: string | Date): boolean {
  const date = typeof input === "string" ? new Date(input) : input;
  return Date.now() - date.getTime() < 24 * 60 * 60 * 1000;
}
