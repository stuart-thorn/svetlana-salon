# Client decisions

Decisions and clarifications from Svetlana (N&G Canary Wharf Ltd), newest first.

## 2026-12-13 (her feedback): You Unlimited note, Angel line, Family Visit wording, booking prompt

- **You Unlimited note.** The small print under the four tiers is now her text: "You Unlimited credit applies to
  all cuts, treatments, head and shoulder massages, and retail products in salon. Priority and same-day chair
  access gives you first call on available cancellations and open slots. Terms apply." ("Terms apply" links to
  the Terms page, except in the prelaunch build.)
- **Angel** now reads "30% bonus, same-day priority and a treatment every visit." This closes the 8 Dec question.
  The Terms line on perks now says "same-day chair access" (was "short-notice") to match.
- **Family Visit card:** "Excludes colour. Cannot be combined with other offers."
- **Booking, "Who’s the appointment for?":** the Family or group card always carries "Select this to unlock the
  15% Family Visit offer for 3+ people." It shows all the time, not only when the card is selected, because
  choosing the card goes straight to the group booking. The heading uses a curly apostrophe. N&G's own prompt is
  stored on the tenant, so it is also corrected in the operator console (staging and prod).
- **No change:** the /#contact link works.
- **Team photos hidden until closer to launch.** The site no longer loads stylists' photos, on the Team section
  or in booking; each stylist shows their initial (`showTeamPhotos` in `content.ts`). The photos stay in the
  booking system, so bringing them back is a one-line change.

Reply (draft, 13 Dec):

> Hi Svetlana,
>
> Thank you, all four changes are now on the site:
>
> - **You Unlimited:** your note now sits under the four tiers.
> - **Angel:** now reads "30% bonus, same-day priority and a treatment every visit."
> - **Family Visit:** "Excludes colour. Cannot be combined with other offers."
> - **Booking:** the Family or group choice now says "Select this to unlock the 15% Family Visit offer for 3+
>   people", and "Who’s" has the curly apostrophe.
>
> Noted on the contact link. I've taken the team photos down for now (each stylist shows their initial), and
> they can go back up whenever you're ready.
>
> Best wishes,
> Stuart

## 2026-12-09 (her feedback): No Chat Cut and hot towel ticks, men's design price, small copy fixes

- **Hot towel is on request** (answers the 8 Dec question). The menu callout now reads "Every adult cut includes a
  complimentary wash and 5-minute head massage, with a hot towel on request", matching the perks list and the cut
  descriptions.
- **No Chat Cut and Hot towel ticks, men's haircuts only.** Both are booking preferences offered only when the
  booking has a men's haircut (back & sides, clipper cut, standard, skin fade, longer, Personalised Hair Design &
  Cut), not beard trim or colour on their own. This needed a platform change: a preference can now be limited to
  some services (bookable-agent, `appliesTo`). A footnote under the menu says what both mean. Her wording was
  "Silent Cut" (or "No Chat"); we kept her 1 Dec name, No Chat Cut.
- **Men's Personalised Hair Design & Cut** is now from £45, "rising for longer hair (for example £55), agreed in
  advance". Women's stays from £75.
- **Bank holiday hours** read 11:00 – 18:00 everywhere (the menu intro said 11:00am–6:00pm, the hours note
  11:00 – 18:00). The menu intro's "8:00am" is now "8:00" to match.
- **Punctuation:** hero "…with a hot towel — a sharp morning reset…"; salon "…for a Friday presentation, or
  fitting in…"; hours note "(often Thursdays and Fridays)".
- **You Unlimited:** no change; it already works as she describes (bigger top-up, bigger bonus, services and
  retail, terms on the Terms page).
- **My account:** to check on staging for a first-time and a returning customer (sign-in needs an email code, so
  done by hand).
- **Photos:** real salon photos after the cosmetic refresh.
- Open: **is the hot towel also offered on women's cuts?** Her point 1 says men's haircuts; point 2 says every
  adult cut. The women's cut descriptions still say "hot towel on request".
- Still open from 8 Dec: should Angel's line be shortened like the other three?

Reply (draft, 10 Dec):

> **Subject:** Re: Final tweaks
>
> Hi Svetlana,
>
> Thank you, your changes are now on the site: https://d3pgslnze1o1uf.cloudfront.net
>
> **Your changes**
>
> - **No Chat Cut and Hot towel.** When someone books a men's haircut online, they can tick either or both. The
>   ticks don't show for other services. A short note under the menu explains what each one means.
> - **Hot towel on request.** The line under the menu heading now says every adult cut includes a complimentary
>   wash and 5-minute head massage, with a hot towel on request.
> - **Men's Personalised Hair Design & Cut** is now from £45, rising for longer hair (for example £55). The
>   women's one is still from £75.
> - **Bank holidays** now read 11:00 – 18:00 everywhere on the page.
> - **Wording.** The three sentences are corrected as you asked.
> - **You Unlimited** already works as you describe, so the offer is unchanged.
> - **My account.** I'm checking it as a new and as a returning customer, and will let you know if anything needs
>   fixing.
> - **Photos.** Send the real salon photos whenever they're ready and I'll swap them in.
>
> **Two things I've added**
>
> - **Paying with You Unlimited credit.** Clients who are signed in can now use their credit when they book online.
>   It covers the whole price, or as much as they have, and anything left is paid in the salon.
> - **Keep in touch.** When someone books, the box for offers and visit reminders by email now starts ticked, and
>   they can untick it. The text message box starts unticked. UK rules allow this for your own customers, but
>   please ask your adviser to check the wording on the Privacy page before you open.
>
> **Two quick questions**
>
> 1. **Hot towel on women's cuts.** Do you offer it on women's cuts too? Their descriptions say "with a hot towel
>    on request", but the tick only shows for men's haircuts. If you do, I'll add the tick for women's cuts. If
>    not, I'll take it out of their descriptions.
> 2. **Angel.** Should I shorten Angel's line like the other three? It currently reads "30% bonus, short-notice
>    chair access and complimentary treatments every visit."
>
> Also, www.ngcanarywharf.co.uk isn't pointing at the new site yet. The nameservers still need changing in your
> 123-reg account. I'm happy to do it with you on a quick call.
>
> Best wishes,
> Stuart

