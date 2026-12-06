import { useOutletContext } from "react-router-dom";
import { ContactHero } from "./ContactHero";
import { ContactInfo } from "./ContactInfo";
import { GoodToKnow } from "./GoodToKnow";
import { FollowUs } from "../../../components/public/FollowUs";
import VisitSalon from "../../../components/public/VisitSalon";
import './contact-page.css';

export function ContactPage() {
  const { salonData } = useOutletContext();

  return (
    <>
      <ContactHero salonData={salonData} />
      <ContactInfo salonData={salonData} />
      <GoodToKnow />
      <FollowUs salonData={salonData} />
      <VisitSalon salonData={salonData} />
    </>
  );
}
