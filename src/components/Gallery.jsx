import { useState, useEffect } from 'react';

const media = [
  { type: 'image', src: '/gallery/IMG_0940.JPG' },
  { type: 'image', src: '/gallery/a0fdfcd4-bb0d-4f85-abee-5a38570c22b0.jpg' },
  { type: 'video', src: '/gallery/78d91903-b810-4cd2-8b45-4a58936ff4b5.mp4' },
];

function Gallery() {
  const [lightbox, setLightbox] = useState(null); // index of open item, or null

  // Close on Escape key
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const prev = () => setLightbox((i) => (i - 1 + media.length) % media.length);
  const next = () => setLightbox((i) => (i + 1) % media.length);

  return (
    <section className="section section--white" id="gallery">
      <div className="inner">
        <div className="section-header section-header--centered">
          <span className="section-tag">Memories</span>
          <h2 className="section-title">Photo Gallery</h2>
          <p className="section-desc">A glimpse of our cherished moments together.</p>
        </div>

        <div className="gallery__grid">
          {media.map((item, i) => (
            <button
              key={i}
              className="gallery__thumb"
              onClick={() => setLightbox(i)}
              aria-label={`Open ${item.type} ${i + 1}`}
            >
              {item.type === 'image' ? (
                <img src={item.src} alt={`Gallery photo ${i + 1}`} />
              ) : (
                <div className="gallery__video-thumb">
                  <video src={item.src} muted preload="metadata" />
                  <div className="gallery__play-icon">▶</div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="lightbox__close" onClick={() => setLightbox(null)} aria-label="Close">✕</button>
          <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">‹</button>
          <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">›</button>

          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            {media[lightbox].type === 'image' ? (
              <img src={media[lightbox].src} alt={`Gallery photo ${lightbox + 1}`} />
            ) : (
              <video src={media[lightbox].src} controls autoPlay />
            )}
          </div>

          <div className="lightbox__counter">{lightbox + 1} / {media.length}</div>
        </div>
      )}
    </section>
  );
}

export default Gallery;
