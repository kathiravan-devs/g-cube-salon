
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { getGalleryImages } from "../../../services/galleryService";

import "./gallery-section.css";

export function GallerySection() {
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
                    .slice(0, 6)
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
        <section
            className="gallery-section"
            aria-labelledby="gallery-heading"
        >
            <div className="gallery-header">
                <div>
                    <span className="section-eyebrow">Gallery</span>

                    <h2
                        id="gallery-heading"
                        className="gallery-heading"
                    >
                        Real People. Real Results
                    </h2>
                </div>

                <Link
                    to="/gallery"
                    className="gallery-view-link"
                    aria-label="View the complete G Cube Salon gallery"
                >
                    <span>View Gallery</span>
                    <ArrowRight size={18} aria-hidden="true" />
                </Link>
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

            {!loading && !galleryError && images.length === 0 && (
                <div className="gallery-message">
                    No gallery images available yet.
                </div>
            )}

            {!loading && !galleryError && images.length > 0 && (
                <div className="gallery-grid">
                    {images.map((image, index) => (
                        <Link
                            key={image.id}
                            to="/gallery"
                            className="gallery-item"
                            aria-label={`View ${image.title} in the full gallery`}
                        >
                            <img
                                src={image.imageURL}
                                alt={image.altText}
                                loading={index < 2 ? "eager" : "lazy"}
                                decoding="async"
                            />
                        </Link>
                    ))}
                </div>
            )}
        </section>
    );
}
