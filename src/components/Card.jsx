import { motion } from 'framer-motion';

/**
 * Generic Card component for displaying content with optional animations.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The content to be displayed inside the card.
 * @param {string} [props.className=''] - Additional Tailwind CSS classes for the card container.
 * @param {object} [props.animationProps] - Framer Motion animation properties (e.g., initial, animate, transition).
 */
function Card({ children, className = '', animationProps = {} }) {
  return (
    <motion.div
      className={`bg-white rounded-lg shadow-md p-6 ${className}`}
      {...animationProps}
    >
      {children}
    </motion.div>
  );
}

export default Card;