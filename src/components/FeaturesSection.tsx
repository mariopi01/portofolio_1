import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';
import { ShieldCheck, Rocket, TrendingUp, Globe, Zap, Lightbulb } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => {
  return (
    <motion.div
      className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 text-center border border-gray-100"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex justify-center mb-4">
        <Icon className="text-primary w-12 h-12" />
      </div>
      <h3 className="text-xl font-bold text-darkText mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Secure & Reliable',
      description: 'Robust security measures to protect your data and ensure uptime.',
    },
    {
      icon: Rocket,
      title: 'Blazing Fast',
      description: 'Optimized performance for quick loading times and smooth user experience.',
    },
    {
      icon: TrendingUp,
      title: 'Scalable Solutions',
      description: 'Architected to grow with your business, handling increasing demands effortlessly.',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Designed for international audiences with multi-language and localization support.',
    },
    {
      icon: Zap,
      title: 'Modern Technologies',
      description: 'Leveraging the latest frameworks and tools for cutting-edge development.',
    },
    {
      icon: Lightbulb,
      title: 'Innovative Design',
      description: 'Creative and unique designs that capture attention and reflect your brand.',
    },
  ];

  return (
    <section id="features" className="px-4 py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Why Choose Us?"
          subtitle="Discover the key advantages that make us the ideal partner for your digital journey."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
