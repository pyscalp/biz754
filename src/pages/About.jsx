import { motion } from 'framer-motion';
import TeamMemberCard from '../components/TeamMemberCard';
import { Globe, Heart, Users, Building } from 'lucide-react';

/**
 * About page component displaying company story, team members, values, and mission.
 */
function About() {
  const teamMembers = [
    {
      imageSrc: 'https://via.placeholder.com/150/3B82F6/FFFFFF?text=JD', // Placeholder image
      name: 'John Doe',
      role: 'CEO & Lead Developer',
      linkedinUrl: 'https://linkedin.com/in/johndoe',
    },
    {
      imageSrc: 'https://via.placeholder.com/150/10B981/FFFFFF?text=AS', // Placeholder image
      name: 'Alice Smith',
      role: 'Head of Design',
      linkedinUrl: 'https://linkedin.com/in/alicesmith',
    },
    {
      imageSrc: 'https://via.placeholder.com/150/6D28D9/FFFFFF?text=MB', // Placeholder image
      name: 'Michael Brown',
      role: 'Marketing Strategist',
      linkedinUrl: 'https://linkedin.com/in/michaelbrown',
    },
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8 text-accent-DEFAULT" />,
      title: 'Client-Centric',
      description: 'Your success is our priority. We listen, understand, and deliver solutions that exceed expectations.',
    },
    {
      icon: <Globe className="w-8 h-8 text-accent-DEFAULT" />,
      title: 'Innovation',
      description: 'Staying ahead of trends to provide cutting-edge web solutions and technologies.',
    },
    {
      icon: <Users className="w-8 h-8 text-accent-DEFAULT" />,
      title: 'Collaboration',
      description: 'Working closely with our clients and within our team to achieve shared goals.',
    },
    {
      icon: <Building className="w-8 h-8 text-accent-DEFAULT" />,
      title: 'Integrity',
      description: 'Operating with transparency, honesty, and ethical practices in all our endeavors.',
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
        {/* Hero Section for About Page */}
        <motion.section
          className="text-center mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            About Website Builder
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We are passionate about empowering businesses and individuals with exceptional online presences.
          </p>
        </motion.section>

        {/* Company Story */}
        <motion.section
          className="mb-16 bg-white p-8 rounded-lg shadow-md"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Story</h2>
          <div className="prose max-w-none text-gray-700">
            <p>
              Founded in 2020, Website Builder started with a simple mission: to make professional web design accessible and affordable for everyone. We saw a gap in the market for high-quality, custom websites that didn't require a massive budget or complex technical knowledge. Our journey began with a small team of dedicated developers and designers, united by a passion for digital craftsmanship.
            </p>
            <p>
              Over the years, we've grown into a full-service agency, helping hundreds of businesses, from startups to established enterprises, establish a strong and engaging online presence. We pride ourselves on our collaborative approach, working closely with clients to understand their unique vision and translate it into a stunning, functional website.
            </p>
            <p>
              Today, we continue to innovate, leveraging the latest technologies and design principles to deliver websites that not only look great but also perform exceptionally, driving growth and achieving business objectives.
            </p>
          </div>
        </motion.section>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.section
            className="bg-white p-8 rounded-lg shadow-md"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700">
              To empower businesses with cutting-edge, user-friendly, and visually captivating websites that drive engagement, foster growth, and achieve measurable results. We strive to simplify the web development process, making it an enjoyable and rewarding experience for our clients.
            </p>
          </motion.section>
          <motion.section
            className="bg-white p-8 rounded-lg shadow-md"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700">
              To be the leading website builder platform, recognized for innovation, quality, and exceptional customer service, enabling businesses worldwide to thrive in the digital landscape.
            </p>
          </motion.section>
        </div>

        {/* Our Values */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="text-center bg-white p-6 rounded-lg shadow-md"
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="mb-4 flex justify-center">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Our Team */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <TeamMemberCard
                key={member.name}
                imageSrc={member.imageSrc}
                name={member.name}
                role={member.role}
                linkedinUrl={member.linkedinUrl}
                delay={index * 0.2}
              />
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export default About;