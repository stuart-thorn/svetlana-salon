import { useEffect, useState, type FormEvent } from "react";
import { formatPrice, type AccountVisit, type BookingPreference, type CreditSummary, type CustomerProfile } from "@salon/booking";
import { Link } from "../router";
import { salon } from "../data/content";
import { useCustomer } from "./customer";
import { CustomerSignIn } from "./CustomerSignIn";
import { visitsText } from "./memberships";
import { provider } from "./provider";
import { Notice, Spinner, formatLongDate } from "./ui";
import { useAsync } from "./useAsync";
import { MarketingBoxes, useMarketingBoxes } from "./marketing";
import { usePageTitle } from "../usePageTitle";

const input = "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-base outline-none transition-colors focus:border-accent sm:text-sm";
const button = "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white cta-hover disabled:opacity-60";
const heading = "text-xs font-medium tracking-[0.2em] text-muted uppercase";

/**
 * /account: the signed-in customer's own page. Their details (name and phone; the email is how they sign in),
 * the booking preferences they keep ("No Chat Cut", ticked for them when they book), their You Unlimited credit,
 * memberships with visits left (only for those who hold one), bookings to come and recent visits.
 */
export default function AccountPage() {
  usePageTitle("My account");
  const { state, signedIn, signOut } = useCustomer();
  const { data: catalog } = useAsync(() => provider.getCatalog(), []);
  const [profile, setProfile] = useState<CustomerProfile | undefined>(undefined);
  useEffect(() => {
    if (state.status === "signed_in") setProfile(state.profile);
    else setProfile(undefined);
  }, [state]);

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="font-serif text-lg">
            {salon.name}
          </Link>
          <Link to="/book" className="text-sm text-muted hover:text-ink">
            Book an appointment
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-lg px-4 py-10 sm:px-6">
        <h1 className="font-serif text-3xl">My account</h1>
        {state.status === "off" ? (
          <div className="mt-6">
            <Notice>Accounts aren't available right now.</Notice>
          </div>
        ) : state.status !== "signed_in" ? (
          <div className="mt-6">
            <p className="mb-4 text-muted">Sign in with your email to see your bookings and credit and update your details.</p>
            <CustomerSignIn state={state} onSignedIn={signedIn} onSignOut={signOut} startOpen />
          </div>
        ) : !profile ? (
          <p className="mt-6 flex items-center gap-2 text-muted">
            <Spinner /> Loading…
          </p>
        ) : (
          <div className="mt-8 space-y-10">
            <Details profile={profile} onSaved={setProfile} onSignOut={signOut} />
            {(catalog?.bookingPreferences?.length ?? 0) > 0 && provider.updateCustomerProfile && (
              <Preferences key={(profile.customer?.preferenceIds ?? []).join()} profile={profile} offered={catalog!.bookingPreferences!} onSaved={setProfile} />
            )}
            {profile.marketing && provider.updateCustomerProfile && (
              <MarketingPreferences key={profile.marketing.channels.map((c) => `${c.channel}:${c.checked}`).join()} profile={profile} onSaved={setProfile} />
            )}
            <Credit credit={profile.credit} />
            {(profile.memberships?.length ?? 0) > 0 && <Memberships profile={profile} />}
            <Visits title="Coming up" visits={profile.upcoming} empty="Nothing booked." manage />
            <Visits title="Recent visits" visits={profile.recent} />
          </div>
        )}
      </main>
    </div>
  );
}

