export const salon = {
  name: "N&G Canary Wharf",
  legalName: "N&G Canary Wharf Ltd",
  /** "Hair Studio", for everyone (client, 7 Dec 2026). */
  tagline: "Eyes forward. Expectations high. Hair unmatched.",
  /** Visitors find us by floor and landmarks; no unit number (client, 23 Nov and 7 Dec 2026). */
  address: ["Mezzanine Floor, Jubilee Place", "Canary Wharf, London E14 5NY"],
  directions:
    "Centre of the main mall, Jubilee Place: head one floor up to the Mezzanine level by the escalator, right behind Café Brera. We're not in the passage by Wagamama.",
  /** Getting here (the consultant's note, 7 Dec 2026). */
  access:
    "Step-free lift access to the Mezzanine. Minutes from Canary Wharf's Jubilee line, Elizabeth line and DLR stations, with parking at Jubilee Place.",
  /** Jubilee Park, where the paths meet above Jubilee Place: 51°30'11.6"N 0°01'06.7"W. */
  location: { lat: 51.503222, lng: -0.018528 },
  phone: "020 7512 9890",
  email: "info@ngcanarywharf.co.uk",
  /** Instagram profile URL (@ng_canarywharf, client, 24 Nov 2026). */
  instagram: "https://www.instagram.com/ng_canarywharf/" as string | undefined,
  company: {
    name: "N&G CANARY WHARF LTD",
    number: "17349131",
    registeredOffice: "124–128 City Road, London, EC1V 2NX",
  },
};

/** `tel:` and `mailto:` links, for the call and quick-question buttons next to booking. */
export const phoneHref = `tel:${salon.phone.replace(/\s/g, "")}`;
/**
 * The salon's pin in each maps app, so visitors can tap Directions from there. Universal links:
 * on a phone with the app installed the app opens; otherwise the web version. Citymapper has no
 * plain "show this place" link, so it gets its directions link with the salon as the destination.
 */
const coord = `${salon.location.lat},${salon.location.lng}`;
const enc = encodeURIComponent;
export const googleMapsHref = `https://www.google.com/maps/search/?api=1&query=${coord}`;

export const mapLinks = [
  { label: "Apple Maps", href: `https://maps.apple.com/?ll=${coord}&q=${enc(salon.name)}` },
  { label: "Google Maps", href: googleMapsHref },
  {
    label: "Citymapper",
    href: `https://citymapper.com/directions?endcoord=${coord}&endname=${enc(salon.name)}&endaddress=${enc(
      salon.address.join(", "),
    )}`,
  },
];

export const askHref =(subject: string) => `mailto:${salon.email}?subject=${encodeURIComponent(subject)}`;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "you-unlimited", label: "You Unlimited" },
  { id: "about", label: "Salon" },
  { id: "team", label: "Team" },
  { id: "bookings", label: "Menu" },
  { id: "offers", label: "Offers" },
  { id: "contact", label: "Contact" },
] as const;

export const openingHours = [
  { day: "Monday – Friday", hours: "8:00 – 19:00" },
  { day: "Saturday – Sunday", hours: "10:00 – 18:00" },
];

export const hoursNote =
  "On some evenings (often Thursdays and Fridays) and over Christmas we're open until 20:00; those times show in online booking. Bank holidays usually 11:00 – 18:00. Walk-ins are welcome when we have a free slot, but not guaranteed, especially at lunchtime and in the evening: booking ahead, even the same day, is the best way to get the time you want.";

export interface Offer {
  title: string;
  summary: string;
  details: string[];
  /** Shown first, under a "Weekdays only" label (the client asked for the student offer to be highlighted; its border was dropped, 7 Dec 2026). */
  featured?: boolean;
  /** For several people together: links to the group booking. */
  group?: boolean;
}

export const offers: Offer[] = [
  {
    title: "Student offer",
    summary: "10% off haircuts, Monday to Friday only, 2pm – 5pm.",
    details: [
      "Weekdays only: not available on Saturdays or Sundays.",
      "Show a valid student ID in the salon.",
      "Not combined with other offers.",
    ],
    featured: true,
  },
  {
    title: "Family Visit",
    group: true,
    summary: "15% off haircuts and blow-dries when 3 or more family members visit on the same day.",
    details: [
      "For example, a parent with two children, or both parents and a child.",
      "Book everyone together online (\"Family or group\") and it's applied automatically, or tell us at the desk: no proof needed.",
      "Excludes colour. Cannot be combined with other offers.",
    ],
  },
];

export interface CreditTier {
  name: string;
  /** What the customer pays and the credit they get (pounds). */
  pay: number;
  credit: number;
  perks: string;
}

/**
 * You Unlimited (client and her consultant, 7 Dec 2026): salon credit topped up in advance, with instant bonus
 * credit, spent on any service or retail. Replaces the men's clubs and the blow-dry package. The tier name is
 * matched to the booking system's product of the same name when it's sold online.
 */
export const youUnlimited = {
  tiers: [
    { name: "Junior", pay: 150, credit: 165, perks: "10% bonus across all services and retail." },
    { name: "Executive", pay: 300, credit: 345, perks: "15% bonus plus priority peak-hour booking." },
    { name: "Founder", pay: 500, credit: 625, perks: "25% bonus, priority booking and a complimentary deep treatment." },
    { name: "Angel", pay: 1000, credit: 1300, perks: "30% bonus, same-day priority and a treatment every visit." },
  ] satisfies CreditTier[],
};

/**
 * Stylists' photos on the site (Team and the booking steps). Off since 13 Dec 2026: the client is holding team
 * photos back until closer to launch, so everyone shows their initial. The photos stay in the booking system;
 * set this to true to bring them back.
 */
export const showTeamPhotos = false;

/** Pre-launch build (`--mode prelaunch`): no booking buttons, and a note that online booking is coming. */
export const isPrelaunch = import.meta.env.VITE_PRELAUNCH === "true";
export const prelaunchNote = "Our new website and online booking are coming shortly.";
