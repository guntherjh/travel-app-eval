import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DESTINATIONS } from "../data";
import { track, TRACK_EVENTS } from "../lib/analytics";

export function HomePage() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("Lisbon");
  const [departDate, setDepartDate] = useState("2026-03-12");
  const [returnDate, setReturnDate] = useState("2026-03-16");

  const searchFlights = (event: FormEvent) => {
    event.preventDefault();
    track(TRACK_EVENTS.flightSearchSubmitted, { destination, departDate, returnDate });
    navigate("/flights");
  };

  return (
    <div className="page home-page">
      <section className="hero">
        <h1>Where to next?</h1>
        <form className="search-form" onSubmit={searchFlights}>
          <input
            id="search-destination"
            name="destination"
            type="text"
            placeholder="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
          <input
            id="search-depart-date"
            name="departDate"
            type="date"
            value={departDate}
            onChange={(e) => setDepartDate(e.target.value)}
          />
          <input
            id="search-return-date"
            name="returnDate"
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
          />
          <button id="search-flights-submit" type="submit">
            Search flights
          </button>
        </form>
      </section>

      <section className="destinations">
        <h2>Popular destinations</h2>
        <ul className="destination-grid">
          {DESTINATIONS.map((d) => (
            <li key={d.id} className="destination-card">
              <h3>{d.city}</h3>
              <p>{d.country}</p>
              <p className="destination-price">from ${d.pricePerNightFrom}/night</p>
              <Link className="destination-explore" to="/hotels">
                Explore stays
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