function Details({ profile, onSaved, onSignOut }: { profile: CustomerProfile; onSaved: (p: CustomerProfile) => void; onSignOut: () => void }) {
  const c = profile.customer;
  const [firstName, setFirstName] = useState(c?.firstName ?? c?.name.split(" ")[0] ?? "");
  const [lastName, setLastName] = useState(c?.lastName ?? c?.name.split(" ").slice(1).join(" ") ?? "");
  const [phone, setPhone] = useState(c?.phone ?? "");
  // Asked only where the salon asks about marketing: it's for a birthday message.
  const askBirthday = !!profile.marketing;
  const [birthday, setBirthday] = useState(c?.birthday ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const changed =
    firstName !== (c?.firstName ?? "") || lastName !== (c?.lastName ?? "") || phone !== (c?.phone ?? "") || (askBirthday && birthday !== (c?.birthday ?? ""));

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!provider.updateCustomerProfile) return;
    if (!firstName.trim() && !lastName.trim()) return setError("Please enter your name.");
    setBusy(true);
    setError(null);
    setSaved(false);
    try {
      onSaved(
        await provider.updateCustomerProfile({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          phone: phone.trim(),
          ...(askBirthday && { birthday }),
        }),
      );
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your details weren't saved. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section>
      <h2 className={heading}>Your details</h2>
      <form onSubmit={save} className="mt-3 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm">
            First name
            <input className={input} value={firstName} onChange={(e) => setFirstName(e.target.value)} autoComplete="given-name" />
          </label>
          <label className="block text-sm">
            Last name
            <input className={input} value={lastName} onChange={(e) => setLastName(e.target.value)} autoComplete="family-name" />
          </label>
        </div>
        <label className="block text-sm">
          Mobile number
          <input className={input} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" />
        </label>
        {askBirthday && <Birthday value={birthday} onChange={setBirthday} />}
        <div className="text-sm">
          Email
          <p className="mt-1.5 text-muted">
            {profile.email}{" "}
            <button type="button" className="underline underline-offset-2 hover:text-ink" onClick={onSignOut}>
              Sign out
            </button>
          </p>
        </div>
        {error && <Notice tone="error">{error}</Notice>}
        <div className="flex items-center gap-3">
          <button type="submit" className={button} disabled={busy || !changed}>
            {busy && <Spinner />} Save
          </button>
          {saved && !changed && <span className="text-sm text-muted">Saved.</span>}
        </div>
      </form>
    </section>
  );
}

/** The booking preferences they keep: ticked for them each time they book (they can still change them then). */
function Preferences({ profile, offered, onSaved }: { profile: CustomerProfile; offered: BookingPreference[]; onSaved: (p: CustomerProfile) => void }) {
  const saved = (profile.customer?.preferenceIds ?? []).filter((id) => offered.some((p) => p.id === id));
  const [ids, setIds] = useState<string[]>(saved);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const changed = ids.length !== saved.length || ids.some((id) => !saved.includes(id));

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!provider.updateCustomerProfile) return;
    setBusy(true);
    setError(null);
    try {
      onSaved(await provider.updateCustomerProfile({ preferenceIds: ids }));
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your preferences weren't saved. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section>
      <h2 className={heading}>Booking preferences</h2>
      <p className="mt-2 text-sm text-muted">Ticked for you each time you book.</p>
      <form onSubmit={save} className="mt-3 space-y-3">
        {offered.map((p) => (
          <label key={p.id} className="flex items-start gap-3 rounded-xl border border-line px-4 py-3 text-sm">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 accent-[var(--color-accent)]"
              checked={ids.includes(p.id)}
              onChange={(e) => {
                setDone(false);
                setIds((xs) => (e.target.checked ? [...xs, p.id] : xs.filter((x) => x !== p.id)));
              }}
            />
            <span>
              <span className="font-medium">{p.label}</span>
              {p.description && <span className="block text-xs text-muted">{p.description}</span>}
            </span>
          </label>
        ))}
        {error && <Notice tone="error">{error}</Notice>}
        <div className="flex items-center gap-3">
          <button type="submit" className={button} disabled={busy || !changed}>
            {busy && <Spinner />} Save
          </button>
          {done && !changed && <span className="text-sm text-muted">Saved.</span>}
        </div>
      </form>
    </section>
  );
}

/**
 * Whether they'd like to hear from the salon, per channel: the same question as when booking, with their own answer.
 * Messages about their bookings aren't affected, and the page says so.
 */
function MarketingPreferences({ profile, onSaved }: { profile: CustomerProfile; onSaved: (p: CustomerProfile) => void }) {
  const boxes = useMarketingBoxes(profile.marketing!.prompt, profile.marketing!.channels);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!provider.updateCustomerProfile) return;
    setBusy(true);
    setError(null);
    try {
      onSaved(await provider.updateCustomerProfile({ marketing: boxes.choices() }));
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your choices weren't saved. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section>
      <h2 className={heading}>Marketing preferences</h2>
      <form onSubmit={save} className="mt-3 space-y-3">
        <MarketingBoxes
          prompt={boxes.prompt!}
          checked={boxes.checked}
          onChange={(c, on) => {
            setDone(false);
            boxes.set(c, on);
          }}
          heading={false}
        />
        <p className="text-xs text-muted">This doesn't affect messages about your bookings, such as confirmations and reminders.</p>
        {error && <Notice tone="error">{error}</Notice>}
        <div className="flex items-center gap-3">
          <button type="submit" className={button} disabled={busy || !boxes.changed}>
            {busy && <Spinner />} Save
          </button>
          {done && !boxes.changed && <span className="text-sm text-muted">Saved.</span>}
        </div>
      </form>
    </section>
  );
}

