import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';
import { Code, Layout, Smartphone, Zap } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: Icon, title, description }) => {
  return (
    <motion.div
      className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex justify-center mb-6">
        <Icon className="text-primary w-16 h-16" />
      </div>
      <h3 className="text-xl font-bold text-darkText mb-4">{title}</h3>
      <p className="text-gray-600">{description}</p>
      <motion.a
        href="#contact"
        className="inline-block mt-6 text-primary hover:text-secondary font-semibold transition-colors duration-300"
        whileHover={{ x: 5 }}
      >
        Learn More &rarr;
      </motion.a>
    </motion.div>
  );
};

const ServicesSection = () => {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Building robust, scalable, and high-performance web applications tailored to your business needs.',
    },
    {
      icon: Layout,
      title: 'UI/UX Design',
      description: 'Crafting intuitive and engaging user interfaces that provide exceptional user experiences.',
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Developing cross-platform mobile applications for iOS and Android with a focus on performance and design.',
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Enhancing your website speed and efficiency for better user experience and search engine rankings.',
    },
  ];

  return (
    <section id="services" className="px-4 py-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Our Core Services"
          subtitle="We offer a comprehensive suite of services to bring your digital ideas to life."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
