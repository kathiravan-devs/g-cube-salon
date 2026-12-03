
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router';
import axios from 'axios';

import { Home } from './pages/home/Home';
import { Services } from './pages/services/Services';
import { ContactPage } from './pages/contact/ContactPage';
import { Gallery } from './pages/gallery/GalleryPage';
import { AboutPage } from './pages/about/AboutPage';
import { BookingUnavailable } from './pages/booking/BookingUnavailable';

import ScrollToTop from './components/ScrollToTop';

function App() {

  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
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

  
  
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route index element={<Home categories = {categories} services={services} loading={loading} error ={error} />} />
        <Route path="services" element={<Services categories = {categories} services={services} loading={loading} error ={error} />} />
        <Route path="contact" element={<ContactPage  categories = {categories}  />} />
        <Route path="booking" element={<BookingUnavailable  categories = {categories}  />} />
        <Route path="gallery" element={<Gallery  categories = {categories} />} />
        <Route path="about" element={<AboutPage categories = {categories}  />} />
      </Routes>
    </>
  );
}

export default App;
