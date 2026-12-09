import { useEffect, useState } from "react";
import {
  BookingExpiredError,
  InsufficientCreditError,
  PaymentsUnavailableError,
  PrerequisiteMissingError,
  SlotUnavailableError,
  claimableOffers,
  depositFor,
  offerSavings,
  offersAtOtherTimes,
  withOfferPrices,
  preferencesFor,
  servicesById,
  totals,
  withMembershipVisits,
  type BookingConfirmation,
  type Customer,
  type Offer,
} from "@salon/booking";
import { Link, navigate, scrollToTop, useLocation } from "../router";
import { CartBar, CartPanel, type CartAction, type Deposit } from "./Cart";
import Confirmation from "./Confirmation";
import { useCustomer } from "./customer";
import { CustomerSignIn } from "./CustomerSignIn";
import Payment from "./Payment";
import { useMarketingBoxes } from "./marketing";
import { salon } from "../data/content";
import { isDemo, isTestMode, provider } from "./provider";
import { FAMILY, STEPS, STEP_LABELS, STEP_TITLES, furthestStep, isStep, stepIndex, stylistIdOrNull, useDraft, type Step } from "./state";
import AudienceStep from "./steps/AudienceStep";
import DateStep from "./steps/DateStep";
import DetailsStep, { DETAILS_FORM_ID, validateCustomer, type CustomerErrors } from "./steps/DetailsStep";
import ProfessionalStep from "./steps/ProfessionalStep";
import ServicesStep from "./steps/ServicesStep";
import TimeStep from "./steps/TimeStep";
import { useAsync } from "./useAsync";
import { Chevron, Notice, Spinner } from "./ui";

const emptyCustomer: Customer = { name: "", email: "", phone: "", notes: "" };

