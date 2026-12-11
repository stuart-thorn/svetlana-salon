import { useEffect, useRef, useState } from "react";
import estateMap from "../assets/canary-wharf-map.webp";
import { googleMapsHref, mapLinks, hoursNote, openingHours, phoneHref, salon } from "../data/content";

export default function Contact() {
  // The pin pulses three times, starting once the map is on screen (the section is far down the page).
  const mapRef = useRef<HTMLElement>(null);
  const [mapSeen, setMapSeen] = useState(false);
  useEffect(() => {
    const el = mapRef.current;
    if (!el || mapSeen) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mapSeen]);

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">Visit us in Canary Wharf</h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <h3 className="text-sm font-medium uppercase tracking-widest text-muted">Address</h3>
              <address className="mt-3 not-italic leading-relaxed">
                {salon.name}
                {salon.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-3 text-sm leading-relaxed text-muted">{salon.directions}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{salon.access}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium uppercase tracking-widest text-muted">Get in touch</h3>
              <p className="mt-3 leading-relaxed">
                <a href={phoneHref} className="block hover:text-accent">
                  {salon.phone}
                </a>
                <a href={`mailto:${salon.email}`} className="block break-all hover:text-accent">
                  {salon.email}
                </a>
                {salon.instagram && (
                  <a href={salon.instagram} className="block hover:text-accent" target="_blank" rel="noreferrer">
                    Instagram @ng_canarywharf
                  </a>
                )}
              </p>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-sm font-medium uppercase tracking-widest text-muted">Opening hours</h3>
              <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
                {openingHours.map((o) => (
                  <div key={o.day} className="flex justify-between py-2.5">
                    <dt>{o.day}</dt>
                    <dd className={o.hours === "Closed" ? "text-muted" : "font-medium"}>{o.hours}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-muted">{hoursNote}</p>
            </div>
          </div>

          <div>
            <figure ref={mapRef} className="relative overflow-hidden rounded-2xl border border-line">
              <a href={googleMapsHref} target="_blank" rel="noreferrer" aria-label="Open N&G in Google Maps">
                <img
                  src={estateMap}
                  alt="Canary Wharf estate map, with N&G marked in Jubilee Park above Jubilee Place"
                  width={1180}
                  height={680}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </a>
              {/* Where the park paths meet, measured on the cropped map image. */}
              <div className="pointer-events-none absolute" style={{ left: "49.7%", top: "74.7%" }} aria-hidden>
                {mapSeen && (
                  <span className="absolute -left-2.5 -top-1.5 h-5 w-5 rounded-full bg-[#E11D2E]/40 motion-safe:animate-[ping_1s_cubic-bezier(0,0,0.2,1)_3_forwards]" />
                )}
                <span className="absolute -left-1.5 -top-0.5 h-3 w-6 rounded-[50%] bg-black/25 blur-[2px]" />
                <svg
                  viewBox="0 0 24 34"
                  className="absolute -top-9 -left-[13px] h-9 w-[26px] drop-shadow-md"
                >
                  <path
                    d="M12 33C12 33 1 19.5 1 12a11 11 0 0 1 22 0c0 7.5-11 21-11 21z"
                    fill="#E11D2E"
                    stroke="#fff"
                    strokeWidth="1.5"
                  />
                  <circle cx="12" cy="12" r="4.2" fill="#fff" />
                </svg>
                <span className="absolute -top-8 left-4 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-xs font-medium text-ink shadow-md">
                  N&amp;G
                </span>
              </div>
            </figure>

            <h3 className="mt-6 text-sm font-medium uppercase tracking-widest text-muted">Open in</h3>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {mapLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="whitespace-nowrap rounded-full border border-ink/20 bg-white px-2 py-2.5 text-center text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              The pin marks the Jubilee Park entrance; Jubilee Place is directly below.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
