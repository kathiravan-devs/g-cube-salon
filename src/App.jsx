import { Route, Routes } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import { useSalonData } from "./hooks/useSalonData";

import { PublicLayout } from "./layouts/PublicLayout";
import { AdminLayout } from "./layouts/AdminLayout";

import { AboutPage } from "./pages/public/about/AboutPage";
import { BookingUnavailable } from "./pages/public/booking/BookingUnavailable";
import { ContactPage } from "./pages/public/contact/ContactPage";
import { Gallery } from "./pages/public/gallery/GalleryPage";
import { Home } from "./pages/public/home/Home";
import { Services } from "./pages/public/services/Services";

import AdminLogin from "./pages/admin/login/AdminLogin";
import { AdminDashboard } from "./pages/admin/dashboard/AdminDashboard";

function App() {
  const salonDataState = useSalonData();

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<PublicLayout {...salonDataState} />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/booking" element={<BookingUnavailable />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin salonData={salonDataState.salonData} />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
