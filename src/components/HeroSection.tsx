
import { motion } from 'framer-motion';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section
      id="hero"
      className="relative h-screen bg-cover bg-center flex items-center justify-center text-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517694712248-900862c784ad?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <motion.div
        className="relative z-10 text-white px-4 py-8 max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold leading-tight mb-6"
          variants={itemVariants}
        >
          Crafting Digital Experiences That Inspire
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          We transform your vision into stunning, responsive, and high-performing websites and applications. Let's build something amazing together.
        </motion.p>
        <motion.div className="flex justify-center space-x-4" variants={itemVariants}>
          <motion.a
            href="#contact"
            className="px-8 py-4 bg-primary text-white text-lg font-semibold rounded-full shadow-lg hover:bg-secondary transition-all duration-300 transform hover:scale-105"
            whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(59, 130, 246, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Get a Quote
          </motion.a>
          <motion.a
            href="#portfolio"
            className="px-8 py-4 border-2 border-white text-white text-lg font-semibold rounded-full shadow-lg hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105"
            whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(255, 255, 255, 0.2)" }}
            whileTap={{ scale: 0.95 }}
          >
            View Portfolio
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
