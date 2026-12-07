import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

const EVENT = "app:navigate";

const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(EVENT, cb);
  };
};

const snapshot = () => window.location.pathname + window.location.search;

/** Current path + query string; re-renders on navigation. */
export function useLocation() {
  const href = useSyncExternalStore(subscribe, snapshot);
  const url = new URL(href, window.location.origin);
  return { pathname: url.pathname, search: url.searchParams };
}

/**
 * Jumps to the top of a new page. Instant, overriding the CSS `scroll-behavior: smooth` (meant for in-page
 * anchors): a smooth scroll from far down gets cut short when the next page renders.
 */
export function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

/**
 * After navigating: to the section a "#id" link names, once the new page has rendered it (giving up after about a
 * second), else to the top.
 */
function scrollToTarget(to: string) {
  const id = to.split("#")[1];
  if (!id) return scrollToTop();
  scrollToTop();
  let tries = 0;
  const find = () => {
    const el = document.getElementById(decodeURIComponent(id));
    if (el) el.scrollIntoView({ behavior: "instant" });
    else if (++tries < 60) requestAnimationFrame(find);
  };
  requestAnimationFrame(find);
}

export function navigate(to: string, { replace = false }: { replace?: boolean } = {}) {
  if (to === snapshot()) return;
  window.history[replace ? "replaceState" : "pushState"](null, "", to);
  window.dispatchEvent(new Event(EVENT));
}

/** In-app link: plain <a> that navigates client-side (modifier-clicks still open new tabs). */
export function Link({ to, onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const [path, id] = to.split("#");
    // A section of the page already open: glide there, as a plain in-page anchor would.
    if (id && (path || "/") === window.location.pathname) {
      window.history.pushState(null, "", to);
      document.getElementById(decodeURIComponent(id))?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate(to);
    scrollToTarget(to);
  };
  return <a href={to} onClick={handle} {...props} />;
}