## 2026-12-09: Keep in touch, email pre-ticked (our decision, to tell her)

Not her decision; ours, after looking at how similar booking sites ask. It replaces the 3 Dec choice of two
unticked boxes.

- **Email starts ticked when booking** ("soft opt-in", allowed by UK law for customers who are booking, about the
  salon's own similar services). Text message still starts unticked. On My account the boxes show what the
  customer chose before, and an email box starts unticked unless they've already said yes.
- **The wording is the salon's own**, set in Marketing → Settings: heading "Keep in touch" (optional), intro
  "Now and then we have special offers we'd love you to benefit from. We'll also send you the occasional visit
  reminder." The note under the boxes is "Untick a box if you'd rather not hear from us that way. You can
  unsubscribe at any time." The options are now one per line.
- **What it doesn't cover.** Invitations to review the salon aren't sent on a pre-ticked email box. The new intro
  doesn't mention reviews, so review requests shouldn't go by text either unless the wording says so.
- **Privacy page** updated to match: the email box starts ticked when booking, what that covers (offers and
  rebooking suggestions about similar services, not review requests), and how to say no. Open: check the soft
  opt-in wording with her adviser before opening.

## 2026-12-08: spacing and small copy tweaks

Her list of spacing fixes and copy changes to the upper page.

- **"Book chairwith…", "Call uson…" and the joined image texts.** None of these run together on the page. The
  first two were screen-reader-only words after the visible "Book chair" / "Call us", and they lost their space
  when the page text was copied or extracted. Those links now carry the full name as an `aria-label`, so copied
  text is just the visible label. The two salon photos have no captions: what she saw are their image
  descriptions (alt text) for screen readers, which stay as they are.
- **Already live, kept:** the hero copy ("Regular or first-time visitor…feeling unstoppable"), the salon
  opening ("Whether you're taking a 30-minute break between meetings…") and the "Register your loyalty" button.
- **You Unlimited.** Junior, Executive and Founder lose their closing sentence ("Spend it on your terms." and
  so on). Angel is unchanged, because she didn't list it.
- **The salon.** "without the pretentious fuss" (was "pretentious salon fuss").
- **Menu & bookings.** Headline "Precision styling for everyday brilliance". Intro: "…and 11:00am–6:00pm on
  bank holidays". The callout says "…5-minute head massage and hot towel." ("on request" removed).
- Open: **is the hot towel now standard on every adult cut?** On 3 Dec she said it's on request. The callout no
  longer says so, but the "Your chair is waiting" perk and the adult cuts' service descriptions still say
  "hot towel on request".
- Open: should Angel's line be trimmed like the other three?

Reply (draft, 8 Dec):

> **Subject:** Re: Spacing and copy tweaks
>
> Hi Svetlana,
>
> Thank you for going through it so carefully. Your changes are now on the site.
>
> **What's changed**
>
> - **Menu & bookings.** The headline is now "Precision styling for everyday brilliance", with your new intro
>   ending "…and 11:00am–6:00pm on bank holidays". The line under it now reads "Every adult cut includes a
>   complimentary wash, 5-minute head massage and hot towel", without "on request".
> - **You Unlimited.** The Junior, Executive and Founder cards now read exactly as you wrote them.
> - **The salon.** "…without the pretentious fuss."
> - **Hero, salon opening and Register your loyalty.** These already matched your wording, so they're unchanged.
>
> **The missing spaces**
>
> On the page itself the buttons read "Book chair" and "Call us". After each one there was some hidden text that
> only screen readers announce for blind and partially sighted visitors ("with Svetlana", "on 020 7512 9890"). When
> the page text is copied or extracted, that hidden text lost its space, which is where "Book chairwith" and "Call
> uson" came from. I've changed how it's attached, so the text now copies cleanly and screen readers still hear
> "Book chair with Svetlana".
>
> The two photo descriptions work the same way. They aren't captions shown on the page. They're descriptions
> of each photo for screen readers, which is why they ran together in the copied text. I've left them in place.
> If you'd like visible captions under the photos, let me know.
>
> You can see it all at https://d3pgslnze1o1uf.cloudfront.net.
>
> **Two quick questions**
>
> 1. **Hot towel.** On 3 December you said the hot towel is on request. The line you mentioned now says every
>    adult cut includes one. Is it now standard on every adult cut? If so, I'll update the other two places that
>    still say "on request": the "Your chair is waiting" list next to the menu and the description on each adult
>    haircut. If it's still on request, I'll put the words back.
> 2. **Angel.** Should Angel's line be shortened in the same way? It currently reads "30% bonus, short-notice
>    chair access and complimentary treatments every visit."
>
> And a reminder: www.ngcanarywharf.co.uk still shows the 123-reg holding page. To point it at the new site, the
> nameservers need changing in your 123-reg account (I sent them on 22 November). I'm happy to go through it with
> you on a call if that's easier.
>
> Best wishes,
> Stuart

## 2026-12-07: Hair Studio, You Unlimited, the consultant's refresh

Two emails and her marketing consultant's copy (sections 1–5 with mock-ups, "Unstoppable"), plus the new logo.

- **Positioning.** "Hair Studio", not "family hair salon" or "hair & grooming": a business hub for everyone. The logo
  reads HAIR STUDIO at the top and N&G CANARY WHARF LTD. at the bottom (round blue badge). Until she sends the
  original file, the site uses a cut-out of the mock-up photo.
- **Upper page.** The consultant's sections are the structure: Hero, You Unlimited, The Salon, The Floor, Menu &
  Bookings. Her adjustments:
  - No "Unit 38C" anywhere. Wayfinding: "Centre of Main Mall, Jubilee Place: head one floor up to the Mezzanine
    level by the escalator, right behind Café Brera", keeping "not in the passage by Wagamama".
  - Titles: Svetlana Senior Stylist; Viktoria, Ines and Anca Senior Stylist & Colourist; Alex Precision Barber.
    Ownership isn't highlighted (so not "Founder Svetlana").
  - No children's or water-spray copy in the intros. Children's cuts stay in the price list only.
  - "Subject to final confirmation" only once, in the footer.
- **8am morning reset.** The 8am weekday opening and a 30-minute cut with hot towel are in the spotlight. The
  complimentary wash, 5-minute head massage and hot towel on request are highlights, not fine print.
- **No Chat Cut.** Her name for the "Silent appointment" booking preference. Free, on any service.
- **Call or ask.** Next to every Book button (and on the mobile sticky bar): call 020 7512 9890 or ask a quick
  question by email.
- **Student offer.** Monday to Friday only, never at weekends (2pm – 5pm, as before). The booking system already
  applies it on weekdays only; the wording now says so.
- **Menu.**
  - Men's longer hair cut 45 min, £50. Skin fade 45 min, £45. Men's Personalised Hair Design & Cut 45 min, £45.
  - Women's cuts 1 hour at £70 / £80 / £90, booked as short, medium or long hair (three services, so the price
    online is exact).
  - Women's Personalised Hair Design & Cut 1 hour, from £75, +£5 per length (taken as £75 / £80 / £85).
  - "Before booking, you have to come in for a free pre-patch test" under roots and full-head colour only.