export default function BookingPage() {
  const { search } = useLocation();
  const { data: catalog, error: catalogError } = useAsync(() => provider.getCatalog(), []);
  const { draft, chooseStylist, chooseAudience, selectService, setDate, setTime, reset } = useDraft(catalog);
  // "Book chair" on the team section (/book?professional=<id>): that stylist is chosen for them. Read once, since the
  // step redirect rewrites the URL before the catalogue has loaded.
  const [wantedStylist] = useState(() => search.get("professional"));
  useEffect(() => {
    if (wantedStylist && catalog?.stylists.some((s) => s.id === wantedStylist)) chooseStylist(wantedStylist);
  }, [wantedStylist, catalog, chooseStylist]);

  const [customer, setCustomer] = useState<Customer>(emptyCustomer);
  const { state: customerState, signedIn, signOut, refresh: refreshCustomer } = useCustomer();
  const signedInEmail = customerState.status === "signed_in" ? customerState.session.email : undefined;
  const profile = customerState.status === "signed_in" ? customerState.profile : undefined;
  const lastVisit = profile?.customer?.lastVisit;

  // Signed in: the booking is in their (verified) email, and what the salon knows fills the gaps.
  useEffect(() => {
    if (!signedInEmail) return;
    setCustomer((c) => ({
      ...c,
      email: signedInEmail,
      // Known: their own name, always (the email is the buyer's). New: what they type.
      name: profile?.customer?.name || c.name,
      phone: c.phone || profile?.customer?.phone || "",
    }));
  }, [signedInEmail, profile]);
  const [customerErrors, setCustomerErrors] = useState<CustomerErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [creditError, setCreditError] = useState<string | null>(null);
  const [slotError, setSlotError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [claimed, setClaimed] = useState<string[]>([]);
  const [bookedOffers, setBookedOffers] = useState<Offer[]>([]);
  // Booking preferences ("No Chat Cut"): a signed-in customer's own are ticked for them.
  const [preferenceIds, setPreferenceIds] = useState<string[]>([]);
  const [rememberPreferences, setRememberPreferences] = useState(false);
  const [bookedPreferences, setBookedPreferences] = useState<string[]>([]);
  const savedPreferences = profile?.customer?.preferenceIds;
  useEffect(() => {
    if (savedPreferences?.length) setPreferenceIds(savedPreferences);
  }, [savedPreferences]);
  // "Keep in touch": the salon's marketing question, a signed-in customer's own choices ticked for them.
  const marketing = useMarketingBoxes(catalog?.marketing, profile?.marketing?.channels);
  // Only the ones offered with the services chosen (No Chat Cut and Hot towel: men's haircuts).
  const offered = catalog ? preferencesFor(catalog, draft.serviceIds) : [];
  const preferencesNow = preferenceIds.filter((id) => offered.some((p) => p.id === id));
  // A confirmed booking may have used membership visits: show the visits left when they book another.
  useEffect(() => {
    if (confirmation) refreshCustomer();
  }, [confirmation, refreshCustomer]);
  // Signed in with You Unlimited credit: it pays the whole price, or as much as it covers (at least the deposit).
  // Their choice, credit by default.
  const [payByCard, setPayByCard] = useState(false);
  /** A booking waiting for its deposit (the slot is held until it expires). */
  const [pending, setPending] = useState<BookingConfirmation | null>(null);

  // The URL drives the step, but you can't skip ahead of what you've chosen.
  const requested = search.get("step");
  // Without audiences in the catalogue there's nothing to ask on the first step.
  const needsAudience = !catalog || catalog.audiences.length > 0;
  const furthest = furthestStep(draft, needsAudience);
  const first: Step = needsAudience ? "audience" : "professional";
  const wanted: Step = isStep(requested) && (needsAudience || requested !== "audience") ? requested : first;
  const step: Step = stepIndex(wanted) <= stepIndex(furthest) ? wanted : furthest;

  useEffect(() => {
    if (!confirmation && !pending && requested !== step) navigate(`/book?step=${step}`, { replace: true });
  }, [step, requested, confirmation, pending]);

  useEffect(() => {
    document.title = `Book an appointment | ${salon.name}`;
  }, []);

  const goTo = (s: Step) => {
    navigate(`/book?step=${s}`);
    scrollToTop();
  };
  const next = () => goTo(STEPS[stepIndex(step) + 1]!);
  const back = () => (step === first ? navigate("/") : goTo(STEPS[stepIndex(step) - 1]!));

  const submit = async () => {
    const errors = validateCustomer(customer);
    setCustomerErrors(errors);
    if (Object.keys(errors).length || !draft.date || !draft.time) return;
    setSubmitting(true);
    setCreditError(null);
    try {
      const result = await provider.createBooking({
        stylistId: stylistIdOrNull(draft),
        serviceIds: draft.serviceIds,
        date: draft.date,
        time: draft.time,
        customer,
        ...(claimedNow.length && { offerIds: claimedNow }),
        ...(preferencesNow.length && { preferenceIds: preferencesNow }),
        ...(rememberPreferences && signedInEmail && { rememberPreferences: true }),
        ...(marketing.prompt && { marketing: marketing.choices() }),
        ...(creditPays && { payWithCredit: true }),
      });
      setBookedOffers(savings.map((s) => s.offer));
      setBookedPreferences(offered.filter((p) => preferencesNow.includes(p.id)).map((p) => p.label));
      setClaimed([]);
      if (rememberPreferences || (signedInEmail && marketing.changed) || result.paidWithCredit) refreshCustomer();
      if (result.status === "pending_payment") {
        setPending(result);
      } else {
        setConfirmation(result);
        reset();
      }
      scrollToTop();
    } catch (e) {
      // The credit no longer covers it (spent meanwhile): same time, by card this time.
      if (e instanceof InsufficientCreditError) {
        refreshCustomer();
        setPayByCard(true);
        setSlotError(null);
        setCreditError(e.message);
        return;
      }
      setTime(null);
      // Needs something first (a patch test): the services step's note says what, from what's on record now.
      if (e instanceof PrerequisiteMissingError) {
        refreshCustomer();
        goTo("services");
        return;
      }
      setSlotError(
        e instanceof SlotUnavailableError ||
          e instanceof BookingExpiredError ||
          e instanceof PaymentsUnavailableError ||
          (e instanceof Error && /still processing/.test(e.message))
          ? e.message
          : "Something went wrong. Please choose a time and try again.",
      );
      goTo("time");
    } finally {
      setSubmitting(false);
    }
  };

  // Signed in: services their membership covers use a visit (free, no deposit), as the booking will.
  const memberships = profile?.memberships;
  const selected = catalog ? withMembershipVisits(servicesById(catalog, draft.serviceIds), memberships) : [];
  // Offers: claimable ones the customer ticks (checked in the salon), and what the visit saves.
  const claimable = catalog ? claimableOffers(catalog, selected, draft.date, draft.time) : [];
  const claimedNow = claimed.filter((id) => claimable.some((o) => o.id === id));
  const savings = catalog ? offerSavings(catalog, selected, draft.date, draft.time, claimedNow) : [];
  // The deposit is taken on the prices after offers, as the booking system does.
  const priced = catalog ? withOfferPrices(catalog, selected, draft.date, draft.time, claimedNow) : [];
  const depositNow = depositFor(priced);
  const totalNow = totals(priced).price;
  const agreedPrice = priced.some((s) => s.priceAgreed && !s.included);
  const creditAvailable = profile?.credit?.available ?? 0;
  const creditCovers = totalNow > 0 && creditAvailable > 0 && creditAvailable >= depositNow;
  const creditPays = creditCovers && !payByCard;
  const creditAmount = Math.min(totalNow, creditAvailable);
  // By card: the deposit online, the rest in the salon.
  const cardDeposit: Deposit | undefined =
    depositNow > 0
      ? { now: depositNow, atSalon: Math.round((totalNow - depositNow) * 100) / 100, ...(agreedPrice && { agreed: true }) }
      : undefined;
  const deposit: Deposit | undefined = creditPays
    ? { now: creditAmount, atSalon: Math.round((totalNow - creditAmount) * 100) / 100, ...(agreedPrice && { agreed: true }), fromCredit: true }
    : cardDeposit;

  const action: CartAction = {
    audience: { label: "Continue", disabled: !draft.audience || draft.audience === FAMILY, onClick: next },
    professional: { label: "Continue", disabled: !draft.stylist, onClick: next },
    services: { label: "Continue", disabled: !draft.serviceIds.length, onClick: next },
    date: { label: "Continue", disabled: !draft.date, onClick: next },
    time: { label: "Continue", disabled: !draft.time, onClick: next },
    details: { label: cardDeposit && !creditPays ? "Continue" : "Confirm booking", disabled: false, busy: submitting, form: DETAILS_FORM_ID },
  }[step];

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
          {!confirmation && !pending && (
            <button
              type="button"
              onClick={back}
              aria-label={step === first ? "Back to website" : `Back to ${STEP_LABELS[STEPS[stepIndex(step) - 1]!]}`}
              className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full hover:bg-stone-100"
            >
              <Chevron dir="left" />
            </button>
          )}

          {!confirmation && !pending && (
            <nav aria-label="Booking steps" className="min-w-0 flex-1">
              <p className="text-sm sm:hidden">
                <span className="text-muted">
                  Step {stepIndex(step) + 1} of {STEPS.length} ·{" "}
                </span>
                {STEP_LABELS[step]}
              </p>
              <ol className="hidden items-center gap-1 text-sm sm:flex">
                {STEPS.map((s, i) => {
                  const reachable = i <= stepIndex(furthest);
                  const current = s === step;
                  return (
                    <li key={s} className="flex items-center gap-1">
                      {i > 0 && <Chevron size={14} />}
                      <button
                        type="button"
                        disabled={!reachable || current}
                        onClick={() => goTo(s)}
                        aria-current={current ? "step" : undefined}
                        className={`rounded px-1.5 py-1 ${current ? "font-medium text-ink" : reachable ? "text-muted hover:text-accent" : "text-muted/40"}`}
                      >
                        {STEP_LABELS[s]}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}
          {(confirmation || pending) && <p className="flex-1 font-serif text-lg">{catalog?.salonName ?? salon.name}</p>}

          <Link to="/" aria-label="Close booking" className="-mr-2 flex h-10 w-10 items-center justify-center rounded-full hover:bg-stone-100">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>
        </div>
        {isDemo && (
          <p className="bg-amber-50 px-4 py-1.5 text-center text-xs text-amber-900">
            Demo mode: availability is simulated and no real bookings are made.
          </p>
        )}
        {isTestMode && (
          <p className="bg-amber-50 px-4 py-1.5 text-center text-xs text-amber-900">
            Test bookings: payments are simulated, so no money is taken.
          </p>
        )}
      </header>

      {catalogError ? (
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <Notice tone="error">We couldn't load the booking system. Please refresh, or call us to book.</Notice>
        </div>
      ) : !catalog ? (
        <div className="flex items-center justify-center gap-3 py-24 text-muted">
          <Spinner /> Loading…
        </div>
      ) : pending ? (
        <main className="px-4 py-10 sm:px-6">
          <Payment
            booking={pending}
            catalog={catalog}
            onPay={(b) => provider.completeSimulatedPayment!(b)}
            {...(provider.getBookingStatus && { getStatus: (b: BookingConfirmation) => provider.getBookingStatus!(b) })}
            onPaid={(b) => {
              setPending(null);
              setConfirmation(b);
              reset();
              scrollToTop();
            }}
            onExpired={(message) => {
              setPending(null);
              setTime(null);
              setSlotError(message);
              goTo("time");
            }}
          />
        </main>
      ) : confirmation ? (
        <main className="px-4 py-10 sm:px-6">
          <Confirmation
            confirmation={confirmation}
            catalog={catalog}
            email={customer.email}
            offers={bookedOffers}
            preferences={bookedPreferences}
            onBookAnother={() => {
              setConfirmation(null);
              setCustomerErrors({});
              navigate(`/book?step=${first}`, { replace: true });
            }}
          />
        </main>
      ) : (
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-4 pt-8 pb-36 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:pb-16">
          <main>
            <h1 className="mb-8 font-serif text-3xl sm:text-4xl">
              {(step === "audience" && catalog.audiencesPrompt) || STEP_TITLES[step]}
            </h1>

            {step === "audience" && (
              <div className="mb-6">
                <CustomerSignIn
                  state={customerState}
                  memberships={!!catalog?.sellsMemberships}
                  onSignedIn={signedIn}
                  onSignOut={() => {
                    signOut();
                    setCustomer(emptyCustomer);
                  }}
                />
              </div>
            )}

            {step === "audience" && (
              <AudienceStep
                catalog={catalog}
                selected={draft.audience}
                onSelect={(id) => {
                  chooseAudience(id);
                  // Several people: their own flow, where each person gets their own menu.
                  if (id === FAMILY && provider.createPartyBooking) navigate("/book/group?step=people");
                  else if (id !== FAMILY) goTo("professional");
                }}
              />
            )}

            {step === "professional" && (
              <ProfessionalStep
                catalog={catalog}
                audience={draft.audience}
                selected={draft.stylist}
                lastStylistId={lastVisit?.stylistId}
                onSelect={(id) => {
                  chooseStylist(id);
                  goTo("services");
                }}
              />
            )}

            {step === "services" && (
              <ServicesStep
                catalog={catalog}
                stylist={draft.stylist}
                audience={draft.audience}
                selectedIds={draft.serviceIds}
                onSelect={selectService}
                includedIds={new Set((memberships ?? []).filter((m) => m.current).flatMap((m) => m.allowances.filter((a) => a.left > 0).flatMap((a) => a.offeringIds)))}
                signedIn={customerState.status === "signed_in"}
                {...(profile && { records: profile.records ?? [] })}
                signIn={
                  customerState.status !== "off" && <CustomerSignIn
                    state={customerState}
                    startOpen
                    onSignedIn={signedIn}
                    onSignOut={() => {
                      signOut();
                      setCustomer(emptyCustomer);
                    }}
                  />
                }
              />
            )}

            {step === "date" && (
              <DateStep
                stylistId={stylistIdOrNull(draft)}
                serviceIds={draft.serviceIds}
                selected={draft.date}
                onSelect={(d) => {
                  setDate(d);
                  goTo("time");
                }}
              />
            )}

            {step === "time" && draft.date && draft.stylist && (
              <TimeStep
                catalog={catalog}
                stylist={draft.stylist}
                serviceIds={draft.serviceIds}
                date={draft.date}
                selected={draft.time}
                error={slotError}
                onStylistChange={(id) => {
                  setSlotError(null);
                  chooseStylist(id, { keepDate: true });
                }}
                onDateChange={(d) => {
                  setSlotError(null);
                  setDate(d);
                }}
                onChangeDateClick={() => goTo("date")}
                onSelect={(t) => {
                  setSlotError(null);
                  setTime(t);
                  goTo("details");
                }}
              />
            )}

            {step === "details" && (
              <DetailsStep
                value={customer}
                errors={customerErrors}
                onChange={(c) => {
                  setCustomer(c);
                  if (Object.keys(customerErrors).length) setCustomerErrors(validateCustomer(c));
                }}
                onSubmit={submit}
                deposit={cardDeposit}
                {...(creditCovers && {
                  credit: {
                    available: creditAvailable,
                    amount: creditAmount,
                    atSalon: Math.round((totalNow - creditAmount) * 100) / 100,
                    use: !payByCard,
                    onUse: (use: boolean) => {
                      setCreditError(null);
                      setPayByCard(!use);
                    },
                  },
                })}
                {...(creditError && { creditError })}
                signedInEmail={signedInEmail}
                {...(catalog.cancellation && { cancellationHours: catalog.cancellation.windowHours })}
                offers={claimable}
                otherTimeOffers={catalog ? offersAtOtherTimes(catalog, selected, draft.date, draft.time) : []}
                onChangeTime={() => goTo("date")}
                claimed={claimedNow}
                onClaim={(id, on) => setClaimed((c) => (on ? [...c, id] : c.filter((x) => x !== id)))}
                preferences={offered}
                chosenPreferences={preferencesNow}
                onPreference={(id, on) => setPreferenceIds((ids) => (on ? [...ids, id] : ids.filter((x) => x !== id)))}
                {...(signedInEmail && { rememberPreferences, onRememberPreferences: setRememberPreferences })}
                {...(marketing.prompt && { marketing: marketing.prompt, marketingChecked: marketing.checked, onMarketing: marketing.set })}
                {...(profile?.customer?.name && { accountName: profile.customer.name })}
                {...(customerState.status === "signed_out" && { onSignedIn: signedIn })}
              />
            )}
          </main>

          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <CartPanel catalog={catalog} draft={draft} action={action} memberships={memberships} savings={savings} deposit={deposit} />
            </div>
          </aside>
          <CartBar catalog={catalog} draft={draft} action={action} memberships={memberships} savings={savings} deposit={deposit} />
        </div>
      )}
    </div>
  );
}
