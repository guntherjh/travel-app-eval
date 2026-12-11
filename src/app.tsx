import { Route, Routes } from "react-router-dom";
import { Footer } from "./components/footer";
import { NavBar } from "./components/nav-bar";
import { CheckoutPage } from "./pages/checkout";
import { FlightsPage } from "./pages/flights";
import { HomePage } from "./pages/home";
import { HotelDetailPage } from "./pages/hotel-detail";
import { HotelsPage } from "./pages/hotels";
import { ProfilePage } from "./pages/profile";
import { SupportPage } from "./pages/support";
import { TripsPage } from "./pages/trips";

export function App() {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/flights" element={<FlightsPage />} />
          <Route path="/hotels" element={<HotelsPage />} />
          <Route path="/hotels/:hotelId" element={<HotelDetailPage />} />
          <Route path="/trips" element={<TripsPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/support" element={<SupportPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