- **You Unlimited** replaces the memberships. Clients top up credit upfront and get bonus credit, spent on any
  service and retail:
  - Junior: pay £150, get £165 (+10%).
  - Executive: pay £300, get £345 (+15%), with priority peak-hour booking.
  - Founder: pay £500, get £625 (+25%), with priority booking and a complimentary deep treatment.
  - Angel: pay £1,000, get £1,300 (+30%), with short-notice chair access and complimentary treatments every visit.
  - The perks are applied by the team; the booking system keeps the credit balance (a prepaid-credit feature in
    Ajenzia, built for this).
  - The four men's clubs and the blow-dry package are retired (decision, 7 Dec). Memberships already sold keep
    counting.
- **UX notes (consultant).** Menu as category tabs on mobile; booking perks instead of 1–2–3–4 steps; a sticky
  "Book your chair" on mobile; step-free lift access to the Mezzanine in the footer.
- **Stylist photos** come one by one on WhatsApp; each is added to the stylist's page in the Ajenzia admin.

### Reply (draft, 7 Dec, after the build)

> **Subject:** Re: Hair Studio and You Unlimited
>
> Hi Svetlana,
>
> Thank you, and thanks to your consultant: the new copy reads really well, and it's now on the site.
>
> **What's changed**
>
> - **Hair Studio.** The new round logo is in the header, the footer, the browser tab and link previews. The page
>   follows your consultant's sections in order: Hero, You Unlimited, The Salon, The Floor, and Menu & Bookings.
> - **8am morning reset.** The hero leads with the 8am weekday opening and the 30-minute cut with hot towel. The
>   complimentary wash, head massage and hot towel on request are shown as highlights.
> - **Finding us.** No Unit 38C anywhere. The directions now read "Centre of the main mall, Jubilee Place: head one
>   floor up to the Mezzanine level by the escalator, right behind Café Brera", still saying we're not in the passage
>   by Wagamama.
> - **The team.** Svetlana Senior Stylist; Viktoria, Ines and Anca Senior Stylist & Colourist; Alex Precision Barber.
>   "Book chair" on each stylist books with that person.
> - **Menu.** Category tabs, with the new timings and prices: men's longer hair cut 45 min £50, men's Personalised
>   Hair Design & Cut 45 min £45, women's cut & finish 1 hour at £70 / £80 / £90 (short, medium and long hair), and
>   women's Personalised Hair Design & Cut 1 hour from £75. The free patch-test line is under roots and full-head
>   colour only. No children's copy in the intros (children's cuts stay in the price list).
> - **No Chat Cut** replaces "Silent appointment" when booking.
> - **Book your chair.** On mobile, the sticky bar says Book your chair and has a call button. Next to booking there
>   are buttons to call 020 7512 9890 or ask a quick question by email.
> - **You Unlimited** replaces the men's clubs and the blow-dry package, on the site and in the Terms: Junior,
>   Executive, Founder and Angel, with what each one gives you to spend. Clients' credit balances show in My account,
>   and memberships already sold keep counting.
> - **Student offer.** Now says Monday to Friday only, 2pm to 5pm, never at weekends.
> - **Footer.** "Subject to final confirmation" now appears only once, and the footer shows the company details and
>   step-free access.
>
> You can see it all at https://d3pgslnze1o1uf.cloudfront.net.
>
> **A few things to check with you**
>
> 1. **Logo.** Could you send the original logo file (a PDF, SVG or PNG with a transparent background)? For now
>    I've cut it out of the photo you sent.
> 2. **Women's cuts.** What counts as short, medium and long hair for the £70 / £80 / £90 prices? And for the
>    Personalised Hair Design & Cut, I've taken "+£5 per length" as £75, £80 and £85. Is that right?
> 3. **You Unlimited terms.** I've drafted these in the Terms for you to check:
>    - Credit is for the person who bought it. It can't be passed on or exchanged for cash.
>    - Tips can't be paid with credit.
>    - A top-up bought online can be cancelled within 14 days. We refund the unspent part of what was paid.
>    - After 14 days, credit isn't refundable, except in a genuine emergency, which you'd look at case by case.
>
>    Are you happy with these? Should credit expire, for example after 12 or 24 months? And what do the
>    "complimentary deep treatment" (Founder) and "complimentary treatments every visit" (Angel) include?
> 4. **Access.** The site says there's step-free lift access to the Mezzanine and parking at Jubilee Place. Can you
>    confirm both?
> 5. **Quick questions.** "Ask a question" goes to info@ngcanarywharf.co.uk. If you'd like it to open WhatsApp
>    instead, send me the number.
>
> Send the stylist photos whenever they're ready and I'll add each one to the team page.
>
> Best wishes,
> Stuart

