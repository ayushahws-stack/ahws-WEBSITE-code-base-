import { useState, useEffect, useRef } from 'react';

export default function GlobalImageLightbox() {
  const [image, setImage] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      const img = e.target.closest('img');
      if (!img) return;
      if (
        img.closest('header, nav, a, button, .leader-meta, .sports-img-wrap, .infra-img-modal-box, .lab-modal-box, .gallery-card, .gallery-item, .infra-card')
      ) {
        return;
      }
      const rect = img.getBoundingClientRect();
      if (rect.width <= 40 && rect.height <= 40) return;

      e.stopPropagation();
      setIsFullscreen(false);
      setImage({
        src: img.currentSrc || img.src,
        alt: img.alt || 'Campus Image'
      });
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        setIsFullscreen(false);
        setImage(null);
      }
    };

    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!image) return null;

  const close = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsFullscreen(false);
    setImage(null);
  };

  const toggleFullscreen = () => {
    if (!boxRef.current) return;
    if (!document.fullscreenElement) {
      boxRef.current.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => setIsFullscreen((v) => !v));
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => setIsFullscreen(false));
    }
  };

  return (
    <div className="infra-img-modal-backdrop" onClick={close}>
      <div
        ref={boxRef}
        className={`infra-img-modal-box ${isFullscreen ? 'is-fullscreen' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={image.alt}
      >
        <div className="infra-img-modal-actions">
          <button
            type="button"
            className="infra-img-modal-fullscreen"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? '⤢' : '⛶'}
          </button>
          <button
            type="button"
            className="infra-img-modal-close"
            onClick={close}
            aria-label="Close image popup"
            title="Close"
          >
            ✕
          </button>
        </div>
        <img src={image.src} alt={image.alt} className="infra-img-modal-img" />
        {image.alt && <div className="infra-img-modal-caption">{image.alt}</div>}
      </div>
    </div>
  );
}
