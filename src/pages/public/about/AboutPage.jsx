import { useOutletContext } from "react-router-dom";
import { AboutHero } from "./AboutHero";
import OurStory from "./OurStory";
import WhyChooseUs from "./WhyChooseUs";
import { Reviews } from "../../../components/public/Reviews";
import VisitSalon from "../../../components/public/VisitSalon";
import './about-page.css';

export function AboutPage() {
  const { salonData } = useOutletContext();

  return (
    <>
      <AboutHero />
      <OurStory />
      <WhyChooseUs />
      <Reviews />
      <VisitSalon salonData={salonData} />
    </>
  );
}
