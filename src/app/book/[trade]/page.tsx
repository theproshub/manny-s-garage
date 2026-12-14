import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingFrame } from "@/components/booking-frame";
import { SHOP_AWAY } from "@/lib/away";
import { BUSINESS } from "@/lib/business";
import { TRADE_LOCATION } from "@/lib/trade-location";
import {
  BOOKING_DESTINATIONS,
  BOOKING_TRADE_IDS,
  type BookingTradeId,
} from "@/lib/booking-destinations";

type Params = { params: Promise<{ trade: string }> };

export function generateStaticParams() {
  return BOOKING_TRADE_IDS.map((trade) => ({ trade }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { trade } = await params;
  const dest = BOOKING_DESTINATIONS[trade as BookingTradeId];
  if (!dest) return {};

  const title = `Book ${dest.booking} — Manny's Garage, Fargo ND`;
  const description =
    dest.method.kind === "calendar"
      ? `Pick ${dest.picking} at Manny's Garage in Fargo, ND. The ${BUSINESS.name} calendar, on our page.`
      : `Call Manny's Garage in Fargo, ND to book ${dest.picking}. We take this one by phone.`;

  return {
    title,
    description,
    alternates: { canonical: `/book/${dest.id}` },
    openGraph: {
      title,
      description,
      url: `https://mannygarage.com/book/${dest.id}`,
    },
  };
}

export default async function BookTradePage({ params }: Params) {
  const { trade } = await params;
  const dest = BOOKING_DESTINATIONS[trade as BookingTradeId];
  if (!dest) notFound();

  const where = TRADE_LOCATION[dest.mark];
  const { method } = dest;

  return (
    <main>
      <section className="ledger px-4 pb-2 sm:px-6">
        <div className="tier-prose">
          <Link href="/book" className="book-back figure">
            ← All booking
          </Link>

          <h1 className="press press-lg mt-3">Book {dest.booking}</h1>

          {/* The header fields of the sheet. Each one answers a question the
              visitor has before they touch a calendar — or pick up a phone:
              what am I picking, who is handling it, and where does the work
              happen. */}
          <dl className="form-box book-fields mt-5">
            <div className="form-cell">
              <dt className="field-label">
                {method.kind === "calendar" ? "You are picking" : "You are asking for"}
              </dt>
              <dd className="mt-1 text-sm">{dest.picking}</dd>
            </div>
            <div className="form-cell">
              <dt className="field-label">
                {method.kind === "calendar" ? "Scheduled through" : "Booked by"}
              </dt>
              <dd className="figure mt-1 text-sm">
                {method.kind === "calendar"
                  ? `${BUSINESS.name}${method.takesPayment ? " · payment too" : ""}`
                  : "Phone · the shop"}
              </dd>
            </div>
            <div className="form-cell">
              <dt className="field-label">{where.label}</dt>
              <dd className="mt-1 text-sm">{where.detail}</dd>
            </div>
          </dl>

          {method.kind === "calendar" ? (
            <>
              <div className="mt-6">
                <BookingFrame
                  name={dest.name}
                  calendar={{ url: method.url, takesPayment: method.takesPayment }}
                />
              </div>

              {SHOP_AWAY ? null : (
              <p className="measure mt-6 text-sm text-[var(--ink-muted)]">
                Pick a time and you’re on the schedule. Nothing sits in a form
                waiting on us to read it. Stuck, or not sure this is the right
                one? Just give us a call:{" "}
                <a
                  href={BUSINESS.phone.tel}
                  className="figure underline underline-offset-4"
                >
                  {BUSINESS.phone.display}
                </a>
              </p>
              )}
            </>
          ) : (
            /* No calendar to frame, so the page does not pretend to be one.
               The number is the action, not a footnote under a dead embed. */
            <div className="mt-6">
              <p className="measure">
                We book this one over the phone. Tell us what you need and when
                you want it, and we’ll get you on the schedule before you hang
                up.
              </p>

              <a href={BUSINESS.phone.tel} className="btn-primary mt-5">
                Call {BUSINESS.phone.display}
              </a>

              <p className="measure mt-4 text-sm text-[var(--ink-muted)]">
                Texting that same number works too. Want to see what it costs
                first?{" "}
                <Link href="/quote?for=it" className="underline underline-offset-4">
                  Our prices are here
                </Link>
                .
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
