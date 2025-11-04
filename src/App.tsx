// import React, { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import Navbar from './components/Navbar.tsx';
// import HeroSection from './components/HeroSection.tsx';
// import AboutSection from './components/AboutSection.tsx';
// import ServicesSection from './components/ServicesSection.tsx';
// import FeaturesSection from './components/FeaturesSection.tsx';
// import ProductListingSection from './components/ProductListingSection.tsx';
// import AmenitiesSection from './components/AmenitiesSection.tsx';
// import GallerySection from './components/GallerySection.tsx';
// import TestimonialsSection from './components/TestimonialsSection.tsx';
// import TeamSection from './components/TeamSection.tsx';
// import EventsSection from './components/EventsSection.tsx';
// import AwardsSection from './components/AwardsSection.tsx';
// import FAQSection from './components/FAQSection.tsx';
// import ContactFormSection from './components/ContactFormSection.tsx';
// import LocationSection from './components/LocationSection.tsx';
// import CallToActionSection from './components/CallToActionSection.tsx';
// import BlogSection from './components/BlogSection.tsx';
// import PartnersSection from './components/PartnersSection.tsx';
// import Footer from './components/Footer.tsx';
// import { FaArrowUp } from 'react-icons/fa';

// const App = () => {
//   const [showBackToTop, setShowBackToTop] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 300) {
//         setShowBackToTop(true);
//       } else {
//         setShowBackToTop(false);
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToTop = () => {
//     window.scrollTo({
//       top: 0,
//       behavior: 'smooth',
//     });
//   };

//   return (
//     <div className="relative min-h-screen flex flex-col">
//       <Navbar />
//       <main className="flex-grow">
//         <HeroSection />
//         <AboutSection />
//         <ServicesSection />
//         <FeaturesSection />
//         <ProductListingSection />
//         <AmenitiesSection />
//         <GallerySection />
//         <TestimonialsSection />
//         <TeamSection />
//         <EventsSection />
//         <AwardsSection />
//         <FAQSection />
//         <ContactFormSection />
//         <LocationSection />
//         <CallToActionSection />
//         <BlogSection />
//         <PartnersSection />
//       </main>
//       <Footer />

//       <AnimatePresence>
//         {showBackToTop && (
//           <motion.button
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: 20 }}
//             onClick={scrollToTop}
//             className="fixed bottom-8 right-8 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-secondary transition-colors duration-300 z-50"
//             aria-label="Back to top"
//           >
//             <FaArrowUp />
//           </motion.button>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default App;


import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar.tsx';
import HeroSection from './components/HeroSection.tsx';
import AboutSection from './components/AboutSection.tsx';
import ServicesSection from './components/ServicesSection.tsx';
import FeaturesSection from './components/FeaturesSection.tsx';
import ProductListingSection from './components/ProductListingSection.tsx';
import AmenitiesSection from './components/AmenitiesSection.tsx';
import GallerySection from './components/GallerySection.tsx';
import TestimonialsSection from './components/TestimonialsSection.tsx';
import TeamSection from './components/TeamSection.tsx';
import EventsSection from './components/EventsSection.tsx';
import AwardsSection from './components/AwardsSection.tsx';
import FAQSection from './components/FAQSection.tsx';
import ContactFormSection from './components/ContactFormSection.tsx';
import LocationSection from './components/LocationSection.tsx';
import CallToActionSection from './components/CallToActionSection.tsx';
import BlogSection from './components/BlogSection.tsx';
import PartnersSection from './components/PartnersSection.tsx';
import Footer from './components/Footer.tsx';
import { FaArrowUp } from 'react-icons/fa';

const App = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <FeaturesSection />
        <ProductListingSection />
        <AmenitiesSection />
        <GallerySection />
        <TestimonialsSection />
        <TeamSection />
        <EventsSection />
        <AwardsSection />
        <FAQSection />
        <ContactFormSection />
        <LocationSection />
        <CallToActionSection />
        <BlogSection />
        <PartnersSection />
      </main>
      <Footer />

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-secondary transition-colors duration-300 z-50"
            aria-label="Back to top"
          >
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
