import { useState } from "react";
import { TRIPS } from "../data";
import { track, TRACK_EVENTS } from "../lib/analytics";
import { TripTools } from "../components/trip-tools";
import { TripExtras } from "../components/trip-extras";

export function TripsPage() {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [sharedTripId, setSharedTripId] = useState<string | null>(null);
  const trips = TRIPS.filter((t) => t.status === tab);

  const shareTrip = (tripId: string) => {
    track(TRACK_EVENTS.tripShared, { tripId });
    setSharedTripId(tripId);
  };

  return (
    <div className="page trips-page">
      <h1>My Trips</h1>
      <div className="trip-tabs">
        <button
          id="trips-tab-upcoming"
          className={tab === "upcoming" ? "trip-tab active" : "trip-tab"}
          onClick={() => setTab("upcoming")}
        >
          Upcoming
        </button>
        <button
          id="trips-tab-past"
          className={tab === "past" ? "trip-tab active" : "trip-tab"}
          onClick={() => setTab("past")}
        >
          Past
        </button>
      </div>

      <TripTools />
      <TripExtras />

      <ul className="trip-list">
        {trips.map((trip) => (
          <li key={trip.id} className="trip-card">
            <h3>{trip.name}</h3>
            <p className="trip-dates">
              {trip.startDate} → {trip.endDate}
            </p>
            <ul className="trip-items">
              {trip.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button className="trip-share-button" onClick={() => shareTrip(trip.id)}>
              Share itinerary
            </button>
            {sharedTripId === trip.id && (
              <span className="trip-shared-note">Share link copied!</span>
            )}
          </li>
        ))}
        {trips.length === 0 && <li className="trip-empty">Nothing here yet.</li>}
      </ul>
    </div>
  );
}
