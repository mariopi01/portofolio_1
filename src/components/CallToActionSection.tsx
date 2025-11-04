import React from 'react';
import { motion } from 'framer-motion';

const CallToActionSection = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const buttonVariants = {
    hover: { scale: 1.05, boxShadow: "0 8px 20px rgba(59, 130, 246, 0.4)" },
    tap: { scale: 0.95 },
  };

  return (
    <section className="px-4 py-20 bg-primary text-white text-center">
      <motion.div
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
          Ready to Start Your Next Project?
        </h2>
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Let's collaborate and build something extraordinary together. Contact us today for a free consultation.
        </p>
        <motion.a
          href="#contact"
          className="inline-block px-10 py-4 bg-white text-primary text-lg font-semibold rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300"
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
        >
          Request a Quote
        </motion.a>
      </motion.div>
    </section>
  );
};

export default CallToActionSection;
