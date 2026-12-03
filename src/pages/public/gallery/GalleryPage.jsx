
import { Header } from '../../../components/Header';
import { GalleryHero } from './GalleryHero';
import { Footer } from '../../../components/Footer';
import { TransformationSection } from './Transformation';
import Lookbook from './LookBook';
import {FollowUs} from '../../../components/FollowUs'
import './gallery-page.css';

export function Gallery({categories, salonData}) {
    return(
        <>
            <Header salonData={salonData} />
            <GalleryHero />
            <TransformationSection />
            <Lookbook salonData={salonData} />
            <FollowUs salonData={salonData} />
            <Footer  categories = {categories} salonData={salonData} />
        </>
    );
}