import logo from "../assets/logo.webp";
import { isPrelaunch, navLinks, salon } from "../data/content";
import { Link } from "../router";

const credits = [
  ["Tile Merchant Ireland", "https://unsplash.com/@tilemerchantireland"],
  ["Lindsay Cash", "https://unsplash.com/@lindsaycash"],
  ["Nate Johnston", "https://unsplash.com/@natejohnston"],
] as const;

/**
 * On every page: the logo, the access line and the sections (links back to the home page from other pages), then
 * the small print: copyright and legal pages, the confirmation note, company details and photo credits.
 */
export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <img src={logo} alt="" width={72} height={72} className="h-18 w-18 shrink-0" loading="lazy" />
            <div>
              <p className="font-serif text-lg">{salon.name}</p>
              <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted">{salon.access}</p>
            </div>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <Link to={`/#${id}`} className="text-muted hover:text-accent">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 space-y-2 border-t border-line pt-6 text-xs text-muted">
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <span>
              © {new Date().getFullYear()} {salon.legalName}
            </span>
            <span className="flex gap-x-4">
              <Link to="/privacy" className="hover:text-accent">
                Privacy
              </Link>
              {!isPrelaunch && (
                <Link to="/terms" className="hover:text-accent">
                  Booking terms
                </Link>
              )}
            </span>
          </p>
          <p className="text-muted/80">{salon.launchNote}</p>
          <p className="text-muted/80">
            {salon.company.name}. Registered in England and Wales, company number {salon.company.number}. Registered
            office: {salon.company.registeredOffice}.
          </p>
          <p className="text-muted/80">
            Photos via Unsplash:{" "}
            {credits.map(([name, url], i) => (
              <span key={name}>
                <a href={url} className="underline-offset-2 hover:underline" target="_blank" rel="noreferrer">
                  {name}
                </a>
                {i < credits.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
