
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { salon } from "../../data/salon";
import "./look-book.css";

const PAGE_SIZE = 8;

const CATEGORIES = {
  all: "All",
  men: "Men's Cuts",
  women: "Women's Styles",
  bridal: "Bridal & Party",
  beard: "Beard & Grooming",
};

// Add each real photo to: public/images/gallery/
// The src value must match the photo's filename.
const LOOKS = [
  {
    title: "Skin Fade + Textured Top",
    subtitle: "Modern. Clean. Timeless.",
    category: "men",
    src: "/images/gallery/skin-fade.webp",
  },
  {
    title: "Layered Cut + Soft Waves",
    subtitle: "Movement that frames your face.",
    category: "women",
    src: "/images/gallery/layered-waves.webp",
  },
  {
    title: "Bridal Curl Updo",
    subtitle: "Made for the biggest day.",
    category: "bridal",
    src: "/images/gallery/bridal-updo.webp",
  },
  {
    title: "Sharp Fade + Beard Sculpt",
    subtitle: "Defined lines, zero guesswork.",
    category: "beard",
    src: "/images/gallery/fade-beard.webp",
  },
  {
    title: "Caramel Balayage Layers",
    subtitle: "Sun-kissed colour, low upkeep.",
    category: "women",
    src: "/images/gallery/caramel-balayage.webp",
  },
  {
    title: "Curly Taper Fade",
    subtitle: "Keep the curls, lose the bulk.",
    category: "men",
    src: "/images/gallery/curly-taper.webp",
  },
  {
    title: "Classic Beard Trim",
    subtitle: "Tidy edges, natural shape.",
    category: "beard",
    src: "/images/gallery/beard-trim.webp",
  },
  {
    title: "Fade with Hair Design",
    subtitle: "A cut that carries a signature.",
    category: "men",
    src: "/images/gallery/hair-design.webp",
  },
  {
    title: "Low Bun Party Style",
    subtitle: "Elegant, secure, camera-ready.",
    category: "bridal",
    src: "/images/gallery/low-bun.webp",
  },
  {
    title: "Long Layers Blow-Dry",
    subtitle: "Glossy volume that lasts.",
    category: "women",
    src: "/images/gallery/long-layers.webp",
  },
  {
    title: "Textured Crop",
    subtitle: "Easy to style every morning.",
    category: "men",
    src: "/images/gallery/textured-crop.webp",
  },
  {
    title: "Groom Beard Shaping",
    subtitle: "Wedding-day sharp.",
    category: "beard",
    src: "/images/gallery/beard-shaping.webp",
  },
  {
    title: "Braided Bridal Bun",
    subtitle: "Traditional detail, modern finish.",
    category: "bridal",
    src: "/images/gallery/braided-bun.webp",
  },
  {
    title: "Shoulder-Length Bob",
    subtitle: "Clean, bold and effortless.",
    category: "women",
    src: "/images/gallery/shoulder-bob.webp",
  },
  {
    title: "Pompadour Fade",
    subtitle: "Volume on top, precision on the sides.",
    category: "men",
    src: "/images/gallery/pompadour-fade.webp",
  },
  {
    title: "Stubble + Line-Up",
    subtitle: "Short, sharp, sorted.",
    category: "beard",
    src: "/images/gallery/stubble-lineup.webp",
  },
];

export default function Lookbook() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const touchStartX = useRef(null);

  const filteredLooks = useMemo(
    () =>
      LOOKS.filter(
        (look) =>
          activeCategory === "all" ||
          look.category === activeCategory
      ),
    [activeCategory]
  );

  const visibleLooks = filteredLooks.slice(0, visibleCount);
  const currentLook = filteredLooks[activeIndex];

  const handleFilter = (category) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
    setActiveIndex(0);
  };

  const showNext = useCallback(() => {
    setActiveIndex((previous) =>
      (previous + 1) % filteredLooks.length
    );
  }, [filteredLooks.length]);

  const showPrevious = useCallback(() => {
    setActiveIndex((previous) =>
      (previous - 1 + filteredLooks.length) %
      filteredLooks.length
    );
  }, [filteredLooks.length]);

  const openLightbox = (index, event) => {
    openerRef.current = event.currentTarget;
    setActiveIndex(index);
    setIsOpen(true);
  };

  const closeLightbox = () => {
    setIsOpen(false);
  };

  // Open and close the native dialog.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Keyboard navigation.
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

  // Restore focus after the dialog closes.
  const handleDialogClose = () => {
    setIsOpen(false);
    openerRef.current?.focus();
  };

  // Mobile swipe navigation.
  const handleTouchStart = (event) => {
    if (event.target.closest(".thumbs")) return;

    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const difference =
      event.changedTouches[0].clientX - touchStartX.current;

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

      {/* Category filters */}
      <div className="filters" role="group" aria-label="Filter looks">
        {Object.entries(CATEGORIES).map(([key, label]) => (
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

      {/* Gallery photos */}
      <ul className="grid">
        {visibleLooks.map((look, index) => (
          <li key={look.src} style={{ "--d": index % PAGE_SIZE }}>
            <button
              type="button"
              className="tile"
              aria-label={`View ${look.title}`}
              onClick={(event) => openLightbox(index, event)}
            >
              <img
                src={look.src}
                alt={look.title}
                loading="lazy"
              />

              <span className="cap">
                <b>{look.title}</b>
                <small>{CATEGORIES[look.category]}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Load more */}
      <div className="more">
        <p className="count" aria-live="polite">
          Showing {visibleLooks.length} of {filteredLooks.length} looks
        </p>

        {visibleCount < filteredLooks.length && (
          <button
            type="button"
            className="btn-more"
            onClick={() =>
              setVisibleCount((previous) => previous + PAGE_SIZE)
            }
          >
            Load More
          </button>
        )}
      </div>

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
        {currentLook && (
          <>
            <div
              className="lb-media"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <img
                src={currentLook.src}
                alt={currentLook.title}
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
                    key={look.src}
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

              <a className="cta" href={salon.phoneHref}>
                Call to Book
              </a>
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
