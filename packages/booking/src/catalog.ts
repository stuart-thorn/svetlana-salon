import type { Catalog, Service } from "./types";

const h = (hours: number, minutes = 0) => hours * 60 + minutes;

/** Every online booking takes 50% of the ("from") price; extras are paid in the salon (client, 24 Nov 2026). */
const DEPOSIT: Service["deposit"] = { percent: 50 };

/**
 * One person's visit (see visit.ts): a main service plus add-ons. Cuts and blow-dries can follow a colour; a deep
 * treatment can join a cut, blow-dry or colour; one colour, and one cut or blow-dry, per visit. The consultation and
 * patch test stand alone because the patch test has to be done before the colour appointment.
 */
const MENS_COLOUR = ["mens-semi-colour", "mens-permanent-colour"];
const HIGHLIGHTS = ["t-section", "half-highlights", "highlights"];
const COLOUR_SERVICES = ["root-colour", "full-colour", "balayage", ...HIGHLIGHTS, ...MENS_COLOUR];
const CUTS = ["mens-two-number", "mens-graded", "mens-cut", "skin-fade", "mens-long", "mens-hair-design", "womens-cut", "womens-cut-medium", "womens-cut-long", "womens-hair-design"];
const mens = { audienceIds: ["men"] };
const womens = { audienceIds: ["women"] };
const adults = { audienceIds: ["men", "women"] };
const cut = { exclusiveGroup: "haircut", addOnTo: { offeringIds: COLOUR_SERVICES } };
/** A patch test at least 24 hours before, or a waiver (client, 26 Nov 2026); the booking API enforces it. */
const PATCH_TEST: Service["needsFirst"] = {
  options: [
    { requirementId: "patch-test", name: "Patch test", minHoursBefore: 24 },
    { requirementId: "colour-waiver", name: "Colour waiver" },
  ],
  bookServiceIds: ["colour-consultation"],
  message:
    "Colour needs a free patch test at least 24 hours before your appointment. New to colour with us? Book a Colour consultation & patch test first, or call us. Had one with us already, or signed a waiver? Sign in to book.",
};
/** Colouring and highlights are on the women's menu; men's colour is on the men's (client, 3 Dec 2026). */
const colour = { ...womens, exclusiveGroup: "colour", needsFirst: PATCH_TEST };
const mensColour = { ...mens, exclusiveGroup: "colour", needsFirst: PATCH_TEST };
/** Children's prices up to age 12 (client, 24 Nov 2026); from 13, hair type and time mean adult prices. */
const children = { audienceIds: ["children"], exclusiveGroup: "haircut" };
const UP_TO_12 = "Up to age 12; from 13, adult prices apply.";
const SIT_ALONE = "From about 4–5, once they can sit comfortably on their own; younger children: book the toddler haircut.";
/**
 * Adults' cuts include a wash/rinse and a 5-minute head massage, with a hot towel on request; children's hair isn't
 * washed at the basin, only sprayed with water when needed (client, 1–3 Dec 2026).
 */
const WASH = "Includes a complimentary wash/rinse and a 5-minute head massage, with a hot towel on request.";
const KIDS_WASH = "We don't wash children's hair at the basin; we use a water spray when needed.";
/** A massage on its own or added to any adult service, with Svetlana only for now (client, 3 Dec 2026). */
const massage = { exclusiveGroup: "massage", addOnTo: { categoryIds: ["men", "women", "colour", "highlights"] } };
const designDescription =
  "A tailored consultation and a bespoke cut designed around your face shape, head shape, hair texture, density, natural growth and lifestyle.";
/** Women's cuts are priced by hair length (client, 7 Dec 2026). */
const womensCut = (length: string) => `Consultation, precision cut and finish, for ${length} hair. ${WASH}`;

/**
 * N&G Canary Wharf's launch menu (prices updated 24 Nov and 7 Dec 2026).
 * Mirrored in bookable-agent's salon template (packages/templates/src/salon.ts): keep them in step.
 * Durations are the client's chair times; ranges are booked at their upper end. The buzz cut is off the menu.
 * Clipper cuts and the beard trim: client, 1–2 Dec 2026. Highlights, toner, men's colour and massages: client,
 * 3 Dec 2026. Every service blocks its stylist for its whole duration: no other client is booked into colour
 * processing (her rule: gaps, if ever, only for tint she or Anca lead; never bleach, highlights or full colour).
 */
