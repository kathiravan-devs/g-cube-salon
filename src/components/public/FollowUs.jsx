import { ArrowRight } from "lucide-react";
import "../follow-us.css";
import { useState, useEffect } from "react";
import { getGalleryImages } from "../../services/galleryService";

export function FollowUs({ salonData }) {
  const instagramUrl = salonData?.instagramUrl;

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [galleryError, setGalleryError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadGalleryImages() {
      try {
        const data = await getGalleryImages();

        if (ignore) return;

        if (!Array.isArray(data)) {
          throw new Error("Invalid gallery response.");
        }

        const activeImages = data
          .filter(
            (image) =>
              image.active === true && image.imageUrl
          )
          .slice(0, 3)
          .map((image) => ({
            id: image.id,
            title: image.title || "G Cube Salon",
            altText:
              image.altText ||
              image.title ||
              "G Cube Salon styling work",
            imageURL: image.imageUrl,
          }));

        setImages(activeImages);
        setGalleryError("");
      } catch (error) {
        if (!ignore) {
          setGalleryError(
            error.response?.data?.message ||
            error.message ||
            "Unable to load gallery images."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadGalleryImages();

    return () => {
      ignore = true;
    };
  }, [retryKey]);

  const handleRetry = () => {
    setLoading(true);
    setGalleryError("");
    setRetryKey((previous) => previous + 1);
  };

  return (
    <section className="follow-us" aria-labelledby="follow-us-title">
      <div className="follow-us__container">
        <div className="follow-us__content">
          <span className="section-eyebrow">Follow Us</span>
          <h2 id="follow-us-title" className="follow-us__title">Stay Connected</h2>
          <p className="follow-us__description">
            Follow us on Instagram for hairstyle inspiration,
            salon updates and more!
          </p>
          <a
            href={instagramUrl}
            className="follow-us__button"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow G Cube Salon on Instagram (opens in a new tab)"
          >
            <img src="/instagram.png" width="26px" alt="insta-logo" aria-hidden="true" />
            <span>Follow on Instagram</span>
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
        {loading && (
          <div className="gallery-message" role="status">
            Loading gallery images...
          </div>
        )}

        {!loading && galleryError && (
          <div className="gallery-message" role="alert">
            <p>{galleryError}</p>

            <button
              type="button"
              className="gallery-retry"
              onClick={handleRetry}
            >
              Try Again
            </button>
          </div>
        )}
        {!loading && !galleryError && images.length > 0 && (
          <div className="follow-us__gallery">
            {images.map((image, index) => (
                <img
                  src={image.imageURL}
                  alt={image.altText}
                  loading={index < 2 ? "eager" : "lazy"}
                  decoding="async"
                />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
