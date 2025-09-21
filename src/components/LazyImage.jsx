import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * LazyImage component for lazy loading images using Intersection Observer.
 * @param {object} props - Component props.
 * @param {string} props.src - The source URL of the image.
 * @param {string} props.alt - The alt text for the image.
 * @param {string} [props.className=''] - Additional Tailwind CSS classes for the image.
 */
function LazyImage({ src, alt, className = '' }) {
  const [isVisible, setIsVisible] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '100px', // Load image when it's 100px from viewport
        threshold: 0.1,
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, []);

  return (
    <motion.img
      ref={imgRef}
      src={isVisible ? src : 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs='} // Placeholder for lazy loading
      alt={alt}
      className={`${className} ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      initial={{ opacity: 0 }}
      animate={isVisible ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }}
      loading="lazy" // Native lazy loading as a fallback/enhancement
    />
  );
}

export default LazyImage;