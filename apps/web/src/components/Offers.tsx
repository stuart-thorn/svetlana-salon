import { isPrelaunch, offers } from "../data/content";
import { provider } from "../booking/provider";
import { Link } from "../router";
import { NOTHING_ONLINE, useOnline } from "./onlineCatalog";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
      {items.map((d) => (
        <li key={d} className="flex gap-3">
          <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden />
          {d}
        </li>
      ))}
    </ul>
  );
}

export default function Offers() {
  const { claimable } = useOnline() ?? NOTHING_ONLINE;
  return (
    <section id="offers" className="bg-stone-50/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="eyebrow">Offers</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">A little extra off</h2>
          <p className="mt-4 leading-relaxed text-muted">
            For students on weekday afternoons and for families who come in together. Ask in the salon for details.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {offers.map((o) => {
            const claim = claimable.find((c) => c.name.toLowerCase() === o.title.toLowerCase())?.claim;
            return (
              <li
                key={o.title}
                className={`flex flex-col rounded-2xl border bg-white p-6 sm:p-8 ${o.featured ? "border-accent" : "border-line"}`}
              >
                {o.featured && <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-dark">Weekdays only</p>}
                <h3 className={`font-serif text-2xl ${o.featured ? "mt-2" : ""}`}>{o.title}</h3>
                <p className="mt-3 font-medium">{o.summary}</p>
                <Bullets items={o.details} />
                {o.group && !isPrelaunch && provider.createPartyBooking && (
                  <div className="mt-auto pt-6">
                    <Link
                      to="/book/group?step=people"
                      className="block rounded-full bg-accent px-5 py-3 text-center text-sm font-medium text-white cta-hover"
                    >
                      Book together<span className="sr-only">: {o.title}</span>
                    </Link>
                  </div>
                )}
                {claim && (
                  <div className="mt-auto pt-6">
                    <p className="mb-3 text-sm text-muted">Book a haircut at an offer time, then tick “{claim.label}” on the details step.</p>
                    <Link
                      to="/book"
                      className="block rounded-full bg-accent px-5 py-3 text-center text-sm font-medium text-white cta-hover"
                    >
                      Book online<span className="sr-only">: {o.title}</span>
                    </Link>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

      </div>
    </section>
  );
}
