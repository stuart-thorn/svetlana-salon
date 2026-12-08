import { describe, expect, it } from "vitest";
import { createRestProvider } from "./rest";
import { depositFor } from "./utils";
import type { Arrival } from "./arrival";
import { BookingExpiredError, IncompatibleServicesError, InsufficientCreditError, PaymentsUnavailableError, PrerequisiteMissingError, SlotUnavailableError } from "./types";

const gbp = (amount: number) => ({ amount, currency: "GBP" });

function fakeApi(routes: Record<string, { status?: number; body: unknown }>, customerToken?: () => string | undefined, arrival?: () => Arrival | undefined) {
  const calls: { url: string; init?: RequestInit }[] = [];
  const fetch = (async (url: string, init?: RequestInit) => {
    calls.push({ url, init });
    const key = `${init?.method ?? "GET"} ${new URL(url).pathname}`;
    const route = routes[key];
    if (!route) throw new Error(`Unexpected ${key}`);
    return new Response(JSON.stringify(route.body), { status: route.status ?? 200 });
  }) as typeof globalThis.fetch;
  const provider = createRestProvider({ baseUrl: "http://api.test/v1/", apiKey: "pk_test_x", locationId: "cw", fetch, ...(customerToken && { customerToken }), ...(arrival && { arrival }) });
  return { provider, calls };
}

const booking = (extra: Record<string, unknown> = {}) => ({
  id: "bk_1",
  reference: "CWS-ABC123",
  status: "confirmed",
  providerId: "elena",
  items: [{ offeringId: "womens-cut" }],
  date: "2026-11-25",
  time: "10:00",
  endTime: "11:00",
  durationMin: 60,
  total: gbp(6500),
  depositDue: gbp(0),
  balanceDue: gbp(6500),
  amountPaid: gbp(0),
  ...extra,
});

