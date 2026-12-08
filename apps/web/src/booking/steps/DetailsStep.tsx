import { useState, type FormEvent } from "react";
import { CodeError, formatPrice, type BookingPreference, type Customer, type CustomerSession, type MarketingChannel, type MarketingPrompt, type Offer } from "@salon/booking";
import { customerAuth } from "../provider";
import { Link } from "../../router";
import { Notice, Spinner } from "../ui";
import { cancellationRule } from "../policy";
import { MarketingBoxes } from "../marketing";

export type CustomerErrors = Partial<Record<keyof Customer, string>>;

export const DETAILS_FORM_ID = "booking-details";

export function validateCustomer(c: Customer): CustomerErrors {
  const e: CustomerErrors = {};
  if (!c.name.trim()) e.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(c.email.trim())) e.email = "Please enter a valid email address.";
  if (c.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a valid phone number.";
  return e;
}

interface Props {
  value: Customer;
  errors: CustomerErrors;
  onChange: (value: Customer) => void;
  onSubmit: () => void;
  /** Amounts in pounds when part of the price is paid online. */
  deposit?: { now: number; atSalon: number; agreed?: boolean };
  /**
   * Signed in with prepaid credit covering at least the deposit (pounds): what they have, what it would pay (the whole
   * price, or all of it they have) and what would be left for the salon, and whether it pays.
   */
  credit?: { available: number; amount: number; atSalon: number; use: boolean; onUse: (use: boolean) => void };
  /** Paying from credit was refused (it no longer covers the deposit). */
  creditError?: string;
  /** A signed-in customer books in the email they proved, so it can't be changed here. */
  signedInEmail?: string;
  /** Signed in and known: the booking is under their own name (changed on their account page, not here). */
  accountName?: string;
  /** Not signed in, where sign-in is offered: confirming the typed email here signs them in. */
  onSignedIn?: (s: CustomerSession) => void;
  /** The salon's free cancellation window, in hours. */
  cancellationHours?: number;
  /** Offers the customer can claim for this visit, and which they have ticked. */
  offers?: Offer[];
  /** Offers they could claim for this visit on another day or at another time. */
  otherTimeOffers?: Offer[];
  onChangeTime?: () => void;
  claimed?: string[];
  onClaim?: (offerId: string, on: boolean) => void;
  /** Free choices ("No Chat Cut") and which are ticked. */
  preferences?: BookingPreference[];
  chosenPreferences?: string[];
  onPreference?: (id: string, on: boolean) => void;
  /** Signed in: keep the ticked ones for next time. */
  rememberPreferences?: boolean;
  onRememberPreferences?: (on: boolean) => void;
  /** "Keep in touch": the salon's marketing question, and the boxes as they are now. */
  marketing?: MarketingPrompt;
  marketingChecked?: Partial<Record<MarketingChannel, boolean>>;
  onMarketing?: (channel: MarketingChannel, on: boolean) => void;
}

const inputClass =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-base outline-none sm:text-sm transition-colors focus:border-accent aria-[invalid=true]:border-red-400 read-only:bg-stone-50 read-only:text-muted";

const FIELDS = [
  { key: "name", label: "Full name", type: "text", autoComplete: "name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email" },
  { key: "phone", label: "Mobile number", type: "tel", autoComplete: "tel" },
] as const;

