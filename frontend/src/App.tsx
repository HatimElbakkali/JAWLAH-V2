import { Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import BareLayout from "./components/layout/BareLayout";
import Home from "./pages/Home";
import Tour from "./pages/Tour";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import About from "./pages/About";
import TrackBooking from "./pages/TrackBooking";
import BookingTicket from "./pages/BookingTicket";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/tour" element={<Tour />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Route>

      <Route element={<BareLayout />}>
        <Route path="/trackBooking" element={<TrackBooking />} />
        <Route path="/bookingTicket" element={<BookingTicket />} />
      </Route>
    </Routes>
  );
}