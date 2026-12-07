import type { ReactNode } from "react";
import hairWash from "../assets/hair-wash.jpg";
import scissorCut from "../assets/scissor-cut.jpg";

const icon = (path: ReactNode) => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="text-accent">
    {path}
  </svg>
);

/** The consultant's four pillars (7 Dec 2026), without children's copy (client, 7 Dec 2026). */
const pillars = [
  {
    title: "Precision men's grooming",
    text: "Razor-sharp skin fades, classic scissor work, beard sculpting and natural grey blending, timed to fit a busy schedule.",
    icon: icon(
      <>
        <rect x="6" y="4" width="9" height="22" rx="3" />
        <path d="M8 4v-1M10.5 4v-1M13 4v-1M10.5 12v6" />
        <path d="M21 4v24M21 8h5M21 12h5M21 16h5M21 20h5" />
      </>,
    ),
  },
  {
    title: "Women's cut, colour & blow-dries",
    text: "Dimensional balayage, technical highlights, Nanoplasty smoothing and 90s power blowouts built to hold all week.",
    icon: icon(
      <>
        <path d="M4 10a6 6 0 0 1 6-6h10v12H10a6 6 0 0 1-6-6Z" />
        <path d="M20 7h6M20 13h6M13 16l3 12h-4" />
      </>,
    ),
  },
  {
    title: "Modern technique, tailored fit",
    text: "From razor cuts to texturising to restyles: bring a reference photo or your daily routine, and we'll shape the cut around you.",
    icon: icon(
      <>
        <circle cx="9" cy="24" r="3.5" />
        <circle cx="23" cy="24" r="3.5" />
        <path d="M11.5 21.5 24 4M20.5 21.5 8 4" />
      </>,
    ),
  },
  {
    title: "Seven-day Wharf flexibility",
    text: "Open from 8am on weekdays, late on Thursdays and Fridays, and all weekend.",
    icon: icon(
      <>
        <rect x="4" y="6" width="20" height="18" rx="2" />
        <path d="M4 11h20M9 4v4M19 4v4" />
        <circle cx="23" cy="23" r="5" fill="white" />
        <path d="M23 20.5V23l1.5 1.5" />
      </>,
    ),
  },
];

/** The Salon (the consultant's section 3, 7 Dec 2026). */
export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <p className="eyebrow">The salon</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">Sharp cuts for undeniable confidence</h2>
            <p className="mt-6 leading-relaxed text-muted">
              Whether you're taking a 30-minute break between meetings, prepping on a Monday for a Friday presentation
              or fitting in a weekend refresh, N&G delivers precision results without the pretentious salon fuss. Just
              book yourself in and we'll take it from there: your consult, your hair, your routine, your undeniable
              finish, every visit.
            </p>
          </div>
          <div className="grid grid-cols-5 gap-4">
            <img
              src={hairWash}
              alt="Stylist washing a client's hair at the basin"
              loading="lazy"
              className="col-span-3 aspect-[4/3] h-full w-full rounded-2xl object-cover"
            />
            <img
              src={scissorCut}
              alt="Barber cutting a client's hair with scissors and comb"
              loading="lazy"
              className="col-span-2 aspect-[3/4] h-full w-full rounded-2xl object-cover"
            />
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <li key={p.title} className="rounded-2xl border border-line p-6">
              {p.icon}
              <h3 className="mt-4 font-serif text-xl leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