## 2026-12-03 (her reply): children's wash, hot towel on request, timings, massages, men's colour

Her reply to the draft below. The prices for Highlights and men's colour stay as set.

- **Children's cuts.** Boys' and girls' cuts have no basin wash: the stylist uses a water spray when needed. Their
  descriptions say so. The toddler haircut is unchanged.
- **Hot towel.** Complimentary on request for adult haircuts. The wash/rinse and 5-minute head massage stay
  included. The home price list says so.
- **Timings.** T-section highlights 45 minutes, half head 1 hour, full head 1 hour 15. Toner 15 minutes.
- **No booking into processing time.** Highlights, bleach and full colour block the stylist for the whole
  appointment, because reaction times vary too much. The system already works this way: it has no processing gaps.
  The team adds styling time for a full head or a finish themselves when booking in. If processing gaps are built
  (bookable-agent `docs/clients/ng-canary-wharf.md`, 5a), they apply only to tint/colour that she or Anca lead.
- **Massages.** The complimentary 5-minute head massage is part of every adult cut, and everyone gives it. The
  bookable 15-minute head massage (£25) and 30-minute massage are with Svetlana only for now, while she finishes
  her training. The 30-minute massage is renamed "Neck, shoulders & head massage" (£40).
  - A visit has one stylist. So a cut with a massage added can only be booked with Svetlana.
  - A client of another stylist books the massage as a separate appointment.
- **Men's colour.** Alex joins Svetlana, Anca, Ines and Viktoria; she will train him.
- **Men's highlights.** By consultation, not a menu item. The Colour consultation & patch test description says so.

### Reply (draft, 3 Dec, second)

> **Subject:** Re: Highlights, men's colour, massage and photos
>
> Hi Svetlana,
>
> Thank you, all done:
>
> 1. **Children's cuts.** Boys' and girls' cuts now say that we don't wash children's hair at the basin and use a
>    water spray when needed. The toddler haircut is unchanged. Adult cuts now say the hot towel is complimentary on
>    request.
> 2. **Timings.** Highlights are now 45 minutes (T-section), 1 hour (half head) and 1 hour 15 (full head), and toner
>    is 15 minutes. The system never books another client into colour or highlights: the stylist's whole appointment
>    stays blocked, so you can add any styling time yourselves when you book in. If we later let short services fit
>    into processing time, it will only be for tint/colour that you or Anca lead.
> 3. **Massages.** The 15-minute head massage and the 30-minute neck, shoulders and head massage (renamed from
>    "back, shoulder & head") can now be booked with you only. One thing to know: a client books one stylist for
>    their visit, so a client who adds a massage to a haircut will be booked with you for both. A client who wants a
>    cut with Ines, for example, can book the massage with you as a separate appointment.
> 4. **Men's colour and highlights.** Alex can now be booked for men's colour. Men's highlights aren't on the
>    menu; the colour consultation says they're by consultation.
>
> You can see the changes at https://d3pgslnze1o1uf.cloudfront.net and in your admin at https://www.ajenzia.com.
>
> Best wishes,
> Stuart

## 2026-12-03: adults-only hot towel, highlights, men's colour, toner, massage, photos

Her message of 3 Dec, with Toner added after it. Defaults we've taken are marked "to confirm".

- **Hot towel and head massage.** Adults' haircuts only. Boys' and girls' cuts include the wash/rinse, and the
  toddler haircut includes neither. The home price list says so.
