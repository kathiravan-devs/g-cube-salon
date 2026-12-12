import { useOutletContext } from "react-router-dom";
import { Hero } from "./Hero";
import { InfoStrip } from "./InfoStrip";
import { OurServices } from "./ServiceCard";
import { Stylist } from "./Stylist";
import { GallerySection } from "./GallerySection";
import { FollowUs } from "../../../components/public/FollowUs";
import { Reviews } from "../../../components/public/Reviews";
import { BookingUnavailable } from "../../../components/customer/booking/BookingUnavailable";
import './home.css';

export function Home() {
  const { categories, services, salonData, loading, error } = useOutletContext();

  return (
    <>
      <Hero />
      <InfoStrip salonData={salonData} />
      <OurServices categories={categories} services={services} loading={loading} error={error} />
      <Stylist />
      <GallerySection />
      <FollowUs salonData={salonData} />
      <Reviews />
      <BookingUnavailable salonData={salonData} />
    </>
  );
}
