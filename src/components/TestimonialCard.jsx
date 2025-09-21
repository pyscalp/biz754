import { motion } from 'framer-motion';
import Card from './Card';

/**
 * TestimonialCard component to display customer testimonials.
 * @param {object} props - Component props.
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.author - The name of the person giving the testimonial.
 * @param {string} props.position - The position or company of the author.
 * @param {number} [props.delay=0] - Animation delay for Framer Motion.
 */
function TestimonialCard({ quote, author, position, delay = 0 }) {
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: delay } },
  };

  return (
    <Card animationProps={{ variants: cardVariants, initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.5 } }} className="text-center">
      <p className="text-lg italic text-gray-700 mb-4">"{quote}"</p>
      <p className="font-semibold text-primary-dark">{author}</p>
      <p className="text-sm text-gray-500">{position}</p>
    </Card>
  );
}

export default TestimonialCard;