export default function DetailsStep({
  value,
  errors,
  onChange,
  onSubmit,
  deposit,
  credit,
  creditError,
  signedInEmail,
  accountName,
  onSignedIn,
  cancellationHours,
  offers = [],
  otherTimeOffers = [],
  onChangeTime,
  claimed = [],
  onClaim,
  preferences = [],
  chosenPreferences = [],
  onPreference,
  rememberPreferences,
  onRememberPreferences,
  marketing,
  marketingChecked = {},
  onMarketing,
}: Props) {
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form id={DETAILS_FORM_ID} noValidate onSubmit={submit} className="max-w-lg space-y-5">
      {FIELDS.map((f) => (
        <div key={f.key}>
          <label htmlFor={`customer-${f.key}`} className="text-sm font-medium">
            {f.label}
          </label>
          <input
            id={`customer-${f.key}`}
            name={f.key}
            type={f.type}
            autoComplete={f.autoComplete}
            value={value[f.key]}
            onChange={(e) => onChange({ ...value, [f.key]: e.target.value })}
            readOnly={(f.key === "email" && !!signedInEmail) || (f.key === "name" && !!accountName)}
            aria-invalid={errors[f.key] ? true : undefined}
            aria-describedby={errors[f.key] ? `customer-${f.key}-error` : undefined}
            className={inputClass}
          />
          {f.key === "email" && signedInEmail && <p className="mt-1 text-xs text-muted">You're signed in with this email.</p>}
          {f.key === "name" && accountName && (
            <p className="mt-1 text-xs text-muted">
              <Link to="/account" className="underline underline-offset-2 hover:text-ink">
                Manage your account
              </Link>
            </p>
          )}
          {f.key === "email" && !signedInEmail && onSignedIn && customerAuth && <ConfirmEmail email={value.email} onSignedIn={onSignedIn} />}
          {errors[f.key] && (
            <p id={`customer-${f.key}-error`} className="mt-1 text-xs text-red-600">
              {errors[f.key]}
            </p>
          )}
        </div>
      ))}
      <div>
        <label htmlFor="customer-notes" className="text-sm font-medium">
          Notes <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="customer-notes"
          name="notes"
          rows={3}
          value={value.notes ?? ""}
          onChange={(e) => onChange({ ...value, notes: e.target.value })}
          placeholder="Anything we should know: hair history, allergies, access needs…"
          className={inputClass}
        />
      </div>
      {preferences.length > 0 && onPreference && (
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">
            Your preferences <span className="font-normal text-muted">(optional)</span>
          </legend>
          {preferences.map((p) => (
            <label key={p.id} className="flex items-start gap-3 rounded-xl border border-line px-4 py-3 text-sm">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 accent-[var(--color-accent)]"
                checked={chosenPreferences.includes(p.id)}
                onChange={(e) => onPreference(p.id, e.target.checked)}
              />
              <span>
                <span className="font-medium">{p.label}</span>
                {p.description && <span className="block text-xs text-muted">{p.description}</span>}
              </span>
            </label>
          ))}
          {onRememberPreferences && (
            <label className="flex items-center gap-2 text-xs text-muted">
              <input type="checkbox" className="h-3.5 w-3.5 accent-[var(--color-accent)]" checked={!!rememberPreferences} onChange={(e) => onRememberPreferences(e.target.checked)} />
              Remember my preferences for future bookings
            </label>
          )}
        </fieldset>
      )}
      {offers.length > 0 && onClaim && (
        <div className="space-y-2">
          {offers.map((o) => (
            <label key={o.id} className="flex items-start gap-3 rounded-xl border border-accent px-4 py-3 text-sm">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 accent-[var(--color-accent)]"
                checked={claimed.includes(o.id)}
                onChange={(e) => onClaim(o.id, e.target.checked)}
              />
              <span>
                <span className="font-medium">{o.claim!.label}</span>
                {o.description ? ` · ${o.description}` : ` · ${o.name}`}
                <span className="block text-xs text-muted">{o.claim!.check}.</span>
              </span>
            </label>
          ))}
        </div>
      )}
      {onChangeTime &&
        otherTimeOffers.map((o) => (
          <p key={o.id} className="rounded-xl border border-line px-4 py-3 text-sm text-muted">
            <span className="font-medium text-ink">{o.name}:</span> {o.description ? `${o.description} ` : ""}
            Not available at the time you've chosen.{" "}
            <button type="button" onClick={onChangeTime} className="underline underline-offset-2 hover:text-ink">
              Change date or time
            </button>
          </p>
        ))}
      {marketing && onMarketing && <MarketingBoxes prompt={marketing} checked={marketingChecked} onChange={onMarketing} />}
      {credit && (
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">How would you like to pay?</legend>
          {[
            {
              use: true,
              label: "From my You Unlimited credit",
              note: `${formatPrice(credit.amount)} from your ${formatPrice(credit.available)} credit. Your booking is confirmed straight away.${credit.atSalon > 0 ? ` The remaining ${formatPrice(credit.atSalon)} is paid in the salon.` : ""}`,
            },
            deposit
              ? { use: false, label: "By card", note: `A ${formatPrice(deposit.now)} deposit on the next step, the rest in the salon.` }
              : { use: false, label: "In the salon", note: "Nothing to pay now." },
          ].map((o) => (
            <label key={String(o.use)} className="flex items-start gap-3 rounded-xl border border-line px-4 py-3 text-sm has-[:checked]:border-accent">
              <input type="radio" name="pay-with" className="mt-0.5 h-4 w-4 accent-[var(--color-accent)]" checked={credit.use === o.use} onChange={() => credit.onUse(o.use)} />
              <span>
                <span className="font-medium">{o.label}</span>
                <span className="block text-xs text-muted">{o.note}</span>
              </span>
            </label>
          ))}
        </fieldset>
      )}
      {creditError && <Notice tone="error">{creditError}</Notice>}
      <p className="text-xs text-muted">
        {credit?.use
          ? `${formatPrice(credit.amount)} comes from your You Unlimited credit when you confirm.${credit.atSalon > 0 ? ` The remaining ${formatPrice(credit.atSalon)} is paid in the salon.` : ""} We'll email your confirmation.`
          : deposit?.agreed
          ? `A ${formatPrice(deposit.now)} deposit is paid online on the next step to secure your appointment. It counts towards the price we agree with you in the salon${deposit.atSalon > 0 ? `, and the remaining ${formatPrice(deposit.atSalon)} for your other services is paid in the salon too` : ""}. We'll email your confirmation.`
          : deposit
          ? `A ${formatPrice(deposit.now)} deposit is paid online on the next step to secure your appointment. The remaining ${formatPrice(deposit.atSalon)} is paid in the salon. We'll email your confirmation.`
          : "No payment is taken online. We'll email your confirmation."}{" "}
        {cancellationHours ? `${cancellationRule(cancellationHours, !!deposit || !!credit?.use)} ` : ""}
        <a href="/terms" target="_blank" rel="noreferrer" className="underline underline-offset-2">
          Booking terms
        </a>
        {" · "}
        <a href="/privacy" target="_blank" rel="noreferrer" className="underline underline-offset-2">
          How we use your details
        </a>
        .
      </p>
    </form>
  );
}

