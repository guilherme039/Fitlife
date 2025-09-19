import { useState, useEffect, RefObject } from 'react';

interface ObserverOptions {
  threshold?: number;
  root?: Element | null;
  rootMargin?: string;
  triggerOnce?: boolean;
}

const useIntersectionObserver = (
  ref: RefObject<HTMLElement>,
  options: ObserverOptions = {}
): boolean => {
  const [isIntersecting, setIntersecting] = useState(false);
  const { threshold = 0.1, root = null, rootMargin = '0px', triggerOnce = true } = options;

  useEffect(() => {
    // Ensure this code only runs on the client
    if (typeof window.IntersectionObserver === 'undefined') {
        console.warn('IntersectionObserver is not supported by this browser.');
        setIntersecting(true); // Default to visible for older browsers
        return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          if (triggerOnce && ref.current) {
            observer.unobserve(ref.current);
          }
        } else {
          if (!triggerOnce) {
            setIntersecting(false);
          }
        }
      },
      {
        threshold,
        root,
        rootMargin,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, threshold, root, rootMargin, triggerOnce]);

  return isIntersecting;
};

export default useIntersectionObserver;