describe("REST provider", () => {
  it("maps the catalogue: pence to pounds, skills to stylist services, HH:mm hours to minutes", async () => {
    const { provider, calls } = fakeApi({
      "GET /v1/catalog": {
        body: {
          tenant: { name: "Canary Wharf Salon", policies: { payment: { kind: "none" } }, audiencesPrompt: "Who's it for?" },
          locations: [{ id: "cw", kind: "physical", openingHours: [{ open: "10:00", close: "16:00" }, null, null, null, null, null, null] }],
          categories: [
            { id: "cut", name: "Cut & Style" },
            { id: "colour", name: "Colour", policyOverrides: { payment: { kind: "deposit", percent: 50 } } },
          ],
          offerings: [
            { id: "womens-cut", categoryId: "cut", name: "Women's cut", durationMin: 60, basePrice: gbp(6500) },
            { id: "toner", categoryId: "colour", name: "Toner", durationMin: 30, basePrice: gbp(3333), audienceIds: ["women"], standalone: false, addOnTo: { categoryIds: ["cut"] }, exclusiveGroup: "toner" },
            { id: "consult", categoryId: "colour", name: "Consultation", durationMin: 15, basePrice: gbp(0), policyOverrides: { payment: { kind: "none" } } },
          ],
          audiences: [{ id: "women", name: "Women's hair", description: "Cuts and colour", sortOrder: 1 }],
          providers: [{ id: "elena", name: "Elena", title: "Senior Stylist", photoUrl: "https://media.example/elena.webp" }],
          skills: [{ providerId: "elena", offeringId: "womens-cut", price: gbp(6500), durationMin: 60 }],
        },
      },
    });
    const catalog = await provider.getCatalog();
    expect(catalog.audiences).toEqual([{ id: "women", name: "Women's hair", description: "Cuts and colour" }]);
    expect(catalog.services[1]).toMatchObject({ audienceIds: ["women"], standalone: false, addOnTo: { categoryIds: ["cut"] }, exclusiveGroup: "toner" });
    expect(catalog.services[0]).not.toHaveProperty("standalone");
    expect(calls[0]!.url).toBe("http://api.test/v1/catalog?locationId=cw");
    expect((calls[0]!.init?.headers as Record<string, string>)["X-Api-Key"]).toBe("pk_test_x");
    expect(catalog.salonName).toBe("Canary Wharf Salon");
    expect(catalog.audiencesPrompt).toBe("Who's it for?");
    expect(catalog.services[0]).toMatchObject({ id: "womens-cut", price: 65, durationMin: 60 });
    expect(catalog.services.map((s) => s.deposit)).toEqual([undefined, { percent: 50 }, undefined]);
    // Rounded per service like the API: 50% of £33.33 = £16.67.
    expect(depositFor(catalog.services)).toBe(16.67);
    expect(catalog.stylists[0]).toMatchObject({ id: "elena", role: "Senior Stylist", photoUrl: "https://media.example/elena.webp", serviceIds: ["womens-cut"] });
    expect(catalog.openingHours[0]).toEqual({ open: 600, close: 960 });
    expect(catalog.openingHours[1]).toBeNull();
  });

  it("keeps the API's catalogue order and maps 'from' prices", async () => {
    const { provider } = fakeApi({
      "GET /v1/catalog": {
        body: {
          tenant: { name: "N&G Canary Wharf", policies: { payment: { kind: "none" } } },
          locations: [],
          categories: [{ id: "women", name: "Women" }, { id: "men", name: "Men" }],
          offerings: [
            { id: "womens-cut", categoryId: "women", name: "Women's cut & finish", durationMin: 60, basePrice: gbp(7000), priceFrom: true },
            { id: "mens-cut", categoryId: "men", name: "Men's standard cut", durationMin: 45, basePrice: gbp(4000) },
          ],
          providers: [{ id: "tom", name: "Tom" }, { id: "aisha", name: "Aisha" }],
          skills: [],
        },
      },
    });
    const catalog = await provider.getCatalog();
    expect(catalog.categories.map((c) => c.id)).toEqual(["women", "men"]);
    expect(catalog.stylists.map((s) => s.id)).toEqual(["tom", "aisha"]);
    expect(catalog.services[0]).toMatchObject({ id: "womens-cut", price: 70, priceFrom: true });
    expect(catalog.services[1]!.priceFrom).toBeUndefined();
  });

  it("queries availability and maps providerIds to stylistIds", async () => {
    const { provider, calls } = fakeApi({
      "GET /v1/availability/slots": { body: [{ time: "09:00", providerIds: ["elena", "marco"] }] },
      "GET /v1/availability/dates": { body: [{ date: "2026-11-25", status: "available" }] },
    });
    expect(await provider.getTimeSlots({ date: "2026-11-25", stylistId: null, serviceIds: ["a", "b"] })).toEqual([
      { time: "09:00", stylistIds: ["elena", "marco"] },
    ]);
    expect(calls[0]!.url).toBe("http://api.test/v1/availability/slots?locationId=cw&offeringIds=a%2Cb&date=2026-11-25");
    await provider.getAvailableDates({ from: "2026-11-01", to: "2026-11-30", stylistId: "elena", serviceIds: ["a"] });
    expect(calls[1]!.url).toContain("providerId=elena");
  });

  it("creates a booking with an idempotency key and maps a deposit", async () => {
    const { provider, calls } = fakeApi({
      "POST /v1/bookings": {
        status: 201,
        body: booking({ status: "pending_payment", depositDue: gbp(9250), balanceDue: gbp(9250), total: gbp(18500), expiresAt: "2026-11-20T10:10:00Z" }),
      },
    });
    const c = await provider.createBooking({
      stylistId: null,
      serviceIds: ["balayage"],
      date: "2026-11-25",
      time: "13:00",
      customer: { name: "Ana", email: "ana@example.com", phone: "07700900000" },
    });
    expect(c).toMatchObject({ bookingId: "bk_1", status: "pending_payment", total: 185, deposit: { now: 92.5, atSalon: 92.5, paid: false } });
    const sent = JSON.parse(calls[0]!.init!.body as string);
    expect(sent).toMatchObject({ locationId: "cw", providerId: null, offeringIds: ["balayage"] });
    expect((calls[0]!.init?.headers as Record<string, string>)["Idempotency-Key"]).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("sends where the visit came from with the booking, and nothing when there's nothing", async () => {
    let arrival: Arrival | undefined = { utm: { source: "instagram", medium: "bio" } };
    const { provider, calls } = fakeApi({ "POST /v1/bookings": { status: 201, body: booking() } }, undefined, () => arrival);
    const request = { stylistId: "elena", serviceIds: ["womens-cut"], date: "2026-11-25", time: "10:00", customer: { name: "A", email: "a@b.c", phone: "" } };
    await provider.createBooking(request);
    expect(JSON.parse(calls[0]!.init!.body as string)).toMatchObject({ utm: { source: "instagram", medium: "bio" } });
    arrival = undefined;
    await provider.createBooking(request);
    const sent = JSON.parse(calls[1]!.init!.body as string);
    expect(sent).not.toHaveProperty("utm");
    expect(sent).not.toHaveProperty("referrer");
  });

  it("hands over Stripe's payment details for the deposit, and polls the booking's status", async () => {
    const stripe = { kind: "client_secret", gateway: "stripe", paymentRef: "pi_1", clientSecret: "pi_1_secret", publishableKey: "pk_test_p", accountRef: "acct_ng" };
    const { provider } = fakeApi({
      "POST /v1/bookings": { status: 201, body: booking({ status: "pending_payment", depositDue: gbp(3250), payment: stripe }) },
      "GET /v1/bookings/bk_1/status": { body: booking({ status: "confirmed", depositDue: gbp(3250), amountPaid: gbp(3250), payment: null }) },
    });
    const c = await provider.createBooking({ stylistId: "elena", serviceIds: ["colour"], date: "2026-11-25", time: "10:00", customer: { name: "A", email: "a@b.c", phone: "" } });
    expect(c.payment).toEqual({ kind: "stripe", clientSecret: "pi_1_secret", publishableKey: "pk_test_p", accountRef: "acct_ng" });
    const now = await provider.getBookingStatus(c);
    expect(now).toMatchObject({ status: "confirmed", deposit: { paid: true } });
    expect(now.payment).toBeUndefined();
  });

  it("asks to pay from credit, maps what credit paid, and says when the credit doesn't cover it", async () => {
    const { provider, calls } = fakeApi({
      "POST /v1/bookings": { status: 201, body: booking({ depositDue: gbp(3250), amountPaid: gbp(3250), paidWithCredit: gbp(3250), payment: null }) },
    });
    const request = { stylistId: "elena", serviceIds: ["colour"], date: "2026-11-25", time: "10:00", customer: { name: "A", email: "a@b.c", phone: "" } };
    const c = await provider.createBooking({ ...request, payWithCredit: true });
    expect(JSON.parse(calls[0]!.init!.body as string)).toMatchObject({ payWithCredit: true });
    expect(c).toMatchObject({ status: "confirmed", paidWithCredit: 32.5, deposit: { now: 32.5, paid: true } });
    await provider.createBooking(request);
    expect(JSON.parse(calls[1]!.init!.body as string)).not.toHaveProperty("payWithCredit");

    const refused = fakeApi({ "POST /v1/bookings": { status: 409, body: { code: "insufficient_credit" } } });
    await expect(refused.provider.createBooking({ ...request, payWithCredit: true })).rejects.toBeInstanceOf(InsufficientCreditError);
  });

  it("says when the salon can't take deposits online", async () => {
    const { provider } = fakeApi({ "POST /v1/bookings": { status: 402, body: { code: "payment_required" } } });
    await expect(
      provider.createBooking({ stylistId: "elena", serviceIds: ["colour"], date: "2026-11-25", time: "10:00", customer: { name: "A", email: "a@b.c", phone: "" } }),
    ).rejects.toBeInstanceOf(PaymentsUnavailableError);
  });

  it("reuses the Idempotency-Key when the same booking is retried, and not for a different one", async () => {
    const { provider, calls } = fakeApi({ "POST /v1/bookings": { status: 201, body: booking() } });
    const request = { stylistId: "elena", serviceIds: ["womens-cut"], date: "2026-11-25", time: "10:00", customer: { name: "A", email: "a@b.c", phone: "" } };
    await provider.createBooking(request);
    await provider.createBooking(request);
    await provider.createBooking({ ...request, time: "11:00" });
    const keys = calls.map((c) => (c.init?.headers as Record<string, string>)["Idempotency-Key"]);
    expect(keys[0]).toBe(keys[1]);
    expect(keys[2]).not.toBe(keys[0]);
  });

  it("turns API problems into the SPA's errors", async () => {
    const taken = fakeApi({ "POST /v1/bookings": { status: 409, body: { code: "slot_unavailable" } } });
    await expect(
      taken.provider.createBooking({ stylistId: "elena", serviceIds: ["a"], date: "2026-11-25", time: "10:00", customer: { name: "A", email: "a@b.c", phone: "" } }),
    ).rejects.toBeInstanceOf(SlotUnavailableError);
    const expired = fakeApi({ "POST /v1/bookings/bk_1/simulate-payment": { status: 409, body: { code: "booking_expired" } } });
    const pending = { reference: "CWS-ABC123", bookingId: "bk_1", stylistId: "elena", serviceIds: [], date: "2026-11-25", time: "10:00", endTime: "11:00", durationMin: 60, total: 65 };
    await expect(expired.provider.completeSimulatedPayment(pending)).rejects.toBeInstanceOf(BookingExpiredError);
    const mixed = fakeApi({ "GET /v1/availability/slots": { status: 422, body: { code: "incompatible_offerings", detail: "Book each person separately." } } });
    await expect(mixed.provider.getTimeSlots({ date: "2026-11-25", stylistId: null, serviceIds: ["a", "b"] })).rejects.toThrow(IncompatibleServicesError);
    const inFlight = fakeApi({ "POST /v1/bookings": { status: 409, body: { code: "idempotency_conflict" } } });
    await expect(
      inFlight.provider.createBooking({ stylistId: "elena", serviceIds: ["a"], date: "2026-11-25", time: "10:00", customer: { name: "A", email: "a@b.c", phone: "" } }),
    ).rejects.toThrow(/still processing/);
    const noTest = fakeApi({
      "POST /v1/bookings": {
        status: 422,
        body: {
          code: "prerequisite_missing",
          detail: "Colour needs a patch test first.",
          prerequisites: { unmet: [{ offeringId: "colour", message: "Colour needs a patch test first.", bookOfferingIds: ["consult"] }], signInMayHelp: true },
        },
      },
    });
    const refused = await noTest.provider
      .createBooking({ stylistId: "elena", serviceIds: ["colour"], date: "2026-11-25", time: "10:00", customer: { name: "A", email: "a@b.c", phone: "" } })
      .catch((e: unknown) => e);
    expect(refused).toBeInstanceOf(PrerequisiteMissingError);
    expect(refused).toMatchObject({ message: "Colour needs a patch test first.", bookServiceIds: ["consult"], signInMayHelp: true });
  });

  it("maps what services need first, and the signed-in customer's records", async () => {
    const { provider } = fakeApi({
      "GET /v1/catalog": {
        body: {
          tenant: { name: "N&G", policies: { payment: { kind: "none" } } },
          requirements: [
            { id: "patch-test", name: "Patch test", metByOfferingIds: ["consult"] },
            { id: "colour-waiver", name: "Colour waiver" },
          ],
          locations: [{ id: "cw", kind: "physical" }],
          categories: [
            {
              id: "colour",
              name: "Colour",
              prerequisites: { anyOf: [{ requirementId: "patch-test", minHoursBefore: 24 }, { requirementId: "colour-waiver" }], message: "Patch test first." },
            },
          ],
          offerings: [
            { id: "roots", categoryId: "colour", name: "Roots", durationMin: 60, basePrice: gbp(6000) },
            { id: "consult", categoryId: "colour", name: "Consultation", durationMin: 15, basePrice: gbp(0), prerequisites: { anyOf: [] } },
            { id: "assess", categoryId: "colour", name: "Assessment", durationMin: 20, basePrice: gbp(1000), priceAgreed: true, policyOverrides: { payment: { kind: "deposit", fixed: gbp(1000) } } },
          ],
          providers: [],
          skills: [],
        },
      },
      "GET /v1/me": { body: { email: "a@b.c", records: [{ requirementId: "patch-test", at: "2026-11-20T10:00:00Z" }] } },
    }, () => "token");
    const catalog = await provider.getCatalog();
    expect(catalog.services.find((s) => s.id === "roots")?.needsFirst).toEqual({
      options: [
        { requirementId: "patch-test", name: "Patch test", minHoursBefore: 24 },
        { requirementId: "colour-waiver", name: "Colour waiver" },
      ],
      bookServiceIds: ["consult"],
      message: "Patch test first.",
    });
    expect(catalog.services.find((s) => s.id === "consult")?.needsFirst).toBeUndefined();
    expect(catalog.services.find((s) => s.id === "assess")).toMatchObject({ price: 10, priceAgreed: true, deposit: { amount: 10 } });
    expect((await provider.getCustomerProfile!()).records).toEqual([{ requirementId: "patch-test", at: "2026-11-20T10:00:00Z" }]);
  });

  it("sends the signed-in customer's token with bookings and reads their profile", async () => {
    const { provider, calls } = fakeApi(
      {
        "POST /v1/bookings": { status: 201, body: booking() },
        "GET /v1/me": {
          body: {
            email: "ana@example.com",
            customer: { name: "Ana Lee", firstName: "Ana", phone: "07700 900123", lastVisit: { date: "2026-10-03", providerId: "elena", providerName: "Elena", services: ["Cut"], offeringIds: ["womens-cut"] } },
          },
        },
      },
      () => "id.token",
    );
    await provider.createBooking({ stylistId: "elena", serviceIds: ["womens-cut"], date: "2026-11-25", time: "10:00", customer: { name: "Ana Lee", email: "ana@example.com", phone: "07700 900123" } });
    expect((calls[0]!.init!.headers as Record<string, string>).Authorization).toBe("Bearer id.token");
    expect(await provider.getCustomerProfile()).toEqual({
      email: "ana@example.com",
      customer: { name: "Ana Lee", firstName: "Ana", phone: "07700 900123", lastVisit: { date: "2026-10-03", stylistId: "elena", stylistName: "Elena", services: ["Cut"], serviceIds: ["womens-cut"] } },
    });
  });
});

describe("memberships and purchases", () => {
  const gbp = (amount: number) => ({ amount, currency: "GBP" });
  const order = (status: string) => ({
    id: "ord_1",
    reference: "NGC-ABC123",
    status,
    lines: [{ productId: "junior", name: "Junior membership", quantity: 1, price: gbp(16200) }],
    total: gbp(16200),
    memberships:
      status === "paid"
        ? [
            {
              id: "mem_1",
              name: "Junior membership",
              tier: "Junior",
              status: "active",
              validFrom: "2026-11-24",
              validTo: "2027-02-23",
              current: true,
              allowances: [
                { id: "full-cut", label: "Full haircut", offeringIds: ["mens-cut"], count: 3 },
                { id: "back-sides", label: "Back & sides", offeringIds: ["mens-graded"], count: 2 },
              ],
              remaining: { "full-cut": 2, "back-sides": 2 },
            },
          ]
        : [],
    payment: status === "pending_payment" ? { clientAction: { kind: "simulated" } } : null,
  });

  it("buys signed in, then reads the purchase with its membership's visits left", async () => {
    const calls: { url: string; init?: RequestInit }[] = [];
    const responses = [order("pending_payment"), { ok: true }, order("paid")];
    const p = createRestProvider({
      baseUrl: "https://api.example/v1",
      apiKey: "pk_test_x",
      locationId: "loc",
      customerToken: () => "token",
      fetch: async (url, init) => {
        calls.push({ url: String(url), init });
        return new Response(JSON.stringify(responses.shift()), { status: 200 });
      },
    });
    const pending = await p.buyProducts({ lines: [{ productId: "junior", quantity: 1 }], customer: { name: "Raj", email: "raj@example.com" } });
    expect(pending).toMatchObject({ orderId: "ord_1", status: "pending_payment", total: 162, payment: { kind: "simulated" } });
    expect(calls[0]).toMatchObject({ url: "https://api.example/v1/me/orders", init: { method: "POST", headers: { Authorization: "Bearer token" } } });

    const paid = await p.completeSimulatedPurchase(pending);
    expect(paid.status).toBe("paid");
    expect(paid.memberships[0]).toMatchObject({
      name: "Junior membership",
      current: true,
      allowances: [
        { label: "Full haircut", count: 3, left: 2 },
        { label: "Back & sides", count: 2, left: 2 },
      ],
    });
  });

  it("passes the marketing question through, sends the boxes with a booking, and reads and saves them on the account", async () => {
    const prompt = {
      heading: "Keep in touch with N&G",
      body: "Receive news and offers, invitations to review us and suggestions for when to book again.",
      footnote: "You can unsubscribe at any time.",
      channels: [
        { channel: "email", label: "Email", mode: "explicit_opt_in", noticeVersionId: "explicit-v1", initiallyChecked: false },
        { channel: "sms", label: "Text message", mode: "explicit_opt_in", noticeVersionId: "explicit-v1", initiallyChecked: false },
      ],
    };
    const profile = { email: "a@b.c", marketing: { prompt, channels: [{ channel: "email", checked: true }, { channel: "sms", checked: false }] } };
    const { provider, calls } = fakeApi(
      {
        "GET /v1/catalog": { body: { tenant: { name: "N&G", policies: { payment: { kind: "none" } } }, locations: [], categories: [], offerings: [], providers: [], skills: [], marketing: prompt } },
        "POST /v1/bookings": { status: 201, body: booking() },
        "GET /v1/me": { body: profile },
        "PATCH /v1/me": { body: profile },
      },
      () => "token",
    );
    expect((await provider.getCatalog()).marketing).toEqual(prompt);
    const marketing = [{ channel: "email" as const, checked: true, initiallyChecked: false, noticeVersionId: "explicit-v1" }];
    await provider.createBooking({ stylistId: "elena", serviceIds: ["womens-cut"], date: "2026-11-25", time: "10:00", customer: { name: "A", email: "a@b.c", phone: "" }, marketing });
    expect(JSON.parse(String(calls.find((c) => c.init?.method === "POST")!.init!.body)).marketing).toEqual(marketing);
    expect((await provider.getCustomerProfile!()).marketing?.channels).toEqual([
      { channel: "email", checked: true },
      { channel: "sms", checked: false },
    ]);
    await provider.updateCustomerProfile!({ marketing });
    expect(JSON.parse(String(calls.find((c) => c.init?.method === "PATCH")!.init!.body))).toEqual({ marketing });
  });

  it("sends no marketing field when the salon doesn't ask", async () => {
    const { provider, calls } = fakeApi({ "POST /v1/bookings": { status: 201, body: booking() } });
    await provider.createBooking({ stylistId: "elena", serviceIds: ["womens-cut"], date: "2026-11-25", time: "10:00", customer: { name: "A", email: "a@b.c", phone: "" } });
    expect(JSON.parse(String(calls[0]!.init!.body))).not.toHaveProperty("marketing");
  });
});