/** Their prepaid credit (You Unlimited): what they can spend and each top-up with its expiry. */
function Credit({ credit }: { credit?: CreditSummary }) {
  if (!credit)
    return (
      <section>
        <h2 className={heading}>You Unlimited credit</h2>
        <p className="mt-3 text-sm text-muted">
          None yet.{" "}
          <Link to="/buy?from=account" className="underline underline-offset-2 hover:text-ink">
            Top up
          </Link>
        </p>
      </section>
    );
  return (
    <section>
      <h2 className={heading}>You Unlimited credit</h2>
      <div className="mt-3 rounded-2xl border border-line p-5">
        <p>
          <span className="font-serif text-2xl">{formatPrice(credit.available)}</span> <span className="text-sm text-muted">to spend</span>
        </p>
        {credit.amounts.length > 1 || credit.amounts.some((a) => a.validTo) ? (
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {credit.amounts.map((a, i) => (
              <li key={i} className="flex justify-between gap-4">
                <span>{a.name}</span>
                <span>
                  {formatPrice(a.left)}
                  {a.validTo ? `, until ${formatLongDate(a.validTo)}` : ""}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-3 text-xs text-muted">
          When you book online, you can pay for your appointment from your credit. In the salon, tell us when you pay and we'll take it from your credit.
        </p>
      </div>
    </section>
  );
}

function Memberships({ profile }: { profile: CustomerProfile }) {
  const memberships = profile.memberships ?? [];
  return (
    <section>
      <h2 className={heading}>Memberships and packages</h2>
      {memberships.length === 0 ? (
        <p className="mt-3 text-sm text-muted">
          None yet.{" "}
          <Link to="/buy?from=account" className="underline underline-offset-2 hover:text-ink">
            See memberships and packages
          </Link>
        </p>
      ) : (
        <ul className="mt-3 space-y-3">
          {memberships.map((m) => (
            <li key={m.id} className="rounded-2xl border border-line p-5">
              <p className="font-medium">{m.name}</p>
              <p className="mt-1 text-sm text-muted">
                {m.current ? "Active" : `Starts ${formatLongDate(m.validFrom)}`}
                {m.validTo ? `, until ${formatLongDate(m.validTo)}` : ", no expiry"}
              </p>
              {m.allowances.length > 0 && <p className="mt-2 text-sm">{visitsText(m)}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Visits({ title, visits = [], empty, manage = false }: { title: string; visits?: AccountVisit[]; empty?: string; manage?: boolean }) {
  if (visits.length === 0 && !empty) return null;
  return (
    <section>
      <h2 className={heading}>{title}</h2>
      {visits.length === 0 ? (
        <p className="mt-3 text-sm text-muted">{empty}</p>
      ) : (
        <ul className="mt-3 divide-y divide-line border-y border-line text-sm">
          {visits.map((v, i) => (
            <li key={v.reference ?? `${v.date}-${i}`} className="flex justify-between gap-4 py-3">
              <span>
                <span className="font-medium">{formatLongDate(v.date)}</span>
                {v.time && <span className="text-muted"> {v.time}</span>}
                <span className="block text-muted">
                  {v.services.join(", ")}
                  {v.stylistName && ` with ${v.stylistName}`}
                </span>
              </span>
              {v.reference && (
                <span className="flex shrink-0 flex-col items-end gap-1 text-xs text-muted">
                  {v.reference}
                  {manage && (
                    <Link to={`/manage?ref=${encodeURIComponent(v.reference)}`} className="text-sm text-ink underline underline-offset-2 hover:text-accent">
                      Change or cancel
                    </Link>
                  )}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Day and month of birth (no year), optional: for a birthday message if they've said yes to hearing from the salon. */
function Birthday({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [month, day] = value ? value.split("-") : ["", ""];
  const set = (m: string, d: string) => onChange(m || d ? `${m || "01"}-${d || "01"}` : "");
  return (
    <fieldset className="text-sm">
      <legend>
        Birthday <span className="text-muted">(optional)</span>
      </legend>
      <div className="mt-1.5 flex gap-3">
        <select aria-label="Day" className={input} value={day} onChange={(e) => set(month!, e.target.value)}>
          <option value="">Day</option>
          {Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0")).map((d) => (
            <option key={d} value={d}>
              {Number(d)}
            </option>
          ))}
        </select>
        <select aria-label="Month" className={input} value={month} onChange={(e) => set(e.target.value, day!)}>
          <option value="">Month</option>
          {MONTHS.map((m, i) => (
            <option key={m} value={String(i + 1).padStart(2, "0")}>
              {m}
            </option>
          ))}
        </select>
      </div>
      <p className="mt-1 text-xs text-muted">Just the day: we'd like to wish you a happy birthday, if you've said yes to hearing from us.</p>
    </fieldset>
  );
}
