import { catalog as menu, type Stylist } from "@salon/booking";
import { provider } from "../booking/provider";
import { Avatar } from "../booking/ui";
import { useAsync } from "../booking/useAsync";

/**
 * Meet the team: each stylist's photo, name and role. Photos are added in the booking system (by the stylist on My
 * profile, or by the salon on their page) and come with its catalogue; until it has loaded, or without one, the
 * site's own list shows their initials.
 */
export default function Team() {
  const { data } = useAsync(() => provider.getCatalog(), []);
  const stylists: Stylist[] = data?.stylists.length ? data.stylists : menu.stylists;

  return (
    <section id="team" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">Our team</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">Meet the team</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Experienced stylists, colourists and barbers for men, women and children. Choose your favourite when you
            book, or let us find whoever is free.
          </p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {stylists.map((s, i) => (
            <li key={s.id} className="flex flex-col items-center text-center">
              <Avatar stylist={s} index={i} size="xl" />
              <h3 className="mt-4 font-serif text-xl">{s.name}</h3>
              <p className="mt-1 text-sm text-muted">{s.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
