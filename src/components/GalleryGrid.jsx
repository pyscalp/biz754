import { useState } from 'react';
import { motion } from 'framer-motion';
import LazyImage from './LazyImage';

/**
 * GalleryGrid component to display a responsive grid of images with lazy loading and fade-in animations.
 * Includes a simple lightbox functionality.
 * @param {object} props - Component props.
 * @param {Array<object>} props.images - An array of image objects, each with `src`, `alt`, and `category`.
 * @param {string} [props.className=''] - Additional Tailwind CSS classes for the grid container.
 */
function GalleryGrid({ images, className = '' }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (image) => {
    setSelectedImage(image);
    setLightboxOpen(true);
    if (typeof window !== 'undefined') {
      document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
    if (typeof window !== 'undefined') {
      document.body.style.overflow = ''; // Restore scrolling
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {images.map((image, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: index * 0.1 }}
          className="relative group cursor-pointer rounded-lg overflow-hidden shadow-md"
          onClick={() => openLightbox(image)}
        >
          <LazyImage
            src={image.src}
            alt={image.alt}
            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-white text-lg font-semibold">{image.alt}</p>
          </div>
        </motion.div>
      ))}

      {/* Lightbox */}
      {lightboxOpen && selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-80 z-[999] flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative max-w-3xl max-h-[90vh] bg-white rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on the image itself
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[80vh] object-contain"
            />
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white text-3xl bg-gray-800 bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-colors duration-200"
              aria-label="Close lightbox"
            >
              &times;
            </button>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 text-white text-center">
              <p className="text-lg font-semibold">{selectedImage.alt}</p>
              <p className="text-sm text-gray-300">{selectedImage.category}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default GalleryGrid;