import { motion } from 'framer-motion';
import Card from './Card';
import { Linkedin } from 'lucide-react';

/**
 * TeamMemberCard component to display information about a team member.
 * @param {object} props - Component props.
 * @param {string} props.imageSrc - Source URL for the team member's image.
 * @param {string} props.name - The name of the team member.
 * @param {string} props.role - The role of the team member.
 * @param {string} [props.linkedinUrl] - Optional LinkedIn profile URL.
 * @param {number} [props.delay=0] - Animation delay for Framer Motion.
 */
function TeamMemberCard({ imageSrc, name, role, linkedinUrl, delay = 0 }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: delay } },
  };

  return (
    <Card animationProps={{ variants: cardVariants, initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.5 } }} className="text-center">
      <img
        src={imageSrc}
        alt={name}
        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-primary-DEFAULT"
      />
      <h3 className="text-xl font-semibold mb-1">{name}</h3>
      <p className="text-primary-dark mb-3">{role}</p>
      {linkedinUrl && (
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-gray-500 hover:text-primary-DEFAULT transition-colors duration-200"
          aria-label={`LinkedIn profile of ${name}`}
        >
          <Linkedin className="w-5 h-5 mr-1" />
          LinkedIn
        </a>
      )}
    </Card>
  );
}

export default TeamMemberCard;