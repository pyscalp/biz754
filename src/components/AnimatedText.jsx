import { motion } from 'framer-motion';

/**
 * AnimatedText component for animating text, typically headlines, word by word.
 * @param {object} props - Component props.
 * @param {string} props.text - The text string to animate.
 * @param {string} [props.className=''] - Additional Tailwind CSS classes for the text container.
 * @param {number} [props.delay=0] - Initial delay before the animation starts.
 */
function AnimatedText({ text, className = '', delay = 0 }) {
  const words = text.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h1
      className={`inline-block ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          key={index}
          className="inline-block mr-2" // Add margin for spacing between words
        >
          {word}
        </motion.span>
      ))}
    </motion.h1>
  );
}

export default AnimatedText;