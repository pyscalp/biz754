import { motion } from 'framer-motion';
import { useForm, FormProvider } from 'react-hook-form';
import FormField from '../components/FormField';
import Button from '../components/Button';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';
import { socialLinks } from '../utils/constants';

/**
 * Contact page component with a contact form, map placeholder, social links, and contact information.
 */
function Contact() {
  const methods = useForm();
  const { handleSubmit, reset } = methods;

  const onSubmit = (data) => {
    console.log('Form data submitted:', data);
    alert('Thank you for your message! We will get back to you shortly.');
    reset(); // Reset form fields after submission
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="bg-background-DEFAULT py-16">
      <div className="container">
        {/* Hero Section for Contact Page */}
        <motion.section
          className="text-center mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Have a project in mind or just want to say hello? We'd love to hear from you!
          </p>
        </motion.section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.section
            className="bg-white p-8 rounded-lg shadow-md"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
            <FormProvider {...methods}>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  name="name"
                  label="Your Name"
                  placeholder="John Doe"
                  validationRules={{ required: 'Name is required' }}
                />
                <FormField
                  name="email"
                  label="Your Email"
                  type="email"
                  placeholder="john.doe@example.com"
                  validationRules={{
                    required: 'Email is required',
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                      message: 'Invalid email address',
                    },
                  }}
                />
                <FormField
                  name="subject"
                  label="Subject"
                  placeholder="Project Inquiry"
                  validationRules={{ required: 'Subject is required' }}
                />
                <FormField
                  name="message"
                  label="Your Message"
                  type="textarea"
                  placeholder="Tell us about your project or question..."
                  validationRules={{ required: 'Message is required', minLength: { value: 10, message: 'Message must be at least 10 characters' } }}
                />
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </FormProvider>
          </motion.section>

          {/* Contact Info & Social Links */}
          <div className="space-y-12">
            <motion.section
              className="bg-white p-8 rounded-lg shadow-md"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="space-y-4 text-gray-700">
                <div className="flex items-center">
                  <Mail className="w-6 h-6 text-primary-DEFAULT mr-3" />
                  <span>info@websitebuilder.com</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-6 h-6 text-primary-DEFAULT mr-3" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-primary-DEFAULT mr-3 flex-shrink-0" />
                  <span>123 Web Street, Digital City, DC 12345</span>
                </div>
              </div>
            </motion.section>

            {/* Map Placeholder */}
            <motion.section
              className="bg-white p-8 rounded-lg shadow-md"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Location</h2>
              <div className="w-full h-64 bg-gray-200 rounded-md flex items-center justify-center text-gray-500 text-lg">
                {/* Placeholder for a map. In a real app, you'd embed Google Maps or similar. */}
                Map Placeholder
              </div>
            </motion.section>

            {/* Social Links */}
            <motion.section
              className="bg-white p-8 rounded-lg shadow-md"
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Follow Us</h2>
              <div className="flex space-x-6">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-primary-DEFAULT transition-colors duration-200"
                    aria-label={link.name}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </motion.section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;