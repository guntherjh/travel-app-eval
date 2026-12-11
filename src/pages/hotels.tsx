import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { HOTELS } from "../data";

export function HotelsPage() {
  const [maxPrice, setMaxPrice] = useState(250);
  const [minRating, setMinRating] = useState(0);
  const [applied, setApplied] = useState({ maxPrice: 250, minRating: 0 });

  const hotels = useMemo(
    () =>
      HOTELS.filter((h) => h.pricePerNight <= applied.maxPrice && h.rating >= applied.minRating),
    [applied]
  );

  return (
    <div className="page hotels-page">
      <h1>Hotels in Lisbon</h1>
      <aside className="hotel-filters">
        <label htmlFor="hotel-max-price">Max price / night: ${maxPrice}</label>
        <input
          id="hotel-max-price"
          name="maxPrice"
          type="range"
          min={50}
          max={600}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />
        <label htmlFor="hotel-min-rating">Min rating</label>
        <select
          id="hotel-min-rating"
          name="minRating"
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
        >
          <option value={0}>Any</option>
          <option value={4}>4.0+</option>
          <option value={4.5}>4.5+</option>
        </select>
        <button id="hotel-filter-apply" onClick={() => setApplied({ maxPrice, minRating })}>
          Apply filters
        </button>
      </aside>

      <ul className="hotel-list">
        {hotels.map((h) => (
          <li key={h.id} className="hotel-card">
            <h3>{h.name}</h3>
            <p className="hotel-meta">
              ★ {h.rating} · from ${h.pricePerNight}/night
            </p>
            <p className="hotel-amenities">{h.amenities.join(" · ")}</p>
            <Link className="hotel-view-button" to={`/hotels/${h.id}`}>
              View rooms
            </Link>
          </li>
        ))}
        {hotels.length === 0 && <li className="hotel-empty">No hotels match those filters.</li>}
      </ul>
    </div>
  );
}
