import { useState, useEffect, useCallback } from 'react';

interface ScrollState {
  scrollY: number;
  isScrolled: boolean;
  scrollDirection: 'up' | 'down';
}

export const useScroll = (threshold: number = 50): ScrollState => {
  const [scrollState, setScrollState] = useState<ScrollState>({
    scrollY: 0,
    isScrolled: false,
    scrollDirection: 'up',
  });

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    setScrollState((prev) => ({
      scrollY: currentScrollY,
      isScrolled: currentScrollY > threshold,
      scrollDirection: currentScrollY > prev.scrollY ? 'down' : 'up',
    }));
  }, [threshold]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return scrollState;
};

export const useIntersectionObserver = (
  options: IntersectionObserverInit = {}
): [React.RefObject<HTMLDivElement | null>, boolean] => {
  const [ref, setRef] = useState<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(ref);
      }
    }, { threshold: 0.1, ...options });

    observer.observe(ref);

    return () => {
      if (ref) observer.unobserve(ref);
    };
  }, [ref, options]);

  const callbackRef = useCallback((node: HTMLDivElement | null) => {
    setRef(node);
  }, []);

  return [callbackRef as unknown as React.RefObject<HTMLDivElement | null>, isVisible];
};
