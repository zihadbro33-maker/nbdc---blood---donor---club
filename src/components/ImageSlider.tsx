import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';
import type { SliderItem } from '../types/nbdc';

interface ImageSliderProps {
  items: SliderItem[];
}

export const ImageSlider: React.FC<ImageSliderProps> = ({ items }) => {
  const activeItems = items.filter((item) => item.active !== false);
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeItems.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % activeItems.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [activeItems.length]);

  useEffect(() => {
    if (index >= activeItems.length && activeItems.length > 0) {
      setIndex(0);
    }
  }, [activeItems.length, index]);

  const goPrev = () => {
    if (activeItems.length === 0) return;
    setIndex((prev) => (prev - 1 + activeItems.length) % activeItems.length);
  };

  const goNext = () => {
    if (activeItems.length === 0) return;
    setIndex((prev) => (prev + 1) % activeItems.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  if (activeItems.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-700">
          <ImageIcon className="h-6 w-6" />
        </div>
        <h3 className="mt-3 text-base font-bold text-slate-900">
          নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC) ফটো স্লাইডার
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          অ্যাডমিন প্যানেল থেকে স্লাইডার ছবি আপলোড করলে তা স্বয়ংক্রিয়ভাবে এখানে প্রদর্শিত হবে।
        </p>
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 aspect-[16/9] max-h-[420px] w-full select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="flex h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {activeItems.map((slide) => (
          <div key={slide.id} className="relative h-full w-full shrink-0">
            <img
              src={slide.imageUrl}
              alt={slide.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 text-white">
              <h3 className="text-lg sm:text-2xl font-bold leading-snug text-balance">
                {slide.title}
              </h3>
              {slide.caption && (
                <p className="mt-1 text-xs sm:text-sm text-slate-200 line-clamp-2 max-w-2xl">
                  {slide.caption}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {activeItems.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="পূর্ববর্তী ছবি"
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs transition hover:bg-black/70 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="পরবর্তী ছবি"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs transition hover:bg-black/70 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-3 right-4 flex items-center gap-1.5">
            {activeItems.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`স্লাইড ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === index ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
