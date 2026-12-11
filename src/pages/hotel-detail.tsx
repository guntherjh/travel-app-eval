import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { HOTELS } from "../data";
import { track, TRACK_EVENTS } from "../lib/analytics";

export function HotelDetailPage() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const hotel = HOTELS.find((h) => h.id === hotelId);
  const [roomId, setRoomId] = useState(hotel?.rooms[0]?.id ?? "");
  const [savedToTrip, setSavedToTrip] = useState(false);

  if (!hotel) {
    return (
      <div className="page hotel-detail-page">
        <h1>Hotel not found</h1>
        <Link className="hotel-back-link" to="/hotels">
          Back to hotels
        </Link>
      </div>
    );
  }

  const saveToTrip = () => {
    // Fire once when the hotel is saved to the trip and the saved note shows.
    if (!savedToTrip) {
      track(TRACK_EVENTS.hotelSavedToTrip, {
        hotelId: hotel.id,
        hotelName: hotel.name,
        city: hotel.city,
        roomId,
        tripName: "Lisbon long weekend",
      });
    }
    setSavedToTrip(true);
  };

  const bookRoom = () => {
    track(TRACK_EVENTS.hotelBookingStarted, { hotelId: hotel.id, roomId });
    navigate("/checkout");
  };

  return (
    <div className="page hotel-detail-page">
      <h1>{hotel.name}</h1>
      <p className="hotel-meta">
        ★ {hotel.rating} · {hotel.city}
      </p>
      <ul className="amenity-list">
        {hotel.amenities.map((a) => (
          <li key={a} className="amenity-item">
            {a}
          </li>
        ))}
      </ul>

      <h2>Choose a room</h2>
      <ul className="room-list">
        {hotel.rooms.map((room) => (
          <li key={room.id} className="room-option">
            <label>
              <input
                type="radio"
                name="room"
                value={room.id}
                checked={roomId === room.id}
                onChange={() => setRoomId(room.id)}
              />
              {room.name} · sleeps {room.sleeps} · ${room.price}/night
            </label>
          </li>
        ))}
      </ul>

      <div className="hotel-actions">
        <button id="book-room-button" onClick={bookRoom}>
          Book this room
        </button>
        <button id="add-to-trip-button" onClick={saveToTrip}>
          Add to trip
        </button>
        {savedToTrip && <span className="trip-saved-note">Saved to “Lisbon long weekend”.</span>}
      </div>
    </div>
  );
}
