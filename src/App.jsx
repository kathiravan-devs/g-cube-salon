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

import AuthPage from "./pages/auth/AuthPage";
import { AdminDashboard } from "./pages/admin/dashboard/AdminDashboard";
import { BookingsPage } from './pages/admin/bookings/BookingsPage';

import AdminProtectedRoute from "./routes/AdminProtectedRoute";

import CustomerProtectedRoute from "./routes/CustomerProtectedRoute";
import CustomerDashboard from "./pages/customer/dashboard/CustomerDashboard";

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

        {/* Shared customer/admin authentication page */}
        <Route
          path="/login"
          element={<AuthPage salonData={salonDataState.salonData} />}
        />

        {/* Keep the old admin login URL working and preselect Admin */}
        <Route
          path="/admin/login"
          element={<AuthPage salonData={salonDataState.salonData} />}
        />

        {/* Protected admin routes */}
        <Route element={<AdminProtectedRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="bookings" element={<BookingsPage />} />
          </Route>
        </Route>

        <Route element={<CustomerProtectedRoute />}>
          <Route
            path="/customer/dashboard"
            element={<CustomerDashboard />}
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;
