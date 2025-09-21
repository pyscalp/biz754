import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import { Code, Palette, Rocket, Users } from 'lucide-react';

/**
 * Home page component displaying a hero section, services preview, testimonials, and a CTA.
 */
function Home() {
  const services = [
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'Stunning Design',
      description: 'Visually appealing and user-friendly interfaces tailored to your brand.',
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Custom Development',
      description: 'Robust and scalable solutions built with the latest technologies.',
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: 'Performance Optimization',
      description: 'Fast loading speeds and smooth user experiences across all devices.',
    },
  ];

  const testimonials = [
    {
      quote: 'Website Builder transformed our online presence. The design is modern, and the site is incredibly fast!',
      author: 'Jane Doe',
      position: 'CEO, Tech Solutions',
    },
    {
      quote: 'Professional, responsive, and delivered on time. Highly recommend their services for any business.',
      author: 'John Smith',
      position: 'Founder, Creative Agency',
    },
    {
      quote: 'Our new website perfectly captures our brand identity. The team was a pleasure to work with!',
      author: 'Emily White',
      position: 'Marketing Director, Global Corp',
    },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <>
      <HeroSection />

      {/* Services Preview Section */}
      <section className="py-16 bg-background-dark">
        <div className="container">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center mb-12"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Our Core Services
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 0.2}
              />
            ))}
          </div>
          <motion.div
            className="text-center mt-12"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Link to="/services">
              <Button variant="outline" size="lg">
                View All Services
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center mb-12"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            What Our Clients Say
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.author}
                quote={testimonial.quote}
                author={testimonial.author}
                position={testimonial.position}
                delay={index * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-primary-dark text-white text-center">
        <div className="container">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            Ready to Build Your Online Presence?
          </motion.h2>
          <motion.p
            className="text-lg mb-8 max-w-2xl mx-auto"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Let's create a powerful and engaging website that drives results for your business.
          </motion.p>
          <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <Link to="/contact">
              <Button variant="secondary" size="lg" className="bg-white text-primary-dark hover:bg-gray-100">
                Contact Us Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Home;