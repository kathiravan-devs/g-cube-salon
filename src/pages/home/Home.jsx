
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { Hero } from "./Hero";
import { InfoStrip } from "./InfoStrip";
import { OurServices } from "./ServiceCard";
import { Stylist } from "./Stylist";
import { GallerySection } from "./GallerySection";
import { FollowUs } from "../../components/FollowUs";
import { Reviews } from "../../components/Reviews";
import { BookingSection } from "../../components/BookingSection";
import './home.css';


export function Home({categories, services, loading, error}) {

    return (
        <>
            <Header />
            <Hero />
            <InfoStrip />
            <OurServices categories={categories} services={services} loading={loading} error={error} />
            <Stylist />
            <GallerySection />
            <FollowUs />
            <Reviews />
            <BookingSection />
            <Footer  categories = {categories} />
        </>
    );

}