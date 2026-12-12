import { useState } from "react";
import { TRIPS } from "../data";
import { track, TRACK_EVENTS } from "../lib/analytics";
import { TripTool01 } from "../components/trip-tool-01";
import { TripTool02 } from "../components/trip-tool-02";
import { TripTool03 } from "../components/trip-tool-03";
import { TripTool04 } from "../components/trip-tool-04";
import { TripTool05 } from "../components/trip-tool-05";
import { TripTool06 } from "../components/trip-tool-06";
import { TripTool07 } from "../components/trip-tool-07";
import { TripTool08 } from "../components/trip-tool-08";
import { TripTool09 } from "../components/trip-tool-09";
import { TripTool10 } from "../components/trip-tool-10";
import { TripTool11 } from "../components/trip-tool-11";
import { TripTool12 } from "../components/trip-tool-12";
import { TripTool13 } from "../components/trip-tool-13";
import { TripTool14 } from "../components/trip-tool-14";
import { TripTool15 } from "../components/trip-tool-15";
import { TripTool16 } from "../components/trip-tool-16";
import { TripTool17 } from "../components/trip-tool-17";
import { TripTool18 } from "../components/trip-tool-18";
import { TripTool19 } from "../components/trip-tool-19";
import { TripTool20 } from "../components/trip-tool-20";
import { TripTool21 } from "../components/trip-tool-21";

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

      <TripTool01 />
      <TripTool02 />
      <TripTool03 />
      <TripTool04 />
      <TripTool05 />
      <TripTool06 />
      <TripTool07 />
      <TripTool08 />
      <TripTool09 />
      <TripTool10 />
      <TripTool11 />
      <TripTool12 />
      <TripTool13 />
      <TripTool14 />
      <TripTool15 />
      <TripTool16 />
      <TripTool17 />
      <TripTool18 />
      <TripTool19 />
      <TripTool20 />
      <TripTool21 />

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
