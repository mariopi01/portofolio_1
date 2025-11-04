import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';
import { Wifi, Coffee, Car, Award, Users, Clock, Shield, Globe } from 'lucide-react';

interface AmenityItemProps {
  icon: React.ElementType;
  name: string;
}

const AmenityItem: React.FC<AmenityItemProps> = ({ icon: Icon, name }) => {
  return (
    <motion.div
      className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.05, boxShadow: "0 4px 15px rgba(0,0,0,0.1)" }}
    >
      <Icon className="text-primary w-10 h-10 mb-3" />
      <p className="text-darkText font-semibold text-center">{name}</p>
    </motion.div>
  );
};

const AmenitiesSection = () => {
  const amenities = [
    { icon: Wifi, name: 'High-Speed Wi-Fi' },
    { icon: Coffee, name: 'Free Coffee & Snacks' },
    { icon: Car, name: 'Ample Parking' },
    { icon: Award, name: 'Quality Assurance' },
    { icon: Users, name: 'Dedicated Support' },
    { icon: Clock, name: '24/7 Availability' },
    { icon: Shield, name: 'Data Security' },
    { icon: Globe, name: 'Global Connectivity' },
  ];

  return (
    <section id="amenities" className="px-4 py-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Our Commitments"
          subtitle="We ensure a seamless and supportive experience with these key advantages."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => (
            <AmenityItem key={index} {...amenity} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
