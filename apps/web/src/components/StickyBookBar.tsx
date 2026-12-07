import { useEffect, useState } from "react";
import { phoneHref, salon } from "../data/content";
import { Link } from "../router";

/** Put on every in-page "Book your chair" link; the bar shows only while none of them is on screen. */
export const BOOK_CTA_ATTR = "data-book-cta";

/**
 * Phones only (below `md`, where the header's Book now sits in the menu): a "Book your chair" bar fixed to the
 * bottom of the screen, with a call button, so there is always a way to book or ask in view.
 */
export default function StickyBookBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const ctas = document.querySelectorAll(`[${BOOK_CTA_ATTR}]`);
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setShow(visible.size === 0);
    });
    ctas.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Room at the end of the page so the bar never covers the footer. */}
      <div aria-hidden className="h-24 md:hidden" />
      <div
        inert={!show}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 motion-reduce:transition-none md:hidden ${
          show ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex gap-3">
          <Link to="/book" className="flex-1 rounded-full bg-accent px-7 py-3.5 text-center text-sm font-medium text-white cta-hover">
            Book your chair
          </Link>
          <a
            href={phoneHref}
            aria-label={`Call ${salon.phone}`}
            className="flex w-12 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
              <path d="M5 3h3.5l2 5-2.5 1.5a11 11 0 0 0 6.5 6.5L16 13.5l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
            </svg>
          </a>
        </div>
      </div>
    </>
  );
}
