import { motion } from 'framer-motion';
import Card from './Card';

/**
 * ServiceCard component to display individual service details.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.icon - Lucide React icon component.
 * @param {string} props.title - The title of the service.
 * @param {string} props.description - A brief description of the service.
 * @param {number} [props.delay=0] - Animation delay for Framer Motion.
 */
function ServiceCard({ icon, title, description, delay = 0 }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: delay } },
  };

  return (
    <Card animationProps={{ variants: cardVariants, initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.5 } }} className="text-center">
      <div className="p-4 bg-primary-DEFAULT text-white rounded-full inline-flex mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </Card>
  );
}

export default ServiceCard;