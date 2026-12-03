
import { useState } from "react";

import { Header } from "../../../components/Header";
import { Footer } from "../../../components/Footer";

import { ServiceHero } from "./ServiceHero";
import { ServicesBrowser } from "./ServiceBrowser";

import { BookingSection } from "../../../components/BookingSection";

import "../../../styles/buttons.css";
import "./services.css";

export function Services({categories, services, salonData, loading, error}) {
  const [gender, setGender] = useState("men");

  return (
    <>
      <Header salonData={salonData}/>

      <main>

        <ServiceHero gender={gender} />

        <ServicesBrowser
          audience={gender}
          onAudienceChange={setGender}
          categories={categories}
          services={services} 
          salonData={salonData}
          loading={loading} 
          error={error}
        />
        
      </main>

      <BookingSection salonData={salonData} />

      <Footer categories={categories} salonData={salonData}/>
    </>
  );
}
