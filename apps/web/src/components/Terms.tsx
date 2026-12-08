import { useEffect } from "react";
import { Link } from "../router";
import { salon, youUnlimited } from "../data/content";

/**
 * Booking terms: appointments, deposits, cancelling, salon credit and memberships. DRAFT for the salon to review
 * (from the "N&G Canary Wharf: Booking terms (draft)" doc). Every point is agreed with the salon (26 Nov 2026);
 * shown with a draft banner until a solicitor has reviewed them.
 */
export default function Terms() {
  useEffect(() => {
    document.title = `Booking terms | ${salon.name}`;
  }, []);

  const h2 = "mt-10 mb-3 font-serif text-2xl";
  const list = "list-disc space-y-2 pl-5";
  const th = "border-b border-line py-2 pr-4 text-left font-medium";
  const td = "border-b border-line py-2 pr-4 align-top";
  return (
    <article className="mx-auto max-w-2xl px-4 py-12 leading-relaxed text-ink sm:px-6">
      <p className="text-sm">
        <Link to="/" className="text-muted underline underline-offset-2 hover:text-accent">
          ← {salon.name}
        </Link>
      </p>
      <h1 className="mt-6 font-serif text-4xl">Booking terms</h1>
      <p className="mt-4 rounded-xl border border-accent bg-white px-4 py-3 text-sm">
        <span className="font-medium">Draft for review.</span> These terms aren't in force yet: they are being reviewed before
        we open.
      </p>

      <h2 className={h2}>1. About us</h2>
      <p>
        These terms apply when you book an appointment or buy salon credit or a product from {salon.company.name} ("we", "us"), a
        company registered in England and Wales, company number {salon.company.number}, registered office {salon.company.registeredOffice}.
      </p>
      <p className="mt-3">
        Our salon is on the Mezzanine Floor, Jubilee Place, Canary Wharf, London E14 5NY. You can reach us on{" "}
        <a href={`tel:${salon.phone.replace(/\s/g, "")}`} className="underline underline-offset-2 hover:text-accent">
          {salon.phone}
        </a>{" "}
        or{" "}
        <a href={`mailto:${salon.email}`} className="underline underline-offset-2 hover:text-accent">
          {salon.email}
        </a>
        .
      </p>

      <h2 className={h2}>2. Prices</h2>
      <ul className={list}>
        <li>Prices are shown on our website and in the salon, in pounds and including VAT where it applies.</li>
        <li>
          A "from" price is the starting price. The final price depends on your hair's length and thickness and the time needed, and your
          stylist agrees it with you before starting.
        </li>
        <li>All our stylists work at the same prices.</li>
        <li>
          Extra work or products not in the service you booked (for example toner or a treatment) are agreed with you first and paid in the
          salon.
        </li>
      </ul>

      <h2 className={h2}>3. Booking</h2>
      <ul className={list}>
        <li>You can book online, by phone or in the salon.</li>
        <li>
          Walk-ins are welcome when we have a free slot, but aren't guaranteed, especially at peak times (usually lunchtime and evenings).
          Booking ahead, including on the same day, is the best way to get the time you want.
        </li>
        <li>
          A booking is made in the name and email of the person booking and paying (the account holder). You can book for your children; we
          only keep your details, not theirs.
        </li>
        <li>Children under 16 must be accompanied by a parent or guardian during their appointment.</li>
        <li>
          Children's prices apply up to age 12; from 13, adult prices apply because of hair type and the time needed. Our stylists take
          children from about 4–5, once they can sit comfortably on their own; younger children, from 18 months, can be booked with
          Svetlana (the toddler haircut).
        </li>
        <li>
          We email you a confirmation with a link to change or cancel your booking. Please check the details and tell us straight away if
          anything is wrong.
        </li>
        <li>
          If you sign in with your email when booking, any membership visits you hold are used automatically for the services they cover.
        </li>
      </ul>

      <h2 className={h2}>4. Deposits</h2>
      <ul className={list}>
        <li>
          Every appointment booked online needs a deposit of 50% of the price (for services priced "from", 50% of the starting price).
        </li>
        <li>
          The toddler haircut is the exception: it's booked with a £10 deposit, and its price is agreed in the salon once we've
          seen your child and the cut they need. The £10 counts towards that price.
        </li>
        <li>The rest, and anything agreed at your appointment, is paid in the salon.</li>
        <li>Your booking is held for 10 minutes while you pay the deposit, and confirmed once it has gone through.</li>
        <li>
          If you have You Unlimited credit and book while signed in, you can pay from your credit instead of by card: the whole price,
          or as much of it as your credit covers (at least the deposit), with the rest paid in the salon. Your booking is confirmed
          straight away. If you cancel late, we keep no more than the deposit, and the rest goes back to your credit.
        </li>
        <li>
          No deposit is needed for a service paid with a membership or package visit, or for walk-ins when we have a free slot and bookings
          made in the salon or by phone. Membership and package visits still need to be booked.
        </li>
      </ul>

      <h2 className={h2} id="cancelling">
        5. Changing or cancelling your appointment
      </h2>
      <p>
        You can change or cancel free of charge up to 24 hours before your appointment, online (with the link in your confirmation email) or
        by phone.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className={th}>When</th>
              <th className={th}>Your deposit</th>
              <th className={th}>Membership visit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}>Cancelled 24 hours or more before</td>
              <td className={td}>Refunded in full to your card (usually 5–10 working days), or straight back to your credit if you paid from it</td>
              <td className={td}>Given back</td>
            </tr>
            <tr>
              <td className={td}>Changed 24 hours or more before</td>
              <td className={td}>Moves to the new appointment</td>
              <td className={td}>Moves to the new appointment</td>
            </tr>
            <tr>
              <td className={td}>Cancelled less than 24 hours before</td>
              <td className={td}>Kept</td>
              <td className={td}>Used</td>
            </tr>
            <tr>
              <td className={td}>Not attended (no-show)</td>
              <td className={td}>Kept</td>
              <td className={td}>Used</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul className={`${list} mt-4`}>
        <li>
          Within 24 hours, please call us to change your appointment; we'll help if we can.
        </li>
        <li>
          If you're running late, please let us know as early as possible so we can work around it. If you arrive more than 10 minutes
          late, we may shorten your service or treat it as a missed appointment.
        </li>
      </ul>

      <h2 className={h2}>6. Patch tests</h2>
      <ul className={list}>
        <li>
          A skin patch test is required before your first colour with us, to check for an allergic reaction. It's free: call us or come in
          (or book a Colour consultation &amp; patch test online). Your colour appointment can only start at least 24 hours (ideally 48
          hours) after the test.
        </li>
        <li>
          If you're an existing colour client and your stylist knows the colour suits you, you may sign a waiver instead, confirming you
          accept the risk. We can refuse if we think it isn't safe.
        </li>
        <li>
          If you haven't had a patch test and won't sign the waiver, we won't carry out the colour, and we'll refund any deposit you paid.
        </li>
        <li>Please tell us about any allergies, skin or scalp conditions, or reactions you have had before.</li>
      </ul>

      <h2 className={h2} id="you-unlimited">
        7. You Unlimited salon credit
      </h2>
      <p>You Unlimited credit is paid in full when you top up, and we add the bonus credit straight away.</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className={th}></th>
              <th className={th}>You pay</th>
              <th className={th}>Credit</th>
              <th className={th}>Also includes</th>
            </tr>
          </thead>
          <tbody>
            {youUnlimited.tiers.map((t) => (
              <tr key={t.name}>
                <td className={`${td} font-medium`}>{t.name}</td>
                <td className={td}>£{t.pay.toLocaleString("en-GB")}</td>
                <td className={td}>£{t.credit.toLocaleString("en-GB")}</td>
                <td className={td}>{t.perks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className={`${list} mt-4`}>
        <li>
          Credit can be spent on any service or retail product at N&G Canary Wharf, in part or in full, until it runs out, including when you book
          online while signed in.
        </li>
        <li>
          Priority booking, short-notice chair access and complimentary treatments are arranged by the salon team, subject to availability.
        </li>
        <li>Credit is for the person who bought it. It can't be transferred or exchanged for cash.</li>
        <li>Tips can't be paid with credit.</li>
        <li>
          <span className="font-medium">Your right to cancel:</span> if you top up online, you can cancel within 14 days. We refund the part of
          what you paid that you haven't spent: credit you use comes from what you paid and your bonus in proportion, so
          after spending £55 of a £165 top-up (£150 paid), we refund £100.
        </li>
        <li>
          After 14 days, credit isn't refundable, unless we can't provide the services, or as the law requires. If you have a genuine
          emergency, such as an accident or a serious illness, tell us and we'll look at it case by case.
        </li>
        <li>Memberships and packages bought before You Unlimited keep their visits until the end of their term.</li>
      </ul>

      <h2 className={h2}>8. Offers</h2>
      <ul className={list}>
        <li>
          <span className="font-medium">Student offer:</span> 10% off haircuts Monday to Friday only, 2pm to 5pm, with a valid student ID
          shown in the salon. It isn't available at weekends.
        </li>
        <li>
          <span className="font-medium">Family Visit:</span> 15% off haircuts and blow-dries when 3 or more family members visit on the same
          day. It applies automatically when you book 3 or more people together online ("Family or group"); if you booked separately, tell
          us at the desk. Not colour or technical services. A group booking isn't combined with other offers.
        </li>
        <li>
          Offers can't be combined with each other or with memberships, and can't be applied to past bookings. Only one reduction applies to
          each service: the larger one.
        </li>
        <li>We may change or end an offer, but we'll honour it for appointments already booked with it.</li>
      </ul>

      <h2 className={h2}>9. If we need to cancel</h2>
      <p>
        If we have to cancel your appointment (for example if your stylist is ill and another stylist can't cover), we'll tell you as soon
        as we can. You can choose a new time, ideally within 10 days, or a full refund of anything you paid. If the visit was part of a
        membership or package, it's credited back to your balance.
      </p>

      <h2 className={h2}>10. Your hair, allergies and our responsibility</h2>
      <ul className={list}>
        <li>
          We carry out every service with reasonable care and skill. Results depend on your hair's condition and history, so we can't
          promise an exact result, especially with colour and smoothing.
        </li>
        <li>
          Please tell us about previous colour, treatments, allergies and medical conditions. We may decline or change a service if we think
          it could harm your hair or skin.
        </li>
        <li>
          Nothing in these terms limits our responsibility for death or personal injury caused by our negligence, or anything else the law
          doesn't allow us to limit.
        </li>
      </ul>

      <h2 className={h2}>11. Complaints</h2>
      <p>
        If you're not happy with a service, please tell us in the salon or within 7 days by phone or email, so we can put it right. We'll
        usually offer to redo or adjust the service free of charge first. This doesn't affect
        your legal rights.
      </p>

      <h2 className={h2}>12. Your data and the law</h2>
      <ul className={list}>
        <li>
          How we use your details is explained in our{" "}
          <Link to="/privacy" className="underline underline-offset-2 hover:text-accent">
            Privacy notice
          </Link>
          .
        </li>
        <li>We may update these terms. The version on our website when you book or buy applies to that booking or purchase.</li>
        <li>
          These terms are governed by the law of England and Wales, and the courts of England and Wales can hear any dispute. If you live
          elsewhere in the UK, you can also bring a claim where you live.
        </li>
      </ul>
    </article>
  );
}

