import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { CheckCircle, Award, Users, Clock, Globe, Lightbulb, ShieldCheck, Cloud } from 'lucide-react';

const amenities = [
  { icon: <CheckCircle size={32} className="text-primary" />, name: 'Quality Assurance' },
  { icon: <Award size={32} className="text-primary" />, name: 'Award-Winning Team' },
  { icon: <Users size={32} className="text-primary" />, name: 'Client-Centric Approach' },
  { icon: <Clock size={32} className="text-primary" />, name: 'Timely Delivery' },
  { icon: <Globe size={32} className="text-primary" />, name: 'Global Standards' },
  { icon: <Lightbulb size={32} className="text-primary" />, name: 'Innovative Solutions' },
  { icon: <ShieldCheck size={32} className="text-primary" />, name: 'Data Security' },
  { icon: <Cloud size={32} className="text-primary" />, name: 'Cloud Integration' },
];

const AmenitiesSection = () => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="amenities" className="px-4 py-16 bg-darkBg text-lightText">
      <SectionTitle
        title="Our Core Values"
        subtitle="We are committed to delivering excellence through our foundational principles."
      />
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
        {amenities.map((amenity, index) => (
          <motion.div
            key={amenity.name}
            className="flex items-center space-x-4 p-6 bg-gray-800 rounded-lg shadow-lg"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={itemVariants}
            custom={index}
            whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
          >
            {amenity.icon}
            <span className="text-lg font-medium">{amenity.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AmenitiesSection;
