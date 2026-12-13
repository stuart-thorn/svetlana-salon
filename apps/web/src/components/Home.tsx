import interior from "../assets/salon-hero.webp";
import { isPrelaunch, phoneHref, prelaunchNote, salon } from "../data/content";
import { Link } from "../router";

/** The hero (the consultant's section 1, 7 Dec 2026), with the 8am morning reset in the spotlight. */
export default function Home() {
  return (
    <section id="home" className="pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-[minmax(26rem,3fr)_2fr] md:gap-12 md:py-20">
        <div>
          <p className="eyebrow">Jubilee Place Mezzanine · Canary Wharf, E14</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">{salon.name}</h1>
          <p className="mt-3 font-serif text-2xl leading-tight font-normal italic sm:text-3xl lg:text-4xl">
            Eyes forward.
            <br />
            Expectations high.
            <br />
            Hair unmatched.
          </p>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">
            Two decades of Jubilee Place craft, now sharper than ever. Regular or first-time visitor, find us on the
            Mezzanine for precision men's grooming and masterful women's cut and colour. Experience the difference
            between looking great and feeling unstoppable.
          </p>
          <p className="mt-5 max-w-xl border-l-2 border-accent pl-4 text-sm leading-relaxed">
            <span className="font-medium">From 8am on weekdays:</span> a 30-minute cut with a hot towel — a sharp
            morning reset before your first meeting.
          </p>
          {isPrelaunch && (
            <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-2 text-sm font-medium text-accent-dark">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              {prelaunchNote}
            </p>
          )}
          <div className={`${isPrelaunch ? "mt-6" : "mt-8"} flex flex-wrap gap-3`}>
            {!isPrelaunch && (
              <Link
                to="/book"
                data-book-cta
                className="rounded-full bg-accent px-7 py-3 text-sm font-medium text-white cta-hover"
              >
                Book your chair
              </Link>
            )}
            <a
              href="#team"
              className="rounded-full border border-ink/20 px-7 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Meet the team
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">
            Not sure which service or time?{" "}
            <a href={phoneHref} className="font-medium text-ink underline-offset-2 hover:text-accent hover:underline">
              Call {salon.phone}
            </a>
          </p>
        </div>
        <div className="relative max-w-xl md:max-w-none">
          <img
            src={interior}
            alt="The salon on the Jubilee Place Mezzanine: black-framed mirrors, styling chairs and a polished tile floor"
            className="aspect-[4/3] w-full rounded-2xl object-cover object-[50%_62%] shadow-xl shadow-black/5 md:aspect-[4/5] md:object-[50%_70%]"
            fetchPriority="high"
          />
          <div className="absolute -bottom-5 left-5 rounded-full bg-white px-5 py-2.5 shadow-lg shadow-black/5 sm:left-auto sm:right-6">
            <p className="text-sm whitespace-nowrap">Open every day · From 8am weekdays</p>
          </div>
        </div>
      </div>
    </section>
  );
}
