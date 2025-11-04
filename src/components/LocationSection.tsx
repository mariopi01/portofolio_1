import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';
import { MapPin } from 'lucide-react';

const LocationSection = () => {
  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="location" className="px-4 py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Find Our Office"
          subtitle="Visit us at our headquarters or explore nearby attractions."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            className="rounded-lg overflow-hidden shadow-lg border border-gray-200"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.2100000000004!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064a9b7b3b1%3A0x80858064a9b7b3b1!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1678912345678!5m2!1sen!2sus"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Our Location"
            ></iframe>
          </motion.div>
          <motion.div
            className="bg-white p-8 rounded-lg shadow-lg border border-gray-100"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={itemVariants}
          >
            <h3 className="text-2xl font-bold text-darkText mb-4">Our Headquarters</h3>
            <p className="text-gray-700 mb-6">
              <MapPin size={20} className="inline-block mr-2 text-primary" />
              123 Digital Street, Innovation City, CA 90210, USA
            </p>
            <h4 className="text-xl font-bold text-darkText mb-3">Nearby Landmarks</h4>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Innovation Tower (5 min walk)</li>
              <li>Tech Park Central (10 min drive)</li>
              <li>Silicon Valley Museum (15 min drive)</li>
              <li>Downtown Innovation City (20 min public transport)</li>
            </ul>
            <motion.a
              href="https://www.google.com/maps/dir/?api=1&destination=123+Digital+Street,+Innovation+City,+CA+90210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-primary text-white font-semibold rounded-md hover:bg-secondary transition-colors duration-300 mt-8"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Directions
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
