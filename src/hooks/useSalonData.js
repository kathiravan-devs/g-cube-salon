import { useEffect, useState } from "react";
import { salonApi } from "../services/salonApi";

const initialData = {
  categories: [],
  services: [],
  salonData: null,
};

export function useSalonData() {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadSalonData() {
      setLoading(true);
      setError(null);

      const [categoriesResult, servicesResult, salonResult] =
        await Promise.allSettled([
          salonApi.getCategories(),
          salonApi.getServices(),
          salonApi.getSalonDetails(),
        ]);

      if (!active) return;

      const nextData = {
        categories:
          categoriesResult.status === "fulfilled"
            ? categoriesResult.value.data
            : [],
        services:
          servicesResult.status === "fulfilled"
            ? servicesResult.value.data
            : [],
        salonData:
          salonResult.status === "fulfilled"
            ? salonResult.value.data
            : null,
      };

      setData(nextData);

      const failedRequests = [
        categoriesResult,
        servicesResult,
        salonResult,
      ].filter((result) => result.status === "rejected");

      if (failedRequests.length) {
        console.error("Some salon data could not be loaded:", failedRequests);
        setError("Some salon information is temporarily unavailable.");
      }

      setLoading(false);
    }

    loadSalonData();

    return () => {
      active = false;
    };
  }, []);

  return { ...data, loading, error };
}
