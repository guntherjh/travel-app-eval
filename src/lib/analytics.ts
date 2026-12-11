/**
 * Product analytics wrapper. The Pendo agent is installed by the hosting
 * page in production; in the demo build these calls no-op when the agent
 * is absent.
 */

declare global {
  interface Window {
    pendo?: {
      track: (event: string, properties?: Record<string, unknown>) => void;
    };
  }
}

export function track(event: string, properties?: Record<string, unknown>): void {
  window.pendo?.track(event, properties);
}

export const TRACK_EVENTS = {
  flightSearchSubmitted: "Flight Search Submitted",
  hotelBookingStarted: "Hotel Booking Started",
  bookingCompleted: "Booking Completed",
  tripShared: "Trip Shared",
  supportTicketOpened: "Support Ticket Opened",
  newsletterSubscriptionConfirmed: "Newsletter subscription confirmed",
  hotelSavedToTrip: "Hotel saved to trip",
  promoCodeApplied: "Promo code applied",
  preferencesSaved: "Preferences saved",
} as const;
