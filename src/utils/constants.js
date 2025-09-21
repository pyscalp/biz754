import { Facebook, Twitter, Linkedin } from 'lucide-react';

/**
 * Defines navigation links for the Navbar and Footer.
 */
export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

/**
 * Defines social media links for the Footer and Contact page.
 */
export const socialLinks = [
  {
    name: 'Facebook',
    url: 'https://facebook.com/websitebuilder',
    icon: <Facebook className="w-6 h-6" />,
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/websitebuilder',
    icon: <Twitter className="w-6 h-6" />,
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/company/websitebuilder',
    icon: <Linkedin className="w-6 h-6" />,
  },
];

// Add other constants here if needed, e.g., API_BASE_URL, etc.