const linkClass = "underline underline-offset-2 hover:text-ink";

/**
 * "Got a membership or been with us before? Confirm this email": signs them in with a code sent to the email
 * they typed, without leaving the form, so their membership visits and details apply. The same offer for
 * everyone: it never reveals whether an email belongs to a member.
 */
function ConfirmEmail({ email, onSignedIn }: { email: string; onSignedIn: (s: CustomerSession) => void }) {
  const [phase, setPhase] = useState<"offer" | "code">("offer");
  const [sentTo, setSentTo] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const auth = customerAuth!;
  const valid = /^\S+@\S+\.\S+$/.test(email.trim());

  const run = async (work: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await work();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  const send = () =>
    run(async () => {
      if (!valid) throw new Error("Please enter your email address above first.");
      await auth.sendCode(email.trim());
      setSentTo(email.trim());
      setCode("");
      setNote(null);
      setPhase("code");
    });
  const verify = () =>
    run(async () => {
      try {
        const result = await auth.verifyCode(code);
        if (result === "code_sent") {
          setCode("");
          setNote("Thanks, your email is confirmed. We've sent one more code to sign you in.");
        } else onSignedIn(result);
      } catch (err) {
        if (err instanceof CodeError) setCode("");
        throw err;
      }
    });

  // The email changed after the code was sent: start again.
  if (phase === "code" && sentTo !== email.trim()) setPhase("offer");

  const offer = phase === "offer" || sentTo !== email.trim();

  return (
    <div className="mt-2 text-xs text-muted">
      {offer ? (
        <p>
          Been with us before?{" "}
          {valid ? (
            <button type="button" className={linkClass} disabled={busy} onClick={() => void send()}>
              {busy ? "Sending a code…" : "Confirm this email"}
            </button>
          ) : (
            // Nothing to confirm until they've typed an email: the same words, not yet a link.
            "Enter and confirm your email"
          )}{" "}
          to fill in your details and use any prepaid visits.
        </p>
      ) : (
        <div className="space-y-2 rounded-xl border border-line p-3">
          <p role="status">{note ?? `We've sent a 6-digit code to ${sentTo}. It may take a minute to arrive.`}</p>
          <div className="flex flex-wrap items-center gap-2">
            <input
              aria-label="Code"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={8}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => {
                // Inside the booking form: Enter confirms the code, not the booking.
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (code.replace(/\D/g, "").length >= 6) void verify();
                }
              }}
              className="w-32 rounded-lg border border-line px-3 py-2 text-sm tracking-widest outline-none focus:border-accent"
              autoFocus
            />
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-medium text-white cta-hover disabled:opacity-50"
              disabled={busy || code.replace(/\D/g, "").length < 6}
              onClick={() => void verify()}
            >
              {busy && <Spinner />} Confirm
            </button>
            <button type="button" className={linkClass} onClick={() => void send()} disabled={busy}>
              Resend
            </button>
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-1 text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
