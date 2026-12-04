
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router';
import axios from 'axios';

import { Home } from './pages/public/home/Home';
import { Services } from './pages/public/services/Services';
import { ContactPage } from './pages/public/contact/ContactPage';
import { Gallery } from './pages/public/gallery/GalleryPage';
import { AboutPage } from './pages/public/about/AboutPage';
import { BookingUnavailable } from './pages/public/booking/BookingUnavailable';

import AdminLongin from './pages/admin/login/AdminLogin'

import ScrollToTop from './components/ScrollToTop';
import { AdminDashboard } from './pages/admin/dashboard/AdminDashboard';

function App() {

  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [salonData, setSalonData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    async function getCategories() {
      try {
        const response = await axios.get(
          "http://localhost:8080/api/v1/categories"
        );

        setCategories(response.data);
        
      } catch (error) {
        console.error("Failed to fetch categories:", error);
        setError("Unable to load categories.");

      } finally {
        setLoading(false);
      }
    }

    getCategories();

  }, []);



  useEffect(() => {
    async function getAllServices() {

      try {
        const response = await axios.get(
        "http://localhost:8080/api/v1/services"
      );

      setServices(response.data);

      } catch (e) {
        console.error(e);
        setError(e)
      } finally {
        setLoading(false);
      }
    }

    getAllServices();
  },[]);


  useEffect(() => {
    async function getSalonDetails() {
      try {
        const response = await axios.get("http://localhost:8080/api/v1/salon");

        setSalonData(response.data);

      } catch(error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    getSalonDetails();
  }, []);
  
  
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route index element={<Home categories = {categories} services={services} salonData={salonData} loading={loading} error ={error} />} />
        <Route path="services" element={<Services categories = {categories} services={services} salonData={salonData} loading={loading} error ={error} />} />
        <Route path="contact" element={<ContactPage  categories = {categories}  salonData={salonData} />} />
        <Route path="booking" element={<BookingUnavailable  categories = {categories} salonData={salonData} />} />
        <Route path="gallery" element={<Gallery  categories = {categories} salonData={salonData} />} />
        <Route path="about" element={<AboutPage categories = {categories} salonData={salonData} />} />
        <Route path="admin/login" element={<AdminLongin salonData={salonData} />} />
        <Route path="admin/dashboard" element={<AdminDashboard salonData={salonData} />} />
      </Routes>
    </>
  );
}

export default App;
