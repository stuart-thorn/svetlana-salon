/**
 * Where the customer came from, for the booking system's reports (Bookable Agent design §14.19): the UTM values of
 * the link they arrived by, or the page that sent them. Kept for the visit and sent with the booking; the booking
 * system tidies the values and works out the source from the referrer itself.
 */
export interface Arrival {
  utm?: { source?: string; medium?: string; campaign?: string };
  /** The page that sent them, when it isn't this site. */
  referrer?: string;
}

const MAX = 200;
const clip = (v: string | null) => (v ? v.slice(0, MAX) : undefined);

/**
 * The arrival to keep after a page load: a link with `utm_source` replaces what was kept (the latest tagged link
 * counts); otherwise the first page that sent them from another site is kept; otherwise nothing changes.
 */
export function arrivalFrom(href: string, referrer: string, kept: Arrival | undefined): Arrival | undefined {
  const url = new URL(href);
  const p = url.searchParams;
  const source = clip(p.get("utm_source"));
  if (source) {
    const medium = clip(p.get("utm_medium"));
    const campaign = clip(p.get("utm_campaign"));
    return { utm: { source, ...(medium && { medium }), ...(campaign && { campaign }) } };
  }
  if (kept) return kept;
  if (!referrer) return undefined;
  try {
    const from = new URL(referrer);
    if (from.hostname === url.hostname || !/^https?:$/.test(from.protocol)) return undefined;
    return { referrer: referrer.slice(0, MAX * 5) };
  } catch {
    return undefined;
  }
}

/** The arrival as the booking API takes it (`utm`, `referrer`). */
export function arrivalFields(arrival: Arrival | undefined): Arrival {
  return { ...(arrival?.utm && { utm: arrival.utm }), ...(arrival?.referrer && { referrer: arrival.referrer }) };
}
