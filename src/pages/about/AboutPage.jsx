
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';

import { AboutHero } from './AboutHero';
import OurStory from './OurStory';
import WhyChooseUs from './WhyChooseUs';
import {Reviews} from '../../components/Reviews';
import VisitSalon from '../../components/VisitSalon';
import './about-page.css'

export function AboutPage({categories}) {
    return(
        <>
            <Header />
            <AboutHero />
            <OurStory />
            <WhyChooseUs />
            <Reviews />
            <VisitSalon />
            <Footer  categories = {categories} />
        </>
    );
}