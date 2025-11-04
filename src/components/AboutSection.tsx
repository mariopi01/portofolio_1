// import React from 'react';
// import { motion } from 'framer-motion';
// import SectionTitle from './SectionTitle.tsx';

// const AboutSection = () => {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 50 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
//   };

//   return (
//     <section id="about" className="px-4 py-16 bg-gray-50">
//       <div className="max-w-7xl mx-auto">
//         <SectionTitle
//           title="About Our Company"
//           subtitle="We are a passionate team dedicated to delivering exceptional digital solutions."
//         />
//         <motion.div
//           className="flex flex-col md:flex-row items-center gap-12"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.3 }}
//         >
//           <motion.div className="md:w-1/2" variants={itemVariants}>
//             <img
//               src="https://images.unsplash.com/photo-1552664730-d307ca884994?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//               alt="About Us"
//               className="rounded-lg shadow-xl w-full h-auto object-cover"
//             />
//           </motion.div>
//           <motion.div className="md:w-1/2 text-darkText" variants={itemVariants}>
//             <h3 className="text-3xl font-bold mb-6">Our Mission & Vision</h3>
//             <p className="mb-4 text-lg leading-relaxed">
//               At PlatUI, our mission is to empower businesses with cutting-edge web solutions that drive growth and enhance user engagement. We believe in creating intuitive, beautiful, and highly functional digital products that stand out in today's competitive landscape.
//             </p>
//             <p className="mb-4 text-lg leading-relaxed">
//               Our vision is to be a leading innovator in web development, constantly pushing the boundaries of technology and design to deliver unparalleled value to our clients. We foster a culture of creativity, collaboration, and continuous learning.
//             </p>
//             <motion.a
//               href="#contact"
//               className="inline-block px-6 py-3 bg-primary text-white font-semibold rounded-md hover:bg-secondary transition-colors duration-300 mt-4"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               Learn More
//             </motion.a>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;

import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';

const AboutSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="about" className="px-4 py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="About Our Company"
          subtitle="We are a passionate team dedicated to delivering exceptional digital solutions."
        />
        <motion.div
          className="flex flex-col md:flex-row items-center gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="md:w-1/2" variants={itemVariants}>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884994?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="About Us"
              className="rounded-lg shadow-xl w-full h-auto object-cover"
            />
          </motion.div>
          <motion.div className="md:w-1/2 text-darkText" variants={itemVariants}>
            <h3 className="text-3xl font-bold mb-6">Our Mission & Vision</h3>
            <p className="mb-4 text-lg leading-relaxed">
              At PlatUI, our mission is to empower businesses with cutting-edge web solutions that drive growth and enhance user engagement. We believe in creating intuitive, beautiful, and highly functional digital products that stand out in today's competitive landscape.
            </p>
            <p className="mb-4 text-lg leading-relaxed">
              Our vision is to be a leading innovator in web development, constantly pushing the boundaries of technology and design to deliver unparalleled value to our clients. We foster a culture of creativity, collaboration, and continuous learning.
            </p>
            <motion.a
              href="#contact"
              className="inline-block px-6 py-3 bg-primary text-white font-semibold rounded-md hover:bg-secondary transition-colors duration-300 mt-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
