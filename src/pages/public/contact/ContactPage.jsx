import { Header } from '../../../components/Header';
import { ContactHero } from './ContactHero';
import { ContactInfo } from './ContactInfo';
import { GoodToKnow } from './GoodToKnow';
import { FollowUs } from '../../../components/FollowUs';
import VisitSalon from '../../../components/VisitSalon'
import { Footer } from "../../../components/Footer";
import './contact-page.css';

export function ContactPage({categories, salonData}) {
    return (
        <>
            <Header salonData={salonData}/>
            <ContactHero salonData={salonData} />
            <ContactInfo salonData={salonData}  />
            <GoodToKnow />
            <FollowUs salonData={salonData}/>
            <VisitSalon salonData={salonData} />
            <Footer  categories = {categories} salonData={salonData}/>
        </>
    );
}
