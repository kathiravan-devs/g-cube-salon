import { Route, Routes } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import { useSalonData } from "./hooks/useSalonData";

import { AboutPage } from "./pages/public/about/AboutPage";
import { BookingUnavailable } from "./pages/public/booking/BookingUnavailable";
import { ContactPage } from "./pages/public/contact/ContactPage";
import { Gallery } from "./pages/public/gallery/GalleryPage";
import { Home } from "./pages/public/home/Home";
import { Services } from "./pages/public/services/Services";

import AdminLogin from "./pages/admin/login/AdminLogin";
import { AdminDashboard } from "./pages/admin/dashboard/AdminDashboard";

function App() {
  const { categories, services, salonData, loading, error } = useSalonData();

  const publicPageProps = { categories, salonData };

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              {...publicPageProps}
              services={services}
              loading={loading}
              error={error}
            />
          }
        />
        <Route
          path="/services"
          element={
            <Services
              {...publicPageProps}
              services={services}
              loading={loading}
              error={error}
            />
          }
        />
        <Route path="/contact" element={<ContactPage {...publicPageProps} />} />
        <Route
          path="/booking"
          element={<BookingUnavailable {...publicPageProps} />}
        />
        <Route path="/gallery" element={<Gallery {...publicPageProps} />} />
        <Route path="/about" element={<AboutPage {...publicPageProps} />} />
        <Route
          path="/admin/login"
          element={<AdminLogin salonData={salonData} />}
        />
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard salonData={salonData} />}
        />
      </Routes>
    </>
  );
}

export default App;
