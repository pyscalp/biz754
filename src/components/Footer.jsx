import { Link } from 'react-router-dom';
import { LayoutTemplate } from 'lucide-react';
import { navLinks, socialLinks } from '../utils/constants';

/**
 * Footer component displaying navigation links, social media, and copyright information.
 */
function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-gray-700 pb-8 mb-8">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center space-x-2 text-white text-2xl font-bold mb-4">
              <LayoutTemplate className="w-8 h-8" />
              <span>Website Builder</span>
            </Link>
            <p className="text-gray-400 text-sm">
              Crafting stunning, high-performance websites tailored to your business needs.
              Your vision, our expertise.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-primary-DEFAULT transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Connect With Us</h3>
            <p className="text-gray-400 text-sm mb-4">
              Ready to start your project? Reach out to us!
            </p>
            <div className="flex space-x-4 mb-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-primary-DEFAULT transition-colors duration-200"
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
            <p className="text-gray-400 text-sm">Email: info@websitebuilder.com</p>
            <p className="text-gray-400 text-sm">Phone: +1 (555) 123-4567</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Website Builder. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;