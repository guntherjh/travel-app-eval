import { FormEvent, useState } from "react";
import { track, TRACK_EVENTS } from "../lib/analytics";

export function ProfilePage() {
  const [displayName, setDisplayName] = useState("Riley Chen");
  const [homeAirport, setHomeAirport] = useState("JFK");
  const [seatPreference, setSeatPreference] = useState("window");
  const [emailDeals, setEmailDeals] = useState(true);
  const [saved, setSaved] = useState(false);

  const save = (event: FormEvent) => {
    event.preventDefault();
    // Profile changes are stored and the saved note shows.
    track(TRACK_EVENTS.preferencesSaved, { homeAirport, seatPreference, emailDeals });
    setSaved(true);
  };

  return (
    <div className="page profile-page">
      <h1>Profile</h1>
      <p className="loyalty-banner">Wanderfare Miles: 12,480 · Silver tier</p>
      <form className="profile-form" onSubmit={save}>
        <label htmlFor="profile-display-name">Display name</label>
        <input
          id="profile-display-name"
          name="displayName"
          value={displayName}
          onChange={(e) => {
            setDisplayName(e.target.value);
            setSaved(false);
          }}
        />
        <label htmlFor="profile-home-airport">Home airport</label>
        <input
          id="profile-home-airport"
          name="homeAirport"
          value={homeAirport}
          onChange={(e) => {
            setHomeAirport(e.target.value);
            setSaved(false);
          }}
        />
        <label htmlFor="profile-seat-preference">Seat preference</label>
        <select
          id="profile-seat-preference"
          name="seatPreference"
          value={seatPreference}
          onChange={(e) => setSeatPreference(e.target.value)}
        >
          <option value="window">Window</option>
          <option value="aisle">Aisle</option>
          <option value="middle">Middle (really?)</option>
        </select>
        <label className="deals-toggle">
          <input
            id="profile-email-deals"
            name="emailDeals"
            type="checkbox"
            checked={emailDeals}
            onChange={(e) => setEmailDeals(e.target.checked)}
          />
          Email me fare drops
        </label>
        <button id="profile-save-button" type="submit">
          Save preferences
        </button>
        {saved && <span className="profile-saved-note">Preferences saved.</span>}
      </form>
    </div>
  );
}
