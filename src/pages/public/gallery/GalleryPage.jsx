import { useOutletContext } from "react-router-dom";
import { GalleryHero } from "./GalleryHero";
import { TransformationSection } from "./Transformation";
import Lookbook from "./LookBook";
import { FollowUs } from "../../../components/public/FollowUs";
import './gallery-page.css';

export function Gallery() {
  const { salonData } = useOutletContext();

  return (
    <>
      <GalleryHero />
      <TransformationSection />
      <Lookbook salonData={salonData} />
      <FollowUs salonData={salonData} />
    </>
  );
}
