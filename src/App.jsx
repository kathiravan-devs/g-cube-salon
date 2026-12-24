
import { Outlet, Route, Routes } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import SEO from "./components/SEO/SEO";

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
import { BookingsPage } from "./pages/admin/bookings/BookingsPage";
import AdminServices from "./pages/admin/services/AdminServices";
import AdminCustomer from "./pages/admin/customers/AdminCustomer";
import AdminGallery from "./pages/admin/gallery/AdminGallery";
import AdminBusinessHours from "./pages/admin/businesshours/AdminBusinessHours";
import AdminSalonSettings from "./pages/admin/salon-settings/AdminSalonSettings";
import AdminProfile from "./pages/admin/profile/AdminProfile";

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
        {/* Public pages */}
        <Route element={<PublicLayout {...salonDataState} />}>
          <Route
            path="/"
            element={
              <>
                <SEO
                  title="G Cube Salon | Haircuts & Grooming in Thirubuvanam"
                  description="Visit G Cube Salon in Thirubuvanam for professional haircuts, grooming and personalized salon services."
                  path="/"
                />
                <Home />
              </>
            }
          />

          <Route
            path="/services"
            element={
              <>
                <SEO
                  title="Salon Services & Prices | G Cube Salon"
                  description="Explore haircuts, grooming and salon services at G Cube Salon, Thirubuvanam. View available services and pricing."
                  path="/services"
                />
                <Services />
              </>
            }
          />

          <Route
            path="/contact"
            element={
              <>
                <SEO
                  title="Contact G Cube Salon | Thirubuvanam"
                  description="Contact G Cube Salon in Thirubuvanam, Tamil Nadu, for appointments, directions and salon enquiries."
                  path="/contact"
                />
                <ContactPage />
              </>
            }
          />

          <Route
            path="/gallery"
            element={
              <>
                <SEO
                  title="Salon Gallery | G Cube Salon"
                  description="Explore hairstyles, haircuts and grooming work from G Cube Salon in Thirubuvanam."
                  path="/gallery"
                />
                <Gallery />
              </>
            }
          />

          <Route
            path="/about"
            element={
              <>
                <SEO
                  title="About G Cube Salon | Thirubuvanam"
                  description="Discover G Cube Salon, our story and our approach to personalized haircuts and grooming in Thirubuvanam."
                  path="/about"
                />
                <AboutPage />
              </>
            }
          />

          {/* Booking route */}
          <Route
            element={
              <>
                <SEO
                  title="Online Booking | G Cube Salon"
                  description="Online booking at G Cube Salon."
                  noindex
                />
                <BookingAvailabilityRoute
                  salonDataState={salonDataState}
                />
              </>
            }
          >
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
        </Route>

        {/* Customer and admin login */}
        <Route
          path="/login"
          element={
            <>
              <SEO
                title="Login | G Cube Salon"
                description="Customer and admin login."
                noindex
              />
              <AuthPage
                salonData={salonDataState.salonData}
              />
            </>
          }
        />

        {/* Legacy admin login URL */}
        <Route
          path="/admin/login"
          element={
            <>
              <SEO
                title="Admin Login | G Cube Salon"
                description="G Cube Salon admin login."
                noindex
              />
              <AuthPage
                salonData={salonDataState.salonData}
              />
            </>
          }
        />

        {/* Protected admin routes */}
        <Route element={<AdminProtectedRoute />}>
          <Route
            path="/admin"
            element={
              <>
                <SEO
                  title="Admin Dashboard | G Cube Salon"
                  description="G Cube Salon administration."
                  noindex
                />
                <AdminLayout />
              </>
            }
          >
            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="bookings"
              element={<BookingsPage />}
            />

            <Route
              path="services"
              element={<AdminServices />}
            />

            <Route
              path="customers"
              element={<AdminCustomer />}
            />

            <Route
              path="gallery"
              element={<AdminGallery />}
            />

            <Route
              path="business-hours"
              element={<AdminBusinessHours />}
            />

            <Route
              path="salon"
              element={<AdminSalonSettings />}
            />

            <Route
              path="profile"
              element={<AdminProfile />}
            />
          </Route>
        </Route>

        {/* Protected customer dashboard */}
        <Route element={<CustomerProtectedRoute />}>
          <Route
            path="/customer/dashboard"
            element={
              <>
                <SEO
                  title="Customer Dashboard | G Cube Salon"
                  description="Manage your G Cube Salon account and bookings."
                  noindex
                />
                <CustomerDashboard />
              </>
            }
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;
