import { askHref, isPrelaunch, phoneHref, salon, youUnlimited } from "../data/content";
import { Link } from "../router";
import { useOnline } from "./onlineCatalog";

const gbp = (pounds: number) => `£${pounds.toLocaleString("en-GB")}`;
/** The booking system's product for a tier, once top-ups are sold online. */
const productId = (tier: string) => `you-unlimited-${tier.toLowerCase()}`;

/**
 * You Unlimited (the consultant's section 2, 7 Dec 2026): upfront salon credit with bonus credit. Kept light (one
 * row of tiers and one line of small print). Until top-ups are sold online, "Register your loyalty" is a call or an
 * email; then each tier gets its own button.
 */
export default function YouUnlimited() {
  const online = useOnline();
  const product = (tier: string) => online?.products.find((p) => p.id === productId(tier));
  const anyOnline = youUnlimited.tiers.some((t) => product(t.name));

  return (
    <section id="you-unlimited" className="bg-stone-50/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="eyebrow">You Unlimited</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">Invest in an unstoppable you.</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Top up your in-salon spend credit upfront and unlock instant bonus credit across every cut, fade, blowout,
            colour and retail product, with zero punch-card restrictions.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {youUnlimited.tiers.map((t) => {
            const p = product(t.name);
            return (
              <li
                key={t.name}
                className={`flex flex-col rounded-2xl border bg-white p-6 ${
                  t.featured ? "border-accent shadow-[0_0_0_3px_rgb(30_70_135/0.12)]" : "border-line"
                }`}
              >
                <h3 className="font-serif text-2xl">{t.name}</h3>
                <p className="mt-3 font-medium">
                  Pay {gbp(t.pay)} <span aria-hidden>→</span> Get {gbp(t.credit)} credit
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{t.perks}</p>
                {p && (
                  <div className="mt-auto pt-6">
                    <Link
                      to={`/buy?product=${encodeURIComponent(p.id)}&from=unlimited`}
                      className="block rounded-full bg-accent px-5 py-3 text-center text-sm font-medium text-white cta-hover"
                    >
                      Top up {gbp(t.pay)}<span className="sr-only">: {t.name}</span>
                    </Link>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {!anyOnline && (
          <div className="mt-8 flex flex-col items-center gap-3 text-center">
            <a href={askHref("You Unlimited")} className="rounded-full bg-ink px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-accent">
              Register your loyalty
            </a>
            <p className="text-sm text-muted">
              Or call{" "}
              <a href={phoneHref} className="text-ink underline-offset-2 hover:text-accent hover:underline">
                {salon.phone}
              </a>
              , or ask at the desk on your next visit.
            </p>
          </div>
        )}
        <p className="mt-6 text-center text-xs text-muted">
          Credit is for services and retail at N&G Canary Wharf only.
          {!isPrelaunch && (
            <>
              {" "}
              <Link to="/terms" className="underline underline-offset-2 hover:text-accent">
                Terms apply
              </Link>
              .
            </>
          )}
        </p>
      </div>
    </section>
  );
}