/** Men's haircuts: what the No Chat Cut and hot towel ticks are offered on (client, 9 Dec 2026). */
const MENS_HAIRCUTS = ["mens-two-number", "mens-graded", "mens-cut", "skin-fade", "mens-long", "mens-hair-design"];
const MENS_CUTS = ["mens-two-number", "mens-graded", "mens-cut", "mens-long", "mens-hair-design"];
const UNISEX = [...MENS_CUTS, "womens-cut", "womens-cut-medium", "womens-cut-long", "blow-dry", "womens-hair-design", "deep-treatment"];
const ROOTS = ["colour-consultation", "root-colour", ...MENS_COLOUR];
/** Massages: Svetlana only, while she finishes her training (client, 3 Dec 2026). */
const MASSAGE = ["head-massage", "back-massage"];
const COLOURIST = [...ROOTS, "full-colour", "balayage", ...HIGHLIGHTS, "toner", "nanoplasty"];
const KIDS = ["boys-cut", "girls-cut"];

export const catalog: Catalog = {
  salonName: "N&G Canary Wharf",
  categories: [
    { id: "men", name: "Men" },
    { id: "women", name: "Women" },
    { id: "children", name: "Children" },
    { id: "colour", name: "Colouring" },
    { id: "highlights", name: "Highlights" },
    { id: "massage", name: "Massage" },
  ],
  audiences: [
    { id: "men", name: "Men's hair & grooming", description: "Cuts and fades" },
    { id: "women", name: "Women's hair", description: "Cuts, blow-dries and styling" },
    { id: "children", name: "Children's haircuts", description: "Boys and girls up to 12, toddlers from 18 months", askAge: true },
  ],
  services: [
    { id: "mens-two-number", categoryId: "men", name: "Back & sides (grades 0–1.5)", durationMin: 15, price: 25, description: `One clipper grade all over (0, 0.5, 1 or 1.5), no blending. ${WASH}`, ...mens, ...cut },
    { id: "mens-graded", categoryId: "men", name: "Clipper cut (grades 2+, blended)", durationMin: 15, price: 30, description: `Two or more clipper grades from number 2 upwards (e.g. 2–7), blended. ${WASH}`, ...mens, ...cut },
    { id: "mens-cut", categoryId: "men", name: "Men's standard cut", durationMin: 30, price: 40, description: `Scissor or clipper cut and style. ${WASH}`, ...mens, ...cut },
    { id: "skin-fade", categoryId: "men", name: "Skin fade", durationMin: 45, price: 45, description: WASH, ...mens, ...cut },
    { id: "mens-long", categoryId: "men", name: "Men's longer hair cut", durationMin: 45, price: 50, description: WASH, ...mens, ...cut },
    {
      id: "beard-trim",
      categoryId: "men",
      name: "Beard trim & styling",
      durationMin: 15,
      price: 20,
      priceFrom: true,
      description: "From £20 for a simple one-grade trim; more for detailed shaping, depending on the stylist. Any difference is paid in the salon.",
      ...mens,
      addOnTo: { categoryIds: ["men"] },
    },
    {
      id: "mens-semi-colour",
      categoryId: "men",
      name: "Men's semi-permanent colour",
      durationMin: 30,
      bufferAfterMin: 15,
      price: 40,
      description:
        "A very soft, natural, faded ash blend: great for greying hair (say around 70% grey), with a subtle result that doesn't look obviously dyed. About 15 minutes to apply and 5–15 minutes to develop.",
      ...mensColour,
    },
    {
      id: "mens-permanent-colour",
      categoryId: "men",
      name: "Men's permanent colour",
      durationMin: 45,
      bufferAfterMin: 15,
      price: 45,
      priceFrom: true,
      description: "From £45, depending on length. About 15 minutes to apply, then 30 minutes to develop.",
      ...mensColour,
    },
    {
      id: "mens-hair-design",
      categoryId: "men",
      name: "Personalised Hair Design & Cut",
      durationMin: 45,
      price: 45,
      // From £45, more for longer hair (client, 9 Dec 2026).
      priceFrom: true,
      description: `${designDescription} From £45, rising for longer hair (for example £55), agreed in advance. ${WASH}`,
      ...mens,
      ...cut,
    },
    // Three lengths, so the price online is exact (client, 7 Dec 2026); `womens-cut` stays the short one.
    { id: "womens-cut", categoryId: "women", name: "Women's cut & finish: short hair", durationMin: 60, price: 70, description: womensCut("short"), ...womens, ...cut },
    { id: "womens-cut-medium", categoryId: "women", name: "Women's cut & finish: medium hair", durationMin: 60, price: 80, description: womensCut("medium-length"), ...womens, ...cut },
    { id: "womens-cut-long", categoryId: "women", name: "Women's cut & finish: long hair", durationMin: 60, price: 90, description: womensCut("long"), ...womens, ...cut },
    { id: "blow-dry", categoryId: "women", name: "Blow-dry", durationMin: 45, price: 50, description: "Wash and blow-dry, any length or style, with premium salon products.", ...womens, exclusiveGroup: "haircut", addOnTo: { offeringIds: COLOUR_SERVICES } },
    {
      id: "womens-hair-design",
      categoryId: "women",
      name: "Personalised Hair Design & Cut",
      durationMin: 60,
      price: 75,
      priceFrom: true,
      description: `${designDescription} From £75, +£5 per length (short £75, medium £80, long £85), agreed in advance. ${WASH}`,
      ...womens,
      ...cut,
    },
    {
      id: "nanoplasty",
      categoryId: "women",
      name: "Nanoplasty smoothing",
      durationMin: 180,
      price: 250,
      priceFrom: true,
      description: "Organic, formaldehyde-free smoothing. 3 hours or more, depending on hair length and thickness.",
      ...womens,
    },
    { id: "deep-treatment", categoryId: "women", name: "Deep treatment", durationMin: 30, price: 40, priceFrom: true, description: "An intensive conditioning treatment, on its own or with a cut, blow-dry or colour. £40 for shorter hair up to £50 for longer hair.", ...adults, addOnTo: { offeringIds: [...CUTS, "blow-dry", ...COLOUR_SERVICES] } },
    { id: "boys-cut", categoryId: "children", name: "Boys' haircut (up to 12)", durationMin: 30, price: 30, description: `${UP_TO_12} ${SIT_ALONE} ${KIDS_WASH}`, ...children, ages: { min: 4, max: 12 } },
    { id: "girls-cut", categoryId: "children", name: "Girls' haircut (up to 12)", durationMin: 30, price: 40, priceFrom: true, description: `${UP_TO_12} ${SIT_ALONE} ${KIDS_WASH}`, ...children, ages: { min: 4, max: 12 } },
    { id: "toddler-cut", categoryId: "children", name: "Toddler haircut (18 months to 4)", durationMin: 20, price: 10, priceAgreed: true, deposit: { amount: 10 }, description: "For little ones from 18 months who can't yet sit on their own, with Svetlana. £10 to book; the price is agreed in the salon once she has seen your child and the cut they need, and your £10 counts towards it.", ...children, ages: { min: 1.5, max: 4 } },
    { id: "colour-consultation", categoryId: "colour", name: "Colour consultation & patch test", durationMin: 15, price: 0, description: "Free. Needed before your first colour with us: your colour appointment starts at least 24 hours (ideally 48) after it. Men's highlights are by consultation.", ...adults },
    { id: "root-colour", categoryId: "colour", name: "Roots colour", durationMin: 75, price: 70, priceFrom: true, ...colour, description: "About 30 minutes applying, then 40–45 minutes developing." },
    { id: "full-colour", categoryId: "colour", name: "Full head colour", durationMin: 75, price: 95, priceFrom: true, ...colour },
    { id: "balayage", categoryId: "colour", name: "Balayage", durationMin: 150, price: 180, priceFrom: true, ...colour, description: "Hand-painted, natural-looking lightening. Includes toner. About 2.5 hours or more." },
    {
      id: "toner",
      categoryId: "colour",
      name: "Toner",
      durationMin: 15,
      price: 40,
      description: "Used after lightening or highlights to deposit a soft, customised shade and refine the final colour result.",
      ...womens,
      needsFirst: PATCH_TEST,
      addOnTo: { offeringIds: HIGHLIGHTS },
    },
    { id: "t-section", categoryId: "highlights", name: "T-section highlights", durationMin: 45, price: 140, priceFrom: true, ...colour, description: "Highlights along the parting and hairline." },
    { id: "half-highlights", categoryId: "highlights", name: "Half head highlights", durationMin: 60, price: 160, ...colour, description: "Foil highlights on the top and sides." },
    { id: "highlights", categoryId: "highlights", name: "Full head highlights", durationMin: 75, price: 180, ...colour, description: "Foil highlights through the whole head." },
    {
      id: "head-massage",
      categoryId: "massage",
      name: "Head massage",
      durationMin: 15,
      price: 25,
      description: "A dedicated head massage with Svetlana, on its own or added to your appointment.",
      ...adults,
      ...massage,
    },
    {
      id: "back-massage",
      categoryId: "massage",
      name: "Neck, shoulders & head massage",
      durationMin: 30,
      price: 40,
      description: "Neck, shoulders and head, with Svetlana, on its own or added to your appointment.",
      ...adults,
      ...massage,
    },
  ].map((s): Service => ({ deposit: DEPOSIT, ...s })),
  // N&G's team (client, 30 Nov 2026), as in bookable-agent's N&G fixture. Working days are placeholders until she
  // confirms them; the services are read from her descriptions (see docs/client-decisions.md).
  stylists: [
    {
      // The owner; the only stylist for toddlers (from 18 months; client, 24 Nov 2026).
      id: "svetlana",
      name: "Svetlana",
      role: "Senior Stylist",
      serviceIds: [...UNISEX, ...COLOURIST, ...KIDS, "toddler-cut", "beard-trim", ...MASSAGE],
      workingDays: [1, 2, 3, 4, 5],
    },
    { id: "ines", name: "Ines", role: "Senior Stylist & Colourist", serviceIds: [...UNISEX, ...ROOTS, ...KIDS, "beard-trim"], workingDays: [0, 1, 2, 5, 6] },
    { id: "viktoria", name: "Viktoria", role: "Senior Stylist & Colourist", serviceIds: [...UNISEX, ...ROOTS, ...KIDS, "beard-trim"], workingDays: [1, 2, 3, 4, 6] },
    { id: "alex", name: "Alex", role: "Precision Barber", serviceIds: [...MENS_CUTS, "skin-fade", "beard-trim", ...MENS_COLOUR, "deep-treatment", "boys-cut"], workingDays: [1, 2, 3, 4, 6] },
    { id: "anca", name: "Anca", role: "Senior Stylist & Colourist", serviceIds: [...UNISEX, ...COLOURIST, ...KIDS], workingDays: [0, 3, 4, 5, 6] },
  ],
  // As the booking system has them: Family Visit applies by itself to 3 or more people booked together.
  offers: [
    {
      id: "family-visit",
      name: "Family Visit",
      description: "15% off haircuts and blow-dries when 3 or more family members visit on the same day. Not colour.",
      percentOff: 15,
      serviceIds: [...CUTS, "boys-cut", "girls-cut", "toddler-cut", "blow-dry"],
      minPeople: 3,
    },
  ],
  // Free choices when booking, as the booking system has them (client, 1 Dec 2026).
  // On men's haircuts only (client, 9 Dec 2026).
  bookingPreferences: [
    { id: "silent", label: "No Chat Cut", description: "A calm, zero-chatter appointment: relax, recharge or keep your focus.", appliesTo: { serviceIds: MENS_HAIRCUTS } },
    { id: "hot-towel", label: "Hot towel", description: "A warm towel on the face to finish your cut, complimentary.", appliesTo: { serviceIds: MENS_HAIRCUTS } },
  ],
  // "Keep in touch", as the booking system asks it: email pre-ticked (soft opt-in), texts unticked, in the salon's own
  // words (decision, 9 Dec 2026).
  marketing: {
    heading: "Keep in touch",
    body: "Now and then we have special offers we'd love you to benefit from. We'll also send you the occasional visit reminder.",
    footnote: "Untick a box if you'd rather not hear from us that way. You can unsubscribe at any time.",
    channels: [
      { channel: "email", label: "Email", noticeVersionId: "soft-v1", initiallyChecked: true },
      { channel: "sms", label: "Text message", noticeVersionId: "explicit-v1", initiallyChecked: false },
    ],
  },
  openingHours: [
    { open: h(10), close: h(18) }, // Sun
    { open: h(8), close: h(19) }, // Mon–Fri
    { open: h(8), close: h(19) },
    { open: h(8), close: h(19) },
    { open: h(8), close: h(19) },
    { open: h(8), close: h(19) },
    { open: h(10), close: h(18) }, // Sat
  ],
};
