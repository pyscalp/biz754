import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { Code, Palette, Rocket, Smartphone, Search, ShieldCheck, Check } from 'lucide-react';

/**
 * Services page component displaying detailed service offerings, pricing, and features.
 */
function Services() {
  const coreServices = [
    {
      icon: <Palette className="w-7 h-7" />,
      title: 'Custom Web Design',
      description: 'Unique, modern, and responsive designs that reflect your brand identity and engage your audience.',
    },
    {
      icon: <Code className="w-7 h-7" />,
      title: 'Full-Stack Development',
      description: 'Robust and scalable web applications built with cutting-edge technologies for optimal performance.',
    },
    {
      icon: <Smartphone className="w-7 h-7" />,
      title: 'Mobile-First Responsiveness',
      description: 'Ensuring your website looks and functions flawlessly on all devices, from desktops to smartphones.',
    },
    {
      icon: <Search className="w-7 h-7" />,
      title: 'SEO Optimization',
      description: 'Implementing best practices to improve your search engine rankings and drive organic traffic.',
    },
    {
      icon: <Rocket className="w-7 h-7" />,
      title: 'Performance & Speed',
      description: 'Optimizing your site for lightning-fast loading times and a smooth user experience.',
    },
    {
      icon: <ShieldCheck className="w-7 h-7" />,
      title: 'Website Maintenance',
      description: 'Ongoing support, security updates, and content management to keep your site running perfectly.',
    },
  ];

  const pricingPlans = [
    {
      name: 'Basic',
      price: '$499',
      features: [
        '5-page website',
        'Responsive design',
        'Basic SEO setup',
        'Contact form',
        '1-month support',
      ],
      cta: 'Choose Basic',
    },
    {
      name: 'Standard',
      price: '$999',
      features: [
        '10-page website',
        'Custom design',
        'Advanced SEO',
        'Blog integration',
        '3-month support',
        'Social media integration',
      ],
      cta: 'Choose Standard',
      highlight: true,
    },
    {
      name: 'Premium',
      price: '$1999+',
      features: [
        'Unlimited pages',
        'Bespoke design',
        'E-commerce functionality',
        'CRM integration',
        '6-month priority support',
        'Performance optimization',
      ],
      cta: 'Choose Premium',
    },
  ];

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
        {/* Hero Section for Services Page */}
        <motion.section
          className="text-center mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Our Comprehensive Services
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We offer a full spectrum of web development services to help your business thrive online.
          </p>
        </motion.section>

        {/* Service Cards */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreServices.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </motion.section>

        {/* Pricing Section */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Flexible Pricing Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                className={`bg-white rounded-lg shadow-lg p-8 text-center ${plan.highlight ? 'border-2 border-primary-DEFAULT scale-105' : ''}`}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.15 }}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{plan.name}</h3>
                <p className="text-5xl font-extrabold text-primary-DEFAULT mb-6">{plan.price}</p>
                <ul className="text-gray-700 space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center justify-center text-left">
                      <Check className="w-5 h-5 text-accent-DEFAULT mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={plan.highlight ? 'primary' : 'outline'} size="lg">
                  {plan.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Features Section (Additional) */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Expert Team</h3>
              <p className="text-gray-700">
                Our team comprises experienced designers, developers, and strategists dedicated to delivering excellence. We stay updated with the latest industry trends and technologies to provide you with the best solutions.
              </p>
            </motion.div>
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Tailored Solutions</h3>
              <p className="text-gray-700">
                We believe every business is unique. That's why we offer customized web solutions designed to meet your specific goals and requirements, ensuring your website stands out.
              </p>
            </motion.div>
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Transparent Process</h3>
              <p className="text-gray-700">
                From initial consultation to launch and beyond, we maintain clear communication and transparency. You'll be involved at every step, ensuring the final product aligns perfectly with your vision.
              </p>
            </motion.div>
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md"
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Post-Launch Support</h3>
              <p className="text-gray-700">
                Our commitment doesn't end at launch. We provide comprehensive post-launch support and maintenance to ensure your website remains secure, updated, and performs optimally.
              </p>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export default Services;