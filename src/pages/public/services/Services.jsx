import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { ServiceHero } from "./ServiceHero";
import { ServicesBrowser } from "./ServiceBrowser";
import { BookingUnavailable } from "../../../components/customer/booking/BookingUnavailable";
import "../../../styles/buttons.css";
import "./services.css";

export function Services() {
  const { categories, services, salonData, loading, error } = useOutletContext();
  const [gender, setGender] = useState("men");

  return (
    <>
      <title>Salon Services | G Cube Salon</title>
      <meta
        name="description"
        content="Explore professional salon services at G Cube Salon, Tirubuvanam."
      />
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
      <BookingUnavailable salonData={salonData} />
    </>
  );
}
