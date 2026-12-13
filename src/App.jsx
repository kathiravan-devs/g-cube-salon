import { Outlet, Route, Routes } from "react-router-dom";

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
import AdminServices from "./pages/admin/services/AdminServices";
import AdminCustomer from "./pages/admin/customers/AdminCustomer";
import AdminGallery from "./pages/admin/gallery/AdminGallery";
import AdminBusinessHours from "./pages/admin/businesshours/AdminBusinessHours";
import AdminSalonSettings from "./pages/admin/salon-settings/AdminSalonSettings";
import AdminProfile from './pages/admin/profile/AdminProfile'

import AdminProtectedRoute from "./routes/AdminProtectedRoute";

import CustomerProtectedRoute from "./routes/CustomerProtectedRoute";
import CustomerDashboard from "./pages/customer/dashboard/CustomerDashboard";

import BookingPage from "./pages/customer/dashboard/BookingPage";

function BookingAvailabilityRoute({ salonDataState }) {
  const { salonData, loading, error } = salonDataState;

  if (loading) {
    return (
      <div className="booking-page-state">
        Loading booking information...
      </div>
    );
  }

  if (error || !salonData) {
    return (
      <div className="booking-page-state" role="alert">
        Unable to load salon booking information.
      </div>
    );
  }

  if (salonData.onlineBookingEnabled === false) {
    return <BookingUnavailable salonData={salonData} />;
  }

  if (salonData.onlineBookingEnabled !== true) {
    return (
      <div className="booking-page-state" role="alert">
        Booking availability information is unavailable.
      </div>
    );
  }

  return <Outlet />;
}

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
          <Route element={
            <BookingAvailabilityRoute salonDataState={salonDataState} />
          }>
            <Route element={<CustomerProtectedRoute />}>
              <Route
                path="/booking"
                element={
                  <BookingPage
                    services={salonDataState.services}
                    loading={salonDataState.loading}
                    error={salonDataState.error}
                  />
                }
              />
            </Route>
          </Route>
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
            <Route path="services" element={<AdminServices />} />
            <Route path="customers" element={<AdminCustomer />} />
            <Route path="gallery" element={<AdminGallery />} />
            <Route path="business-hours" element={<AdminBusinessHours />} />
            <Route path="salon" element={<AdminSalonSettings />} />
            <Route path="profile" element={<AdminProfile />} />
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
