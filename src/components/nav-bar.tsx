import { NavLink } from "react-router-dom";

export function NavBar() {
  return (
    <header className="nav-bar">
      <NavLink id="nav-home" className="nav-brand" to="/">
        Wanderfare
      </NavLink>
      <nav className="nav-links">
        <NavLink id="nav-flights" className="nav-link" to="/flights">
          Flights
        </NavLink>
        <NavLink id="nav-hotels" className="nav-link" to="/hotels">
          Hotels
        </NavLink>
        <NavLink id="nav-trips" className="nav-link" to="/trips">
          My Trips
        </NavLink>
        <NavLink id="nav-support" className="nav-link" to="/support">
          Support
        </NavLink>
      </nav>
      <NavLink id="nav-profile" className="nav-profile" to="/profile">
        Profile
      </NavLink>
    </header>
  );
}
