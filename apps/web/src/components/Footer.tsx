import logo from "../assets/logo.webp";
import { isPrelaunch, navLinks, salon } from "../data/content";
import { Link } from "../router";

/**
 * On every page: the logo, the access line and the sections (links back to the home page from other pages), then
 * one line of small print: the company's details (the law asks for its name, number, where it's registered and its
 * registered office), then Privacy and Booking terms.
 */
export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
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

        <div className="mt-8 border-t border-line pt-6 text-xs text-muted">
          <p>
            © {new Date().getFullYear()} {salon.legalName}, registered in England and Wales, no. {salon.company.number}, at{" "}
            {salon.company.registeredOffice} ·{" "}
            <Link to="/privacy" className="hover:text-accent">
              Privacy
            </Link>
            {!isPrelaunch && (
              <>
                {" · "}
                <Link to="/terms" className="hover:text-accent">
                  Booking terms
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
