import { arrivalFrom, type Arrival } from "@salon/booking";

const KEY = "salon.arrival";

/** Where this visit came from, kept for the tab's session (a tagged link or another site; see @salon/booking). */
export function currentArrival(): Arrival | undefined {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Arrival) : undefined;
  } catch {
    return undefined;
  }
}

/** Called once when the site loads: notes a tagged link or the site that sent them, for the booking. */
export function captureArrival(): void {
  try {
    const kept = currentArrival();
    const next = arrivalFrom(window.location.href, document.referrer, kept);
    if (next && next !== kept) sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage blocked or an odd address: the booking just goes without it.
  }
}
