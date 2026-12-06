import { Outlet } from "react-router-dom";
import { Header } from "../components/public/Header";
import { Footer } from "../components/public/Footer";

export function PublicLayout({ categories, salonData, services, loading, error }) {
  const pageContext = { categories, salonData, services, loading, error };

  return (
    <>
      <Header salonData={salonData} />
      <Outlet context={pageContext} />
      <Footer categories={categories} salonData={salonData} />
    </>
  );
}
