import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

function getVisibleCountForWidth(width) {
  if (width >= 1024) return 5;
  if (width >= 640) return 3;
  if (width >= 400) return 2;
  return 1;
}

export default function ProductCarousel({
  products = [],
  onNavigate,
  autoPlayMs = 4500
}) {
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' ? getVisibleCountForWidth(window.innerWidth) : 5
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);

  const pauseTimeoutRef = useRef(null);
  const touchStartXRef = useRef(null);

  const total = products.length;
  const canSlide = total > visibleCount;

  // Update visible count responsively across desktop, tablet, and mobile
  useEffect(() => {
    const handleResize = () => {
      const nextCount = getVisibleCountForWidth(window.innerWidth);
      setVisibleCount((prev) => {
        if (prev !== nextCount) {
          setIsTransitioning(false);
          setCurrentIndex(0);
        }
        return nextCount;
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Ensure index remains valid when product count or viewport changes
  const safeIndex = canSlide ? Math.min(currentIndex, total) : 0;

  // Re-enable CSS transition cleanly after an instant wrap snap
  useEffect(() => {
    if (!isTransitioning) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isTransitioning]);

  const registerManualInteraction = useCallback(() => {
    setIsUserPaused(true);
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    pauseTimeoutRef.current = setTimeout(() => {
      setIsUserPaused(false);
    }, 6000);
  }, []);

  useEffect(() => {
    return () => {
      if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    };
  }, []);

  const handleNext = useCallback(
    (isManual = false) => {
      if (!canSlide) return;
      if (isManual) registerManualInteraction();
      setIsTransitioning(true);
      setCurrentIndex((prev) => (prev >= total ? 1 : prev + 1));
    },
    [canSlide, total, registerManualInteraction]
  );

  const handlePrev = useCallback(() => {
    if (!canSlide) return;
    registerManualInteraction();

    if (safeIndex <= 0) {
      setIsTransitioning(false);
      setCurrentIndex(total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setCurrentIndex(total - 1);
        });
      });
    } else {
      setIsTransitioning(true);
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  }, [canSlide, safeIndex, total, registerManualInteraction]);

  const handleDotClick = (dotIndex) => {
    if (!canSlide) return;
    registerManualInteraction();
    setIsTransitioning(true);
    setCurrentIndex(dotIndex);
  };

  const handleTransitionEnd = () => {
    if (canSlide && safeIndex >= total) {
      setIsTransitioning(false);
      setCurrentIndex(0);
    }
  };

  // Automatic forward scrolling every ~4.5s, paused on hover or manual interaction
  useEffect(() => {
    if (!canSlide || isHovered || isUserPaused) return;
    const timer = setInterval(() => {
      handleNext(false);
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [canSlide, isHovered, isUserPaused, autoPlayMs, handleNext]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || !canSlide) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (deltaX < -40) handleNext(true);
    if (deltaX > 40) handlePrev();
  };

  if (!total) return null;

  const trackItems = canSlide ? [...products, ...products.slice(0, visibleCount)] : products;
  const activeDot = ((safeIndex % total) + total) % total;
  const slideWidthPct = 100 / visibleCount;
  const translatePct = safeIndex * slideWidthPct;

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Left Arrow */}
      {canSlide && (
        <button
          type="button"
          onClick={handlePrev}
          className="absolute -left-2 sm:-left-3 top-[38%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-[#37413F] hover:text-emerald-700 shadow-md flex items-center justify-center transition-all cursor-pointer"
          aria-label="Previous products"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}

      {/* Viewport & Sliding Track */}
      <div className="overflow-hidden w-full">
        <div className="-mx-1.5">
          <div
            onTransitionEnd={handleTransitionEnd}
            className="flex w-full will-change-transform"
            style={{
              transform: `translate3d(-${translatePct}%, 0, 0)`,
              transition: isTransitioning ? 'transform 500ms cubic-bezier(0.25, 1, 0.5, 1)' : 'none'
            }}
          >
            {trackItems.map((prod, idx) => (
              <div
                key={`${prod.id}-${idx}`}
                className="px-1.5 shrink-0"
                style={{ flex: `0 0 ${slideWidthPct}%` }}
                aria-hidden={idx >= total}
              >
                <ProductCard
                  product={prod}
                  onNavigate={onNavigate}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Arrow */}
      {canSlide && (
        <button
          type="button"
          onClick={() => handleNext(true)}
          className="absolute -right-2 sm:-right-3 top-[38%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-[#37413F] hover:text-emerald-700 shadow-md flex items-center justify-center transition-all cursor-pointer"
          aria-label="Next products"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}

      {/* Pagination Dots */}
      {canSlide && (
        <div className="flex items-center justify-center gap-1.5 mt-4">
          {products.map((prod, idx) => (
            <button
              key={`dot-${prod.id}`}
              type="button"
              onClick={() => handleDotClick(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeDot === idx
                  ? 'w-5 bg-emerald-600'
                  : 'w-2 bg-slate-300 hover:bg-emerald-400'
              }`}
              aria-label={`Go to product ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
