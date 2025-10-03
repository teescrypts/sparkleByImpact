import { useState, useEffect, useRef } from "react";

export function useScrollableIndex<T>(items?: T[]) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isProgrammaticScroll, setIsProgrammaticScroll] = useState(false);
  const scrollbarRef = useRef<any>(null); // eslint-disable-line @typescript-eslint/no-explicit-any

  const handleScrollLeft = () => {
    if (currentIndex > 0) {
      setIsProgrammaticScroll(true);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleScrollRight = () => {
    if (items) {
      if (currentIndex < items.length - 1) {
        setIsProgrammaticScroll(true);
        setCurrentIndex((prev) => prev + 1);
      }
    }
  };

  // Scroll programmatically when index changes
  useEffect(() => {
    if (scrollbarRef.current && isProgrammaticScroll) {
      const scrollbarElement = scrollbarRef.current.getScrollElement?.();

      if (items) {
        if (scrollbarElement) {
          const itemWidth = scrollbarElement.scrollWidth / items.length;
          scrollbarElement.scrollTo({
            left: currentIndex * itemWidth,
            behavior: "smooth",
          });
        }

        const timer = setTimeout(() => setIsProgrammaticScroll(false), 300);
        return () => clearTimeout(timer);
      }
    }
  }, [currentIndex, items?.length, isProgrammaticScroll, items]);

  // Update index on manual scroll/swipe
  useEffect(() => {
    const handleScroll = () => {
      if (isProgrammaticScroll) return;

      if (items) {
        if (scrollbarRef.current) {
          const scrollbarElement = scrollbarRef.current.getScrollElement?.();

          if (scrollbarElement) {
            const itemWidth = scrollbarElement.scrollWidth / items.length;
            const newIndex = Math.round(
              scrollbarElement.scrollLeft / itemWidth
            );

            if (newIndex !== currentIndex) {
              setCurrentIndex(newIndex);
            }
          }
        }
      }
    };

    const scrollbarElement = scrollbarRef.current?.getScrollElement?.();
    scrollbarElement?.addEventListener("scroll", handleScroll);

    return () => scrollbarElement?.removeEventListener("scroll", handleScroll);
  }, [currentIndex, items?.length, isProgrammaticScroll, items]);

  return {
    scrollbarRef,
    currentIndex,
    handleScrollLeft,
    handleScrollRight,
    setCurrentIndex,
  };
}
