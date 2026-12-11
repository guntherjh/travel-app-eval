import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FLIGHTS } from "../data";

export function FlightsPage() {
  const navigate = useNavigate();
  const [maxStops, setMaxStops] = useState(2);
  const [sortBy, setSortBy] = useState<"price" | "departure">("price");

  const flights = useMemo(
    () =>
      FLIGHTS.filter((f) => f.stops <= maxStops).sort((a, b) =>
        sortBy === "price" ? a.price - b.price : a.departure.localeCompare(b.departure)
      ),
    [maxStops, sortBy]
  );

  return (
    <div className="page flights-page">
      <h1>Flights · JFK → Lisbon</h1>
      <div className="flight-controls">
        <label htmlFor="flight-stops-filter">Max stops</label>
        <select
          id="flight-stops-filter"
          name="maxStops"
          value={maxStops}
          onChange={(e) => setMaxStops(Number(e.target.value))}
        >
          <option value={0}>Non-stop only</option>
          <option value={1}>Up to 1 stop</option>
          <option value={2}>Any</option>
        </select>
        <label htmlFor="flight-sort-select">Sort by</label>
        <select
          id="flight-sort-select"
          name="sortBy"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value === "price" ? "price" : "departure")}
        >
          <option value="price">Price</option>
          <option value="departure">Departure time</option>
        </select>
      </div>

      <ul className="flight-list">
        {flights.map((f) => (
          <li key={f.id} className="flight-card">
            <div className="flight-route">
              {f.from} → {f.to} · {f.airline}
            </div>
            <div className="flight-times">
              {f.departure} – {f.arrival} · {f.stops === 0 ? "non-stop" : `${f.stops} stop(s)`}
            </div>
            <div className="flight-price">${f.price}</div>
            <button className="flight-select-button" onClick={() => navigate("/checkout")}>
              Select flight
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
