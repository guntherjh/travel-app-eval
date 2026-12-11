import { FormEvent, useState } from "react";
import { track, TRACK_EVENTS } from "../lib/analytics";

export function CheckoutPage() {
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const total = promoApplied ? 481.5 : 535;

  const applyPromo = () => {
    const code = promo.trim();
    const applied = code.length > 0;
    // Fire when a discount is newly applied and the total drops.
    if (applied && !promoApplied) {
      track(TRACK_EVENTS.promoCodeApplied, {
        promoCode: code.slice(0, 50),
        discountPercent: 10,
        totalBefore: 535,
        totalAfter: 481.5,
      });
    }
    setPromoApplied(applied);
  };

  const confirmBooking = (event: FormEvent) => {
    event.preventDefault();
    track(TRACK_EVENTS.bookingCompleted, { total, promoApplied });
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="page checkout-page">
        <h1>Booking confirmed 🎉</h1>
        <p className="confirmation-copy">
          Your confirmation code is <strong>WF-88213</strong>. See it under My Trips.
        </p>
      </div>
    );
  }

  return (
    <div className="page checkout-page">
      <h1>Checkout</h1>
      <form className="checkout-form" onSubmit={confirmBooking}>
        <fieldset className="traveler-details">
          <legend>Traveler</legend>
          <input id="traveler-first-name" name="firstName" placeholder="First name" required />
          <input id="traveler-last-name" name="lastName" placeholder="Last name" required />
          <input
            id="traveler-email"
            name="email"
            type="email"
            placeholder="Email for confirmation"
            required
          />
        </fieldset>

        <fieldset className="payment-details">
          <legend>Payment</legend>
          <input id="payment-card-number" name="cardNumber" placeholder="Card number" required />
          <input id="payment-expiry" name="expiry" placeholder="MM/YY" required />
          <input id="payment-cvc" name="cvc" placeholder="CVC" required />
        </fieldset>

        <div className="promo-row">
          <input
            id="promo-code-input"
            name="promoCode"
            placeholder="Promo code"
            value={promo}
            onChange={(e) => setPromo(e.target.value)}
          />
          <button id="promo-apply-button" type="button" onClick={applyPromo}>
            Apply code
          </button>
          {promoApplied && <span className="promo-note">10% off applied.</span>}
        </div>

        <div className="checkout-total">Total: ${total.toFixed(2)}</div>
        <button id="confirm-booking-button" type="submit">
          Confirm booking
        </button>
      </form>
    </div>
  );
}
