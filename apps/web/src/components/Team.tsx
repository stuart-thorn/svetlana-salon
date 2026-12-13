import { catalog as menu, type Stylist } from "@salon/booking";
import { isPrelaunch } from "../data/content";
import { provider } from "../booking/provider";
import { Avatar } from "../booking/ui";
import { useAsync } from "../booking/useAsync";
import { Link } from "../router";

/**
 * The Floor (the consultant's section 4, 7 Dec 2026): each stylist's photo, name and title, and a button to book
 * them (photos hidden for now: `showTeamPhotos`). Photos are added in the booking system (by the stylist on My profile, or by the salon on their page) and
 * come with its catalogue; until it has loaded, or without one, the site's own list shows their initials.
 */
export default function Team() {
  const { data } = useAsync(() => provider.getCatalog(), []);
  const stylists: Stylist[] = data?.stylists.length ? data.stylists : menu.stylists;

  return (
    <section id="team" className="bg-stone-50/60 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="eyebrow">The floor</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">Seasoned hands for boundless momentum</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Svetlana, alongside returning Jubilee Place favourites Viktoria, Ines, Anca and Alex, brings decades of
            combined technical mastery and calm, unhurried focus to every appointment. Book your regular stylist
            directly or grab the next open chair. Either way, you leave looking sharp and feeling unstoppable.
          </p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {stylists.map((s, i) => (
            <li key={s.id} className="flex flex-col items-center text-center">
              <Avatar stylist={s} index={i} size="xl" />
              <h3 className="mt-4 font-serif text-xl">{s.name}</h3>
              <p className="mt-1 text-sm text-muted">{s.role}</p>
              {!isPrelaunch && (
                <Link
                  to={`/book?professional=${encodeURIComponent(s.id)}`}
                  aria-label={`Book chair with ${s.name}`}
                  className="mt-4 rounded-full border border-ink/20 px-5 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  Book chair
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
