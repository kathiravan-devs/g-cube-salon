
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';

import { AboutHero } from './AboutHero';
import OurStory from './OurStory';
import WhyChooseUs from './WhyChooseUs';
import {Reviews} from '../../../components/Reviews';
import VisitSalon from '../../../components/VisitSalon';
import './about-page.css'

export function AboutPage({categories,salonData}) {
    return(
        <>
            <Header salonData={salonData} />
            <AboutHero />
            <OurStory />
            <WhyChooseUs />
            <Reviews />
            <VisitSalon salonData={salonData}  />
            <Footer  categories = {categories} salonData={salonData}/>
        </>
    );
}