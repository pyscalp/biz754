import { useState } from 'react';
import { motion } from 'framer-motion';
import GalleryGrid from '../components/GalleryGrid';
import Button from '../components/Button';

/**
 * Gallery page component showcasing a portfolio of projects with category filtering and a lightbox.
 */
function Gallery() {
  const allImages = [
    { src: '/images/placeholder-1.svg', alt: 'E-commerce Website', category: 'E-commerce' },
    { src: '/images/placeholder-2.svg', alt: 'Corporate Landing Page', category: 'Corporate' },
    { src: '/images/placeholder-3.svg', alt: 'Portfolio Site', category: 'Portfolio' },
    { src: '/images/placeholder-4.svg', alt: 'Blog Platform', category: 'Blog' },
    { src: '/images/placeholder-5.svg', alt: 'Service Business Site', category: 'Service' },
    { src: '/images/placeholder-6.svg', alt: 'Creative Agency Site', category: 'Portfolio' },
    { src: '/images/placeholder-1.svg', alt: 'Online Store Redesign', category: 'E-commerce' },
    { src: '/images/placeholder-2.svg', alt: 'Startup Pitch Deck Site', category: 'Corporate' },
    { src: '/images/placeholder-3.svg', alt: 'Artist Portfolio', category: 'Portfolio' },
  ];

  const categories = ['All', ...new Set(allImages.map((img) => img.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages =
    activeCategory === 'All'
      ? allImages
      : allImages.filter((img) => img.category === activeCategory);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-background-DEFAULT py-16">
      <div className="container">
        {/* Hero Section for Gallery Page */}
        <motion.section
          className="text-center mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Our Portfolio
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our diverse range of projects, showcasing our expertise in web design and development.
          </p>
        </motion.section>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'primary' : 'secondary'}
              onClick={() => setActiveCategory(category)}
              className="min-w-[120px]"
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <GalleryGrid images={filteredImages} />
      </div>
    </div>
  );
}

export default Gallery;