- **Highlights.** A Highlights section (women's menu, colourists, 50% deposit, patch test): T-section from £140,
  Half head £160, Full head £180. Durations of 1½, 2 and 2½ hours are ours, to confirm.
- **Toner.** £40, in Colouring, on its own or added to highlights. Booked as 30 minutes (to confirm).
  Balayage still includes toner.
- **Men's colour** on the men's menu, not Colouring, with the same patch-test rule:
  - Semi-permanent: £40, 30 minutes in the chair (15 to apply, up to 15 to develop) plus 15 minutes kept free
    after it to rinse and dry. The stylist is blocked for 45 minutes.
  - Permanent: from £45 by length, 45 minutes (15 + 30 developing) plus the same 15 minutes. The stylist is
    blocked for an hour.
  - The 15 minutes after is a buffer: the stylist's diary is blocked for it, but it isn't part of the client's
    appointment time. With a cut after the colour, the cut starts after the buffer.
  - Svetlana, Anca, Ines and Viktoria (to confirm whether Alex does it too).
- **Colouring** (renamed from "Colour & highlights") is on the women's menu; men see their own colour services.
- **Massage.** A new section: Head massage £25 (15 min), and Back, shoulder & head massage £40 (30 min), on their
  own or added to any adult appointment. Every stylist (to confirm).
- **Stylists' photos.** The home page has a "Meet the team" section showing each stylist's photo from the booking
  system, with their initial until there is one. Each stylist can add their own from the admin (My profile, from
  their phone too), she can add them on each stylist's page, or she sends them to us (WhatsApp is fine) and we
  upload them. Replaces "she emails them" (30 Nov).

### Reply (draft, 3 Dec)

> **Subject:** Re: Highlights, men's colour, massage and photos
>
> Hi Svetlana,
>
> Thank you, these are all now on the booking site and in your admin:
>
> 1. **Hot towel and head massage.** These are now for adult haircuts only. Boys' and girls' cuts include the wash/rinse,
>    and the toddler haircut includes neither.
> 2. **Highlights.** A new Highlights section: T-section from £140, Half head £160, Full head £180. They have the same
>    patch-test rule and 50% deposit as colour.
> 3. **Toner.** £40 in the Colouring section, booked on its own or added to highlights.
> 4. **Men's colour.** Semi-permanent colour (£40) and permanent colour (from £45) are now listed with the men's
>    services. A men's cut can be added after them. Colouring and Highlights are on the women's menu.
> 5. **Massage.** A new Massage section: the 15-minute head massage (£25) and the 30-minute back, shoulder and head
>    massage (£40), booked on their own or added to any adult appointment.
>
> **The 45-minute block for colour.** Each men's colour has 15 minutes kept free after it for rinsing and drying.
> Your stylist's diary is blocked for that time, so nobody can book into it, but the client's appointment doesn't
> show it.
> - **Semi-permanent:** 30 minutes (15 to apply, up to 15 to develop) plus the 15 minutes after, so 45 minutes in
>   all.
> - **Permanent:** 45 minutes (15 to apply, 30 to develop) plus the same 15, so an hour in all. 45 minutes alone
>   wouldn't leave time to rinse and dry.
>
> If a client adds a cut, it starts after the rinse. If you'd rather the permanent colour blocked exactly 45 minutes,
> or the buffer were longer or shorter, it's one number to change. You can change it yourself in your admin
> (Services → the colour → "Clearing after").
>
> **Photos.** The home page now has a "Meet the team" section. Each stylist's photo shows there and when clients
> choose a stylist, with their initial until a photo is added. There are three ways to add them:
> - each stylist adds their own when they log in (My profile → Photo; it works from a phone);
> - you add them on each stylist's page in your admin;
> - you send them to me on WhatsApp and I'll upload them.
>
> A head-and-shoulders photo in good light works best.
>
> **Keep in touch.** When clients book, they're now asked whether they'd like news and offers from N&G by email and
> by text, with both boxes unticked. They never have to tick one to book, and they can change their minds in My account.
> Booking confirmations and reminders still go to everyone. Nothing is sent yet, but from opening you'll be building a
> list of people who've said yes. The privacy page explains this.
>
> A few things I've set that you may want to change:
> - **Highlights:** I've booked them as 1½ hours (T-section), 2 hours (half head) and 2½ hours (full head).
> - **Toner:** I've booked it as 30 minutes.
> - **Men's colour:** you, Anca, Ines and Viktoria can be booked for it. Should Alex be too?
> - **Massages:** every stylist can be booked for them. Is that right?
> - **Highlights for men:** they're on the women's menu only. Should men be able to book them as well?
>
> You can see the changes at https://d3pgslnze1o1uf.cloudfront.net and in your admin at https://www.bookableagent.com.
>
> Best wishes,
> Stuart

## 2026-12-03: marketing permission (our decision, to tell her)

Not her decision yet; ours, to explain and confirm with her.

- **Keep in touch.** From opening, the booking details step asks "Keep in touch with N&G Canary Wharf: receive news
  and offers, invitations to review us and suggestions for when to book again", with an **Email** and a **Text
  message** box, both **unticked**. Booking never needs a tick. Customers change it on My account, and every
  marketing message will carry an unsubscribe link. Messages about bookings (confirmations, reminders) are separate
  and carry on whatever they choose.
- **Why unticked.** Her privacy page says "We don't send marketing unless you've said yes", and explicit consent
  needs no legal check. UK law also allows the email box to start ticked for customers who are booking (the "soft
  opt-in"), and the system supports it, but its wording needs checking before it's used, and review invitations
  wouldn't be covered by it. It can be switched on later in Marketing → Settings.
- **Nothing is sent yet.** Collecting permission from day one means she'll have a list to email when sending is
  ready. Staff record what customers say at the desk or on the phone (with a note), on the customer's page or when
  booking.
- **Privacy page** now names the marketing purposes and how to unsubscribe.

## 2026-12-02: clubs, beard trim team, hot towel and head massage, phone, start date

Her answers to the 1 December points.

- **Club visits.** Confirmed: the clubs' "back & sides" visits are the £30 **Clipper cut (grades 2+, blended)**,
  as set (skin-fade clients' cuts are blended with razor detailing, not a single-grade pass).
- **Beard trim & styling.** Everyone except Anca: Svetlana, Ines, Viktoria and Alex.
- **Clipper cut length.** 15 minutes is right for both the £25 Back & sides and the £30 Clipper cut.
- **Hot towel and head massage.** Every haircut also includes a complimentary hot towel on the face and a
  5-minute head massage, alongside the wash/rinse: in each cut's description and on the home page's price list.
- **Text number.** Don't confirm 020 7512 9890 for the texts' "Questions? Call" line yet: the liquidators'
  appointment takes effect 2 Dec and the transfer of the salon's assets and number is being finalised. She will
  confirm the number.
- **Start date.** No confirmed opening date; realistically early January 2027. She will confirm.

### Reply (draft, 2 Dec)

> **Subject:** Re: Club visits, beard trim and your other answers
>
> Hi Svetlana,
>
> Thank you for getting back to me on all of these. Everything is now updated on the booking site and in your admin:
>
> 1. **Club visits.** These stay on the £30 Clipper cut (grades 2+, blended), as you said.
> 2. **Beard trim & styling.** You, Alex, Ines and Viktoria can now be booked for it, on its own or with a men's
>    service. Anca isn't offered it.
> 3. **Clipper cut length.** Both the £25 Back & sides and the £30 Clipper cut stay at 15 minutes.
> 4. **Text message number.** No problem, we'll wait for you. Texts are switched off on your live system for now.
>    We'll only switch them on once you've confirmed the salon's number.
> 5. **Start date.** Thank you, we've noted early January. Until then the system stays in test mode, so you and the
>    team can keep trying it: bookings made there are test bookings and no real payments are taken. When the date
>    is set, we'll take you through switching to live payments.
>
> **Hot towel and head massage.** Every haircut description now says it includes a complimentary wash/rinse, a hot
> towel on the face and a 5-minute head massage. The price list on the home page says the same.
>
> One quick question: we've added this to the children's haircuts too, as you said every haircut. Would you like
> the hot towel and head massage for the boys' and girls' cuts as well, or only for adults? The toddler haircut
> doesn't include it.
>
> You can see the changes at https://d3pgslnze1o1uf.cloudfront.net. You can also see them in your admin at
> https://www.bookableagent.com. The site will move to www.ngcanarywharf.co.uk nearer the opening.
>
> Best wishes,
> Stuart

## 2026-12-01: clipper cuts, beard trim, Silent appointment, texts

From her check of the booking site and menu. Full mapping in bookable-agent's `docs/clients/ng-canary-wharf.md`.

- **Clipper cuts.** The £25 two-number cut becomes two 15-minute services: **Back & sides (grades 0–1.5)**, £25,
  one grade with no blending; and **Clipper cut (grades 2+, blended)**, £30, two or more grades from 2. The same
  IDs as before (`mens-two-number`, `mens-graded`), so the clubs keep counting; their "back & sides" visits are
  on the £30 Clipper cut, to confirm with her.
- **Wash/rinse.** Every cut includes a complimentary wash/rinse: in each cut's description, and once on the
  home page's price list.
- **Beard trim & styling.** From £20, 15 minutes, on its own or added to a men's service (Alex, until she says
  who else). The 50% deposit on the £20 gives her £10 (£30 with a £40 cut).
- **Silent appointment.** A booking preference (no time, no price) ticked on the details step; signed-in
  clients can keep it on their account. Shown on the booking in the Diary.
- **Texts.** Confirmations, the day-before reminder and changes are texted to clients' mobiles (from
  "NGCanaryWh"), which covers clients she books by phone with no email.

## 2026-11-30: the team, logins to try the system

- **Team.** Five stylists, replacing the placeholder team (in bookable-agent's N&G fixture and the mock catalogue):
  Svetlana (Owner, unisex stylist, colourist, toddlers and kids), Ines and Viktoria (unisex stylists, root tint /
  root colour, kids), Alex (barber, kids), Anca (unisex stylist, colourist, kids).
- **Read from her descriptions (to confirm):** "unisex" = men's cuts (not skin fade), women's cut, blow-dry, both
  Personalised Hair Design & Cut and deep treatment; "Root Tint / Root Colour" = Roots colour and the consultation
  only; colourists (Svetlana, Anca) also do full colour, balayage and Nanoplasty; skin fades with Alex only; Alex's
  kids are boys' haircuts only; toddlers with Svetlana only (as before).
- **Working days** not given: placeholders (each covers a demo stylist's days, so the week is covered).
- **Logins.** She tries the system on production (test-mode bookings, simulated payments): an Owner login for her,
  and she invites her stylists herself from Stylists → Login. Staging stays ours, with no logins for the team.
- **Photos.** She emails them (JPEG/PNG under 5 MB, or a Drive link); we upload them on each stylist's page.

## 2026-11-26: toddler and children's haircuts, patch test, terms, email

- **Toddler haircut.** 18 months to 4, only with Svetlana, 15–20 minutes (booked as 20). £10 deposit to book;
  the price is agreed in the salon once she has seen the child, and the £10 counts towards it. Built as a price
  agreed in person (`priceAgreed` in the booking system): the site shows "£10 deposit · price agreed in the salon"
  and no made-up total, and staff enter the agreed price on the booking (Set price…) before taking the rest. Staff
  can also change a "from" price on a booking to what it came to (Change price…).
- **Boys' and girls' haircuts.** 30 minutes each.
- **Patch test.** Mandatory for first-time colour clients: a free patch test first (call, come in, or book the
  Colour consultation & patch test online), with the colour at least 24 hours after it. Colour clients she knows
  sign a waiver instead. Neither: no colour, any deposit refunded. The booking system now enforces it: colour
  online needs a signed-in customer with a patch test (or a consultation booked) 24 hours before, or a waiver,
  recorded by staff. A colour service, once chosen, says where the customer stands from what they have on record
  (`needsFirst`, `/me` records): their options when nothing counts (book the free consultation first, sign in,
  call), the earliest time when a patch test is under 24 hours old or still to come, or that they're all set.
  A refused booking goes back to that note.
- **Terms complete.** §6 patch tests, §7 refunds after 14 days (none for unused visits unless we can't provide
  the service; emergencies case by case), §9 if we cancel (a new time, ideally within 10 days, or a full refund;
  visits credited back). No "To confirm" left; still a draft until a solicitor reviews it.
- **Email.** Google Workspace for info@ngcanarywharf.co.uk. `infra/dns.yml` has its MX and SPF records behind
  `GoogleWorkspace=true`, for when the mailbox exists; DKIM comes from her Google admin console.
- **Student offer.** Haircuts only, not colour or other services (as built). Adults' haircuts only: children's haircuts taken off it (our call, 26 Nov).

Still open with Svetlana: her full price list, the logo, her own working days and services.

## 2026-11-24 (second batch): blue buttons, walk-ins, children, hair types, blow-dry, terms

- **Brand.** The royal blue is the signature accent: the booking buttons ("Book now", "Book an appointment" and
  the booking steps) are the logo blue `#1e4687`, slightly lighter `#2d5ba7` on hover.
- **Deposits and walk-ins.** 50% deposit on every online booking, except membership/package visits and walk-ins
  when there's a free slot. Walk-ins aren't guaranteed, especially at lunchtime and in the evening; booking ahead,
  even the same day, is recommended. Membership and package visits still need booking (no deposit).
- **Children.** Children's prices up to 12; from 13, adult prices (hair type and time). Boys' haircut £30, girls'
  haircut from £40. Svetlana takes children from 18 months (the toddler haircut, only with her); the other
  stylists from about 4–5, once they can sit on their own. Svetlana is now on the demo team (Mon–Fri, assumed).
- **Hair types.** Not mainly Asian hair: all hair types and modern precision techniques across the team (razor
  cutting, texturing, thinning, chopping). Replaces the positioning line of 23 Nov.
- **Blow-dry.** £50, any length or style, premium products.
- **Blow-dry package.** 4 blow-dries paid upfront for £180 (save £20 on 4 at £50), valid 1 month, a few days'
  flexibility at the salon's discretion (staff can move the end date). No free 5th, no "no expiry".
- **Terms confirmed.** Late arrival limit 10 minutes (let us know early); complaints within 7 days; late cancel
  or no-show within 24 hours: deposit kept / membership visit used; memberships and packages non-transferable
  and not for cash. Still marked "To confirm": patch-test refusal, refunds after 14 days, the salon cancelling.

Toddler haircut length, girls' haircut length and the remaining terms: answered on 26 Nov (above).

## 2026-11-24: hours, Instagram, memberships, deposits, menu, Family Visit, brand

Svetlana's answers to the open questions. Full mapping in bookable-agent's `docs/clients/ng-canary-wharf.md`.

- **Weekends.** Sat–Sun 10:00–18:00 stand ("Open 7 days" stays).
- **Instagram.** @ng_canarywharf, linked from Contact.
- **Back & sides.** "Full haircut" is the Men's standard cut (£40); "back & sides" is the Graded cut / clean-up
  (£30), used between full cuts by skin fade clients.
- **Memberships** become four **clubs** (Junior, Executive and Founder are dropped). One upfront payment, a
  fixed term, no renewal or Direct Debit, visits tracked with the last (free) visit shown clearly:
  - Skin Fade Club, 3 months: 2 skin fades + 2 back & sides + a 5th back & sides free, £150 (worth £180)
  - Classic Club, 3 months: 5 men's haircuts, £170 (worth £200)
  - Exclusive Club, 6 months: 6 men's haircuts, £190 (worth £240)
  - Premium Club, 12 months: 13 men's haircuts, £420 (worth £520)

  Sold in the salon first; online buying later. Only the Skin Fade Club has a free visit; Classic,
  Exclusive and Premium are a saving for paying upfront (their prices don't fit a free last cut), so the site
  shows the saving, not a "free" visit (3 Dec).
- **Deposit.** 50% on **every** online booking (not only colour). Not on bookings made in the salon or by
  phone, nor on membership/package visits.
- **Menu.** The old site prices are replaced by her updated price list (her business plan is coming). Colour
  for now: Roots colour from £70, Full head colour from £95. T-section, half and full head highlights are off
  the menu until then, and so are the buzz cut and beard trim (prices never confirmed by her).
- **Deep treatment** can be added to a cut, blow-dry or colour in the same visit.
- **Family Visit.** 15% off haircuts and blow-dries for 3 or more family members on the same day (not colour);
  trusted, confirmed on the day; the larger discount applies, never both. Applied by staff at the desk.
- **Walk-ins.** Always welcome; online shows available times, nothing held back.
- **Late opening (to 20:00).** She decides the days (often Thu/Fri, Christmas) and tells us ahead; staff open
  those slots as extra hours in the admin app.
- **Brand.** Vibrant royal blue accents to match the coming logo (the site's gold accent is now the logo's royal blue,
  `#1e4687`). Logo received 24 Nov (a screenshot; a transparent PNG or SVG is needed to put it on the site).

Still open with Svetlana: her full price list, the logo, the email provider, the cancellation/terms points,
which services the student offer covers (blow-dry price and package settled in the second batch).

## 2026-11-23: contact, hours, menu, offers, company details

Two emails from Svetlana, plus a table of the men's memberships. The full breakdown and the platform gaps are
in bookable-agent's `docs/clients/ng-canary-wharf.md`.

- **Contact.** Phone 020 7512 9890 (being transferred through the liquidator). Email: she wants a mailbox on
  the domain, e.g. **info@ngcanarywharf.co.uk**, on her phone and linked to the POS. The site now shows
  info@ (it replaces hello@). Link Instagram (handle still to come); Google Business Profile later.
- **Address.** Lead with the **Mezzanine Floor**, not the unit number. Directions: main central hall of
  Jubilee Place, behind Café Brera, near Starbucks and Pret, up the escalator from the main walkway; not
  the passage by Wagamama.
- **Hours.** Mon–Fri 08:00–19:00, Thu/Fri possibly to 20:00. Bank holidays usually 11:00–18:00. Longer hours
  over Christmas (to about 20:00/20:30), to be confirmed. Weekends weren't restated, so the site keeps
  Sat–Sun 10:00–18:00 and "Open 7 days" until she confirms.
- **Positioning.** "Family Hair Salon": warm, clear, easy to read. Highlight precision Asian hair styling and
  technical cutting (chopping, texturing, thinning, crops), and cuts from a reference photo.
- **Menu.** One price tier for all stylists. Women's cut & finish from £70 (£70–£90 by length and thickness);
  blow-dry from £40 (to £55); colour / regrowth from £70 (about 30 min applying, then 40–45 min developing);
  balayage from £180 (2.5 h or more); Nanoplasty (organic, formaldehyde-free smoothing) from £250, replacing
  keratin; deep treatment from £40 (to £50, about 30 min); Personalised Hair Design & Cut from £45 men / £75
  women, price agreed in advance.
- **Deposit.** 50% of the "from" price on online bookings. Extra work, toner or product is agreed with the
  client and paid in the salon. Applied to colour, highlights and Nanoplasty (assumed, to confirm).
- **Patch test.** Ideally 48 hours before colour, at least 24 hours. For an urgent booking, a client who has
  had colour before can sign a waiver.
- **Offers.**
  - Blow-dry package: £180 for 4, the 5th free, no expiry.
  - Men's haircut memberships, men's cuts only, one payment upfront (no Direct Debit), unused visits expire at
    the end of the term, Wallet pass with QR check-in:
    Junior 3 months, 5 visits (3 full cuts + 2 back & sides), £162;
    Executive 6 months, 10 visits (6 + 4), £306;
    Founder 12 months, 20 visits (12 + 8), £576.
  - Family Visit: 15% off for 3 or more family members on the same day, not combined with other discounts.
  - Student offer (to highlight): 10% off haircuts Mon–Fri 14:00–17:00 with a valid student ID, not combined
    with other discounts or memberships.
- **Footer.** N&G CANARY WHARF LTD, company number 17349131, registered office 124–128 City Road, London
  EC1V 2NX.
- **Privacy.** Retention agreed: client records 2 years after the last visit, payment records 6 years (the
  privacy page already says this).
- **Domain.** She will switch the 123-reg nameservers to Route 53 when ready to go live.
- **Email.** Still to choose a provider (Google Workspace or Microsoft 365 suit a phone and most POS
  systems). Once chosen, add its MX, SPF, DKIM and DMARC records to `infra/dns.yml`.

Open with Svetlana: weekend hours, the Instagram handle, which menu items are "full haircut" and "back &
sides", which services take a deposit, the unlisted colour services and prices, whether Junior is for
children, and the email provider.

## 2026-11-22: payments, payment provider, domain

### 1. Payment flow and stylist payouts

- **All customer payments go into one central account** belonging to N&G Canary Wharf Ltd. That covers
  online colour deposits and payments taken in the salon.
- **The salon pays stylists itself**, outside the platform. No per-stylist payouts or split payments are needed.
- **Tips (gratuities) are recorded per stylist, as their own line item**, completely separate from service
  revenue, so that 100% of each tip goes to that stylist.

What this means for us:

- This fits the backend design (`docs/backend.md` §8.1): the tenant is one Stripe Connect account, with no
  per-provider connected accounts.
- Tips are a new requirement. A tip must be recorded with its stylist (`providerId`) and kept apart from the
  service amount, both in our `Payment` records and in reports ("tips per stylist" for a period, so payroll
  can pay them out). It must not be counted as service revenue, and no platform fee should be taken on it.
- UK context: the Employment (Allocation of Tips) Act 2023 already requires employers to pass on all tips,
  keep a written tipping policy and keep tip records for 3 years. Per-stylist tip records help the salon
  comply with that.

Status (2026-11-22): **tips are done for payments taken in the salon** (bookable-agent). Staff enter a
tip for each stylist when they record a cash or card-machine payment, or add a tip on its own once the booking
is paid. Finances shows total tips, split by cash and card machine, tips per stylist for payroll, and the tip
on each payment, including in the CSV. Tips never count as takings or sales.

Status (2026-11-23): **Stripe card readers are built** (bookable-agent, design §8.8). The owner pairs a reader
on the Payments page, and staff send the amount from a booking. The reader asks for a tip (10 / 12.5 / 15%),
which is shared between the stylists on the booking by the price of their services, into the same per-stylist
tip records. Still to check with a real reader: on-reader tipping in GBP. Online tips are not built yet.

### 2. Payment provider: Stripe

- Stripe for online bookings and deposits **and** for payments in the salon.
- In-salon card payments mean **Stripe Terminal** (a card reader in the salon). That's new scope: the backend
  design currently only lets staff *record* a card-terminal payment by hand (§8.2). Terminal readers can
  ask for a tip on screen, which fits the per-stylist tip requirement.

### 3. Domain: ngcanarywharf.co.uk

- Svetlana registered **ngcanarywharf.co.uk** with **123-reg**, in the name of N&G Canary Wharf Ltd.
  (Her email linked it through a Google redirect URL. The domain itself is `ngcanarywharf.co.uk`.)
- If the liquidator later transfers the old Nicholson & Griffin domain to the company, it will **redirect**
  to ngcanarywharf.co.uk.

To connect it to the site (CloudFront, `infra/site.yml`):

- Preferred: **delegate DNS to Route 53** in the Canary Wharf Salon AWS account. We create a hosted zone and
  send her the four nameservers, and she sets them on the domain in 123-reg. After that we manage everything:
  the ACM certificate validation (us-east-1), the apex and `www` alias records to CloudFront, and later the
  email records (MX/SPF/DKIM/DMARC) for sending booking emails. A CNAME can't be used at the apex
  (`ngcanarywharf.co.uk` without `www`), which is why delegating is simpler than adding records in 123-reg.
- Alternative: she keeps DNS at 123-reg and adds the records we send her (the certificate validation CNAMEs
  and a `www` CNAME to CloudFront), and 123-reg forwards the apex to `www`.
- **Before moving the nameservers**, check whether she uses email on the domain through 123-reg. If she does,
  its MX records have to be copied into Route 53 first.

Status (2026-11-22):

- Decision: delegate to Route 53. The site's canonical host is **`www.ngcanarywharf.co.uk`**, and the apex
  `ngcanarywharf.co.uk` redirects to it.
- Hosted zone created by the `canary-wharf-salon-dns` stack (`infra/dns.yml`, zone `Z01045481U8YIZF1ZRA0E`).
  Nameservers for Svetlana to set in 123-reg:
  `ns-1446.awsdns-52.org`, `ns-335.awsdns-41.com`, `ns-1708.awsdns-21.co.uk`, `ns-990.awsdns-59.net`
- Current DNS at 123-reg (`ns11/ns12.domaincontrol.com`) has only parking A records, with no MX or TXT
  records, so nothing needs copying across.
- Ready to deploy (README, "Custom domain"): the certificate stack (`infra/cert.yml`, us-east-1), and the
  domain, alias records and apex → `www` redirect in `infra/site.yml`. These are waiting for Svetlana to switch
  the nameservers.
- Open: **the email shown on the site (now info@ngcanarywharf.co.uk, 23 Nov) has no mailbox.** The domain has no MX records yet. Ask
  Svetlana which email provider she wants (Google Workspace, Microsoft 365 or 123-reg email), then add its MX
  and SPF records in Route 53.
- Open: when production moves from demo mode to the live booking API, add `https://www.ngcanarywharf.co.uk`
  to the live API key's allowed origins (admin app → Settings → API keys).
