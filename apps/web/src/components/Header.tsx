import { useEffect, useState } from "react";
import logo from "../assets/logo.webp";
import { isPrelaunch, navLinks, salon } from "../data/content";
import { Link } from "../router";
import { customerAuth } from "../booking/provider";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "shadow-[0_1px_0_var(--color-line)]" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="flex items-center gap-2.5 font-serif text-xl tracking-wide" onClick={() => setOpen(false)}>
          <img src={logo} alt="" width={40} height={40} className="h-10 w-10" />
          {salon.name}
        </a>

        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "page" : undefined}
                className={`text-sm tracking-wide transition-colors hover:text-accent ${
                  active === id ? "text-accent" : "text-ink"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
          {!isPrelaunch && customerAuth && (
            <li>
              <Link to="/account" className="text-sm text-ink/80 transition-colors hover:text-accent">
                My account
              </Link>
            </li>
          )}
          {!isPrelaunch && (
            <li>
              <Link
                to="/book"
                className="rounded-full bg-accent px-5 py-2 text-sm text-white cta-hover"
              >
                Book your chair
              </Link>
            </li>
          )}
        </ul>

        <button
          type="button"
          className="-mr-2 p-2 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line bg-white px-4 pb-4 lg:hidden">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`block py-3 text-base ${active === id ? "text-accent" : "text-ink"}`}
              >
                {label}
              </a>
            </li>
          ))}
          {!isPrelaunch && customerAuth && (
            <li>
              <Link to="/account" className="block py-2 text-ink/80">
                My account
              </Link>
            </li>
          )}
          {!isPrelaunch && (
            <li className="pt-2">
              <Link to="/book" className="block rounded-full bg-accent px-5 py-3 text-center text-sm text-white cta-hover">
                Book your chair
              </Link>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
