import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';

interface ProductCardProps {
  image: string;
  title: string;
  description: string;
  link: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ image, title, description, link }) => {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100"
      whileHover={{ y: -8, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-darkText mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <motion.a
          href={link}
          className="inline-block px-5 py-2 bg-primary text-white rounded-md hover:bg-secondary transition-colors duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View Details
        </motion.a>
      </div>
    </motion.div>
  );
};

const ProductListingSection = () => {
  const products = [
    {
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'E-commerce Platform',
      description: 'A robust and scalable e-commerce solution for online businesses.',
      link: '#',
    },
    {
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'SaaS Dashboard',
      description: 'An intuitive and powerful dashboard for managing your SaaS application.',
      link: '#',
    },
    {
      image: 'https://images.unsplash.com/photo-1504384308090-c894fd241d81?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'Portfolio Website',
      description: 'Showcase your work with a stunning and responsive portfolio website.',
      link: '#',
    },
    {
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'Mobile Banking App',
      description: 'Secure and user-friendly mobile application for banking services.',
      link: '#',
    },
  ];

  return (
    <section id="portfolio" className="px-4 py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Our Latest Projects"
          subtitle="Explore our diverse portfolio of successful digital products and solutions."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductListingSection;
