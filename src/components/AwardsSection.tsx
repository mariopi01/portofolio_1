import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';
import { Trophy, Star, CheckCircle } from 'lucide-react';

interface AwardCardProps {
  icon: React.ElementType;
  year: string;
  title: string;
  description: string;
}

const AwardCard: React.FC<AwardCardProps> = ({ icon: Icon, year, title, description }) => {
  return (
    <motion.div
      className="bg-white p-6 rounded-lg shadow-md text-center border border-gray-100"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -5, boxShadow: "0 8px 16px rgba(0,0,0,0.1)" }}
    >
      <div className="flex justify-center mb-4">
        <Icon className="text-primary w-12 h-12" />
      </div>
      <p className="text-gray-500 text-sm mb-2">{year}</p>
      <h3 className="text-xl font-bold text-darkText mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

const AwardsSection = () => {
  const awards = [
    {
      icon: Trophy,
      year: '2023',
      title: 'Best Digital Agency',
      description: 'Recognized for outstanding innovation and client satisfaction.',
    },
    {
      icon: Star,
      year: '2022',
      title: 'Excellence in UI/UX',
      description: 'Awarded for creating highly intuitive and visually appealing interfaces.',
    },
    {
      icon: CheckCircle,
      year: '2021',
      title: 'Top Web Development Firm',
      description: 'Acknowledged for delivering robust and scalable web solutions.',
    },
  ];

  return (
    <section id="awards" className="px-4 py-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Awards & Recognitions"
          subtitle="Our commitment to excellence has been recognized by industry leaders."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {awards.map((award, index) => (
            <AwardCard key={index} {...award} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
