import { motion } from 'framer-motion';
import Button from './Button';
import AnimatedText from './AnimatedText';
import { Link } from 'react-router-dom';

/**
 * HeroSection component with a full-screen background, animated headline,
 * value proposition, and a call-to-action button.
 */
function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      {/* Background Image/Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark to-indigo-700">
        {/* Optional: Add a subtle SVG pattern or image here */}
        <img src="/images/hero-bg.svg" alt="Abstract background pattern" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      </div>

      <div className="relative z-10 text-white px-4 max-w-4xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <AnimatedText
            text="Build Your Dream Website, Effortlessly."
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4"
            delay={0.5}
          />
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl md:text-2xl mb-8 max-w-2xl mx-auto"
          >
            From stunning designs to powerful functionality, we provide the tools and expertise to bring your vision to life.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link to="/services">
              <Button variant="primary" size="lg" className="bg-accent-DEFAULT hover:bg-accent-light text-white shadow-lg">
                Get Started Today
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;