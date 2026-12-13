import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { getGalleryImages } from "../../../services/galleryService";
import "./look-book.css";

const PAGE_SIZE = 8;

export default function Lookbook({ salonData }) {
  const [looks, setLooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [galleryError, setGalleryError] = useState("");

  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const touchStartX = useRef(null);

  const loadGallery = useCallback(async () => {
    try {
      const data = await getGalleryImages();

      if (!Array.isArray(data)) {
        throw new Error("Invalid gallery response.");
      }

      const formattedImages = data
        .filter((image) => image.active === true && image.imageUrl)
        .map((image) => ({
          id: image.id,
          title: image.title || "G Cube Salon",
          subtitle: image.caption || "",
          altText: image.altText || image.title || "Salon work",
          category: (image.category || "GENERAL").toUpperCase(),
          src: image.imageUrl,
        }));

      setLooks(formattedImages);
      setGalleryError("");
      setActiveCategory("all");
      setVisibleCount(PAGE_SIZE);
      setActiveIndex(0);
    } catch (error) {
      setGalleryError(
        error.response?.data?.message ||
        error.message ||
        "Unable to load gallery images."
      );
    }
  }, []);

  useEffect(() => {
    let ignore = false;

    async function initialLoad() {
      try {
        const data = await getGalleryImages();

        if (ignore) return;

        if (!Array.isArray(data)) {
          throw new Error("Invalid gallery response.");
        }

        setLooks(
          data
            .filter((image) => image.active === true && image.imageUrl)
            .map((image) => ({
              id: image.id,
              title: image.title || "G Cube Salon",
              subtitle: image.caption || "",
              altText: image.altText || image.title || "Salon work",
              category: (image.category || "GENERAL").toUpperCase(),
              src: image.imageUrl,
            }))
        );
      } catch (error) {
        if (!ignore) {
          setGalleryError(
            error.response?.data?.message ||
            error.message ||
            "Unable to load gallery images."
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    initialLoad();

    return () => {
      ignore = true;
    };
  }, []);

  const handleRetry = async () => {
    setLoading(true);
    setGalleryError("");
    await loadGallery();
    setLoading(false);
  };

  // Build categories from backend data
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(looks.map((look) => look.category)),
    ];

    return [
      { key: "all", label: "All" },
      ...uniqueCategories.map((category) => ({
        key: category,
        label: category
          .toLowerCase()
          .replace(/_/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase()),
      })),
    ];
  }, [looks]);

  // Filter gallery images
  const filteredLooks = useMemo(
    () =>
      looks.filter(
        (look) =>
          activeCategory === "all" ||
          look.category === activeCategory
      ),
    [looks, activeCategory]
  );

  const visibleLooks = filteredLooks.slice(0, visibleCount);
  const currentLook = filteredLooks[activeIndex];

  // Change category
  const handleFilter = (category) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
    setActiveIndex(0);
  };


  // Navigate to next image
  const showNext = useCallback(() => {
    if (filteredLooks.length === 0) return;

    setActiveIndex(
      (previous) => (previous + 1) % filteredLooks.length
    );
  }, [filteredLooks.length]);

  // Navigate to previous image
  const showPrevious = useCallback(() => {
    if (filteredLooks.length === 0) return;

    setActiveIndex(
      (previous) =>
        (previous - 1 + filteredLooks.length) %
        filteredLooks.length
    );
  }, [filteredLooks.length]);

  // Open lightbox
  const openLightbox = (index, event) => {
    openerRef.current = event.currentTarget;
    setActiveIndex(index);
    setIsOpen(true);
  };

  // Close lightbox
  const closeLightbox = () => {
    setIsOpen(false);
  };

  // Native dialog handling
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, showNext, showPrevious]);

  // Restore focus after closing
  const handleDialogClose = () => {
    setIsOpen(false);
    openerRef.current?.focus();
  };

  // Mobile swipe navigation
  const handleTouchStart = (event) => {
    if (event.target.closest(".thumbs")) return;

    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const difference =
      event.changedTouches[0].clientX -
      touchStartX.current;

    touchStartX.current = null;

    if (Math.abs(difference) < 50) return;

    if (difference < 0) {
      showNext();
    } else {
      showPrevious();
    }
  };

  return (
    <section className="gal" aria-labelledby="gal-t">
      <header className="head">
        <p className="section-eyebrow">The Lookbook</p>

        <h2 id="gal-t">
          Crafted cuts, <em>confident looks.</em>
        </h2>

        <p className="lede">
          Explore styles and looks from G Cube Salon.
          Tap any photo to view it up close.
        </p>
      </header>

      {/* Loading */}
      {loading && (
        <div className="gallery-state" role="status">
          Loading gallery images...
        </div>
      )}

      {/* Error */}
      {!loading && galleryError && (
        <div className="gallery-state" role="alert">
          <p>{galleryError}</p>

          <button
            type="button"
            className="btn-more"
            onClick={handleRetry}
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty gallery */}
      {!loading && !galleryError && looks.length === 0 && (
        <div className="gallery-state">
          No gallery images available yet.
        </div>
      )}

      {!loading && !galleryError && looks.length > 0 && (
        <>
          {/* Category filters */}
          <div
            className="filters"
            role="group"
            aria-label="Filter gallery images"
          >
            {categories.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                className="chip"
                aria-pressed={activeCategory === key}
                onClick={() => handleFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Gallery grid */}
          {filteredLooks.length > 0 ? (
            <ul className="grid">
              {visibleLooks.map((look, index) => (
                <li
                  key={look.id}
                  style={{ "--d": index % PAGE_SIZE }}
                >
                  <button
                    type="button"
                    className="tile"
                    aria-label={`View ${look.title}`}
                    onClick={(event) =>
                      openLightbox(index, event)
                    }
                  >
                    <img
                      src={look.src}
                      alt={look.altText}
                      loading="lazy"
                      decoding="async"
                    />

                    <span className="cap">
                      <b>{look.title}</b>
                      <small>
                        {look.category.replace(/_/g, " ")}
                      </small>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="gallery-state">
              No images found in this category.
            </div>
          )}

          {/* Load more */}
          {filteredLooks.length > 0 && (
            <div className="more">
              <p className="count" aria-live="polite">
                Showing {visibleLooks.length} of{" "}
                {filteredLooks.length} looks
              </p>

              {visibleCount < filteredLooks.length && (
                <button
                  type="button"
                  className="btn-more"
                  onClick={() =>
                    setVisibleCount(
                      (previous) => previous + PAGE_SIZE
                    )
                  }
                >
                  Load More
                </button>
              )}
            </div>
          )}
        </>
      )}

      {/* Image lightbox */}
      <dialog
        ref={dialogRef}
        className="lookbook-dialog"
        aria-labelledby="lb-t"
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeLightbox();
          }
        }}
      >
        {isOpen && currentLook && (
          <>
            <div
              className="lb-media"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={currentLook.src}
                alt={currentLook.altText}
                decoding="async"
              />

              <button
                className="nav prev"
                type="button"
                aria-label="Previous look"
                onClick={showPrevious}
              >
                ‹
              </button>

              <button
                className="nav next"
                type="button"
                aria-label="Next look"
                onClick={showNext}
              >
                ›
              </button>

              <div className="thumbs">
                {filteredLooks.map((look, index) => (
                  <button
                    key={look.id}
                    type="button"
                    aria-label={`Show ${look.title}`}
                    aria-current={activeIndex === index}
                    onClick={() => setActiveIndex(index)}
                  >
                    <img src={look.src} alt="" />
                  </button>
                ))}
              </div>
            </div>

            <div className="lb-info">
              <h3 id="lb-t">{currentLook.title}</h3>

              <p>{currentLook.subtitle}</p>

              <hr />

              {salonData?.phoneHref && (
                <a
                  className="cta"
                  href={salonData.phoneHref}
                >
                  Call to Book
                </a>
              )}
            </div>

            <div className="lb-top">
              <span aria-live="polite">
                {activeIndex + 1} / {filteredLooks.length}
              </span>

              <button
                className="x"
                type="button"
                aria-label="Close"
                onClick={closeLightbox}
              >
                ×
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}