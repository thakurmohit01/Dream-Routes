import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GALLERY_PHOTOS, PACKAGES } from '../data.js';

const DEFAULT_SLUG = PACKAGES[0].slug;
const CATEGORIES = ['All', 'Shimla', 'Manali', 'Kullu & Naggar'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const visiblePhotos =
    activeCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);

  const selectedPhoto =
    selectedIndex !== null ? visiblePhotos[selectedIndex] || null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, visiblePhotos.length]);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Himachal Photo Gallery</h1>
          <p>
            A glimpse along our Delhi–Shimla–Manali–Naggar route — hill ridges,
            cedarwood temples, snow valleys, and riverside drives.
          </p>
          <div className="page-header-meta">
            <span className="header-pill">
              {GALLERY_PHOTOS.length} destination photos
            </span>
            <span className="header-pill">Shimla • Manali • Kullu • Naggar</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            className="gallery-filters"
            role="group"
            aria-label="Filter gallery by destination"
          >
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? GALLERY_PHOTOS.length
                  : GALLERY_PHOTOS.filter((p) => p.category === cat).length;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`btn btn-sm ${
                    isActive ? '' : 'btn-secondary'
                  }`}
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveCategory(cat);
                    setSelectedIndex(null);
                  }}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="gallery-grid">
            {visiblePhotos.map((photo, index) => (
              <figure key={photo.id} className="gallery-card">
                <button
                  type="button"
                  className="gallery-trigger"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Open larger view of ${photo.title}`}
                >
                  <div
                    className={`photo-slot ${
                      photo.altGradient ? 'photo-slot-alt' : ''
                    }`}
                  >
                    <img
                      className="photo-slot-img"
                      src={photo.imageUrl}
                      alt={photo.imageAlt}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <span className="photo-slot-badge">{photo.location}</span>
                  </div>
                </button>
                <figcaption className="gallery-caption">
                  <h3>{photo.title}</h3>
                  <p className="muted" style={{ marginBottom: 0, fontSize: '0.88rem' }}>
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="card-flat" style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <h2>Ready to see these hills in person?</h2>
            <p className="muted" style={{ maxWidth: '52ch', marginInline: 'auto' }}>
              Explore our 6-day Shimla Manali cab tour with private transport,
              curated hotels, and daily breakfast &amp; dinner.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to={`/book/${DEFAULT_SLUG}`} className="btn">
                Book now
              </Link>
              <Link to={`/packages/${DEFAULT_SLUG}`} className="btn btn-secondary">
                View itinerary
              </Link>
            </div>
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-head">
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.15rem' }}>
                  {selectedPhoto.location} • {selectedIndex + 1} of{' '}
                  {visiblePhotos.length}
                </span>
                <h2 style={{ fontSize: '1.35rem', marginBottom: 0 }}>
                  {selectedPhoto.title}
                </h2>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo viewer"
              >
                Close
              </button>
            </div>

            <div className="lightbox-media">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.imageAlt}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>

            <div className="lightbox-foot">
              <p className="muted" style={{ marginBottom: 0 }}>
                {selectedPhoto.caption}
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + visiblePhotos.length) %
                        visiblePhotos.length
                    )
                  }
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % visiblePhotos.length)
                  }
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
