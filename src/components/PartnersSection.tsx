import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';

interface PartnerLogoProps {
  src: string;
  alt: string;
}

const PartnerLogo: React.FC<PartnerLogoProps> = ({ src, alt }) => {
  return (
    <motion.div
      className="p-4 flex items-center justify-center bg-white rounded-lg shadow-sm border border-gray-100"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.05, boxShadow: "0 4px 15px rgba(0,0,0,0.1)" }}
    >
      <img src={src} alt={alt} className="max-h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300" />
    </motion.div>
  );
};

const PartnersSection = () => {
  const partners = [
    { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1200px-Amazon_logo.svg.png', alt: 'Amazon' },
    { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1200px-Google_2015_logo.svg.png', alt: 'Google' },
    { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1200px-Apple_logo_black.svg.png', alt: 'Apple' },
    { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/1200px-Microsoft_logo.svg.png', alt: 'Microsoft' },
    { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Slack_logo.svg/1200px-Slack_logo.svg.png', alt: 'Slack' },
    { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/1200px-Netflix_2015_logo.svg.png', alt: 'Netflix' },
  ];

  return (
    <section id="partners" className="px-4 py-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Our Valued Partners"
          subtitle="We collaborate with leading companies to deliver exceptional results."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          {partners.map((partner, index) => (
            <PartnerLogo key={index} {...partner} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
