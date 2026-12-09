import { useRef, useState, type KeyboardEvent } from "react";
import {
  catalog,
  formatDuration,
  formatPrice,
  formatServicePrice,
} from "@salon/booking";
import {
  askHref,
  isPrelaunch,
  phoneHref,
  prelaunchNote,
  salon,
} from "../data/content";
import { Link } from "../router";

/** Reasons to book now, in place of how-to steps (the consultant's note, 7 Dec 2026). */
const perks = [
  "8am weekday slots, before the working day",
  "Complimentary wash and 5-minute head massage with every adult cut, hot towel on request",
  "No Chat Cut and hot towel: free ticks when you book a men's haircut",
  "Walk-ins welcome on the Mezzanine when a chair is free",
];

/** The footnote under the menu: the free ticks on men's haircuts (client, 9 Dec 2026). */
const menuExtras = [
  {
    name: "No Chat Cut",
    text: "a calm, zero-chatter appointment, to relax, recharge or keep your focus.",
  },
  {
    name: "Hot towel",
    text: "a warm towel on the face to finish your cut, complimentary.",
  },
];

/** Shown under these services only (client, 7 Dec 2026). */
const PATCH_TEST_FIRST = new Set(["root-colour", "full-colour"]);
const PATCH_TEST_NOTE =
  "Before booking, you have to come in for a free pre-patch test.";
const KIDS_NOTE =
  "Children's cuts have no basin wash: we use a water spray when needed.";

const categories = catalog.categories.filter((c) =>
  catalog.services.some((s) => s.categoryId === c.id),
);
const tabId = (id: string) => `menu-tab-${id}`;
const panelId = (id: string) => `menu-panel-${id}`;

/** The price menu as tabs, one category at a time (pills on phones, a list down the side on wider screens). */
function Menu() {
  const [active, setActive] = useState(categories[0]!.id);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const last = categories.length - 1;
    const to =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? i === last
          ? 0
          : i + 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? i === 0
            ? last
            : i - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (to === null) return;
    e.preventDefault();
    setActive(categories[to]!.id);
    tabs.current[to]?.focus();
  };

  return (
    <div className="grid gap-6 md:grid-cols-[11rem_1fr]">
      <div
        role="tablist"
        aria-label="Menu categories"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:border-t md:border-line md:px-0"
      >
        {categories.map((c, i) => {
          const selected = c.id === active;
          return (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={tabId(c.id)}
              aria-selected={selected}
              aria-controls={panelId(c.id)}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(c.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors md:rounded-none md:border-0 md:border-b md:border-line md:px-0 md:py-3 md:text-left ${
                selected
                  ? "border-accent bg-accent text-white md:bg-transparent md:font-medium md:text-accent"
                  : "border-line bg-white text-ink hover:text-accent md:bg-transparent"
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      {categories.map((c) => (
        <div
          key={c.id}
          role="tabpanel"
          id={panelId(c.id)}
          aria-labelledby={tabId(c.id)}
          hidden={c.id !== active}
          tabIndex={0}
        >
          {c.id === "children" && (
            <p className="mb-3 text-sm text-muted">{KIDS_NOTE}</p>
          )}
          <ul className="divide-y divide-line border-y border-line">
            {catalog.services
              .filter((s) => s.categoryId === c.id)
              .map((s) => (
                <li key={s.id} className="py-3 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <span>
                      {s.name}
                      <span className="ml-2 text-xs text-muted">
                        {formatDuration(s.durationMin)}
                      </span>
                      {s.priceAgreed && (
                        <span className="block text-xs text-muted">
                          Price agreed in the salon
                        </span>
                      )}
                    </span>
                    <span className="shrink-0 font-medium">
                      {s.priceAgreed
                        ? `${formatPrice(s.price)} deposit`
                        : formatServicePrice(s)}
                    </span>
                  </div>
                  {PATCH_TEST_FIRST.has(s.id) && (
                    <p className="mt-1 text-xs font-medium text-accent-dark">
                      {PATCH_TEST_NOTE}
                    </p>
                  )}
                </li>
              ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            "From" prices depend on hair length, thickness and the time needed,
            and are confirmed at your consultation.
          </p>
        </div>
      ))}
    </div>
  );
}

/** Menu & Bookings (the consultant's section 5 intro, 7 Dec 2026). */
export default function Bookings() {
  return (
    <section id="bookings" className="py-20 md:py-28">
      {/* The card sits beside the intro and the menu, its top level with the eyebrow (below them on smaller screens). */}
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0">
          <div className="max-w-2xl">
            <p className="eyebrow">Menu & bookings</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
              Precision styling for everyday brilliance
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              {isPrelaunch
                ? "Browse our transparent menu below; online booking is coming shortly."
                : "Browse our transparent menu below and lock in your slot online in under a minute."}{" "}
              We open from 8:00 on weekdays, run late evenings on Thursdays and
              Fridays, and open 11:00 – 18:00 on bank holidays.
            </p>
            <p className="mt-4 rounded-xl bg-accent/10 px-4 py-3 text-sm font-medium text-accent-dark">
              Every adult cut includes a complimentary wash and 5-minute head
              massage, with a hot towel on request.
            </p>
          </div>

          <div className="mt-12">
            <Menu />
            <div className="mt-8 space-y-2 border-t border-line pt-5 text-xs leading-relaxed text-muted">
              <dl className="space-y-2">
                {menuExtras.map((x) => (
                  <div key={x.name}>
                    <dt className="inline font-medium text-ink">{x.name}:</dt>{" "}
                    <dd className="inline">{x.text}</dd>
                  </div>
                ))}
              </dl>
              <p>
                Both are free: tick them when you book a men's haircut, or just
                ask in the salon.
              </p>
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-2xl bg-stone-100 p-6 sm:p-8 lg:sticky lg:top-24">
          <h3 className="font-serif text-3xl leading-tight">
            {isPrelaunch
              ? "Online booking opens soon"
              : "Your chair is waiting"}
          </h3>
          {isPrelaunch && (
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {prelaunchNote}
            </p>
          )}
          <ul className="mt-5 space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex gap-3 text-sm leading-relaxed">
                <svg
                  viewBox="0 0 16 16"
                  className="mt-1 h-4 w-4 shrink-0 text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M3 8.5 6.5 12 13 4.5" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
          {isPrelaunch ? (
            <a
              href="#contact"
              className="mt-8 block rounded-full border border-ink/20 bg-white px-7 py-3.5 text-center text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Find us
            </a>
          ) : (
            <Link
              to="/book"
              data-book-cta
              className="mt-8 block rounded-full bg-accent px-7 py-3.5 text-center text-sm font-medium text-white cta-hover"
            >
              Book your chair
            </Link>
          )}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <a
              href={phoneHref}
              aria-label={`Call us on ${salon.phone}`}
              className="rounded-full border border-ink/20 bg-white px-3 py-2.5 text-center text-sm transition-colors hover:border-accent hover:text-accent"
            >
              Call us
            </a>
            <a
              href={askHref("Quick question")}
              className="rounded-full border border-ink/20 bg-white px-3 py-2.5 text-center text-sm transition-colors hover:border-accent hover:text-accent"
            >
              Ask a question
            </a>
          </div>
          <p className="mt-2 text-center text-xs text-muted">
            Not sure which service or time? We're happy to help.
          </p>
          {!isPrelaunch && (
            <p className="mt-5 text-xs leading-relaxed text-muted">
              Colour, highlights and Nanoplasty need a deposit online: 50% of
              the starting price. Any extra work is agreed with you and paid in
              the salon, as is everything else.
            </p>
          )}
        </aside>
      </div>
    </section>
  );
}
