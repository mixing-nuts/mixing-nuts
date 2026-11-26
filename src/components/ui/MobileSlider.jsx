import { useState, useRef, useEffect } from 'react';
import './MobileSlider.css';

const MobileSlider = ({ children, gridClass = '', desktopScroll = false }) => {
  const [current, setCurrent] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const trackRef = useRef(null);
  const touchStart = useRef(null);
  const touchEnd = useRef(null);
  const items = Array.isArray(children) ? children : [children];
  const total = items.length;

  useEffect(() => {
    if (!desktopScroll) return undefined;

    const track = trackRef.current;
    if (!track) return undefined;

    const updateScrollState = () => {
      setCanScrollPrev(track.scrollLeft > 4);
      setCanScrollNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
    };

    updateScrollState();
    track.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      track.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [desktopScroll, total]);

  const goTo = (index) => {
    if (index >= 0 && index < total) setCurrent(index);
  };

  const handleTouchStart = (e) => {
    touchEnd.current = null;
    touchStart.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStart.current || !touchEnd.current) return;
    const distance = touchStart.current - touchEnd.current;
    const minSwipe = 50;

    if (distance > minSwipe && current < total - 1) {
      setCurrent((prev) => prev + 1);
    } else if (distance < -minSwipe && current > 0) {
      setCurrent((prev) => prev - 1);
    }

    touchStart.current = null;
    touchEnd.current = null;
  };

  const scrollDesktop = (direction) => {
    const track = trackRef.current;
    const slide = track?.querySelector('.mobile-slider__slide');
    if (!track || !slide) return;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap) || parseFloat(styles.gap) || 0;
    const step = slide.getBoundingClientRect().width + gap;

    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div className={`mobile-slider${desktopScroll ? ' mobile-slider--desktop-scroll' : ''}`}>
      <div
        ref={trackRef}
        className={`mobile-slider__track ${gridClass}`}
        style={{ transform: `translateX(-${current * 100}%)` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {items.map((child, i) => (
          <div className="mobile-slider__slide" key={i}>
            {child}
          </div>
        ))}
      </div>

      {total > 1 && (
        <div className="mobile-slider__dots">
          {items.map((_, i) => (
            <button
              key={i}
              className={`mobile-slider__dot ${i === current ? 'mobile-slider__dot--active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}

      {desktopScroll && total > 1 && (
        <div className="mobile-slider__desktop-controls">
          <button
            type="button"
            className="mobile-slider__desktop-control"
            onClick={() => scrollDesktop(-1)}
            disabled={!canScrollPrev}
            aria-label="Anterior"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            className="mobile-slider__desktop-control"
            onClick={() => scrollDesktop(1)}
            disabled={!canScrollNext}
            aria-label="Siguiente"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default MobileSlider;
