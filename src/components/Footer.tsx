import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ChevronUp, Globe, MessageSquare, X } from 'lucide-react';
import { FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState('');
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactErrors, setContactErrors] = useState({});
  const [contactSubmitMessage, setContactSubmitMessage] = useState('');
  const [showCookieBanner, setShowCookieBanner] = useState(true);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setNewsletterError('');
    setNewsletterSuccess('');
    if (!newsletterEmail || !/\S+@\S+\.\S+/.test(newsletterEmail)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    // Simulate API call
    setTimeout(() => {
      setNewsletterSuccess('Thank you for subscribing!');
      setNewsletterEmail('');
    }, 1000);
  };

  const handleContactFormChange = (e) => {
    const { name, value } = e.target;
    setContactForm({ ...contactForm, [name]: value });
    if (contactErrors[name]) {
      setContactErrors({ ...contactErrors, [name]: null });
    }
  };

  const handleContactFormSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!contactForm.name) newErrors.name = 'Name is required';
    if (!contactForm.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(contactForm.email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!contactForm.message) newErrors.message = 'Message is required';

    if (Object.keys(newErrors).length > 0) {
      setContactErrors(newErrors);
      setContactSubmitMessage('');
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setContactSubmitMessage('Your message has been sent!');
      setContactForm({ name: '', email: '', message: '' });
      setShowContactModal(false);
    }, 1500);
  };

  const handleCookieAccept = () => {
    setShowCookieBanner(false);
    // In a real app, you'd set a cookie here
  };

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        when: "beforeChildren",
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const socialHoverVariants = {
    hover: { scale: 1.2, color: '#3b82f6' },
  };

  const backToTopVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const cookieBannerVariants = {
    hidden: { y: '100%' },
    visible: { y: '0%', transition: { type: 'spring', stiffness: 100, damping: 20 } },
  };

  return (
    <motion.footer
      className="bg-darkBg text-lightText px-4 py-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={footerVariants}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <motion.div variants={itemVariants}>
          <h3 className="text-2xl font-bold mb-4">PlatUI</h3>
          <p className="text-gray-400 mb-4">
            Crafting digital experiences that inspire and perform. Your partner in innovation.
          </p>
          <div className="flex space-x-4">
            <motion.a href="#" target="_blank" rel="noopener noreferrer" variants={socialHoverVariants} whileHover="hover">
              <Facebook size={24} />
            </motion.a>
            <motion.a href="#" target="_blank" rel="noopener noreferrer" variants={socialHoverVariants} whileHover="hover">
              <Twitter size={24} />
            </motion.a>
            <motion.a href="#" target="_blank" rel="noopener noreferrer" variants={socialHoverVariants} whileHover="hover">
              <Instagram size={24} />
            </motion.a>
            <motion.a href="#" target="_blank" rel="noopener noreferrer" variants={socialHoverVariants} whileHover="hover">
              <Linkedin size={24} />
            </motion.a>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><motion.a href="#about" className="hover:text-primary transition-colors duration-200" whileHover={{ x: 5 }}>About Us</motion.a></li>
            <li><motion.a href="#services" className="hover:text-primary transition-colors duration-200" whileHover={{ x: 5 }}>Services</motion.a></li>
            <li><motion.a href="#portfolio" className="hover:text-primary transition-colors duration-200" whileHover={{ x: 5 }}>Portfolio</motion.a></li>
            <li><motion.a href="#blog" className="hover:text-primary transition-colors duration-200" whileHover={{ x: 5 }}>Blog</motion.a></li>
            <li><motion.a href="#contact" className="hover:text-primary transition-colors duration-200" whileHover={{ x: 5 }}>Contact</motion.a></li>
          </ul>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-2">
            <li className="flex items-center"><MapPin size={20} className="mr-2 text-primary" /> 123 Digital St, Innovation City</li>
            <li className="flex items-center"><Phone size={20} className="mr-2 text-primary" /> +1 (555) 123-4567</li>
            <li className="flex items-center"><Mail size={20} className="mr-2 text-primary" /> info@platui.com</li>
          </ul>
          <div className="mt-4">
            <motion.button
              onClick={() => setShowContactModal(true)}
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-secondary transition-colors duration-300 flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageSquare size={20} className="mr-2" /> Live Chat
            </motion.button>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <h3 className="text-xl font-semibold mb-4">Newsletter</h3>
          <p className="text-gray-400 mb-4">Subscribe to our newsletter for updates.</p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col space-y-2">
            <input
              type="email"
              placeholder="Your email address"
              className="px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:border-primary focus:ring-primary focus:outline-none"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
            />
            <motion.button
              type="submit"
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-secondary transition-colors duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Subscribe
            </motion.button>
            {newsletterError && <p className="text-red-400 text-sm mt-1">{newsletterError}</p>}
            {newsletterSuccess && <p className="text-green-400 text-sm mt-1">{newsletterSuccess}</p>}
          </form>
          <div className="mt-4">
            <h3 className="text-xl font-semibold mb-2">Language</h3>
            <div className="relative inline-block text-left">
              <select className="block appearance-none w-full bg-gray-700 border border-gray-600 text-white py-2 px-4 pr-8 rounded-md leading-tight focus:outline-none focus:bg-gray-600 focus:border-primary">
                <option>English</option>
                <option>Bahasa Indonesia</option>
                <option>Spanish</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
                <ChevronUp className="h-4 w-4 rotate-180" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500"
        variants={itemVariants}
      >
        <p>&copy; {new Date().getFullYear()} PlatUI. All rights reserved.</p>
      </motion.div>

      {/* Contact Modal */}
      <AnimatePresence>
        {showContactModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[100]"
            onClick={() => setShowContactModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full relative text-darkText"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowContactModal(false)}
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
              >
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold mb-6 text-center">Send us a message</h3>
              <form onSubmit={handleContactFormSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contactName" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    id="contactName"
                    name="name"
                    value={contactForm.name}
                    onChange={handleContactFormChange}
                    className={`px-4 py-2 block w-full border ${contactErrors.name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-primary focus:border-primary`}
                  />
                  {contactErrors.name && <p className="mt-1 text-sm text-red-500">{contactErrors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contactEmail" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    id="contactEmail"
                    name="email"
                    value={contactForm.email}
                    onChange={handleContactFormChange}
                    className={`px-4 py-2 block w-full border ${contactErrors.email ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-primary focus:border-primary`}
                  />
                  {contactErrors.email && <p className="mt-1 text-sm text-red-500">{contactErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="contactMessage" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    id="contactMessage"
                    name="message"
                    rows="4"
                    value={contactForm.message}
                    onChange={handleContactFormChange}
                    className={`px-4 py-2 block w-full border ${contactErrors.message ? 'border-red-500' : 'border-gray-300'} rounded-md focus:ring-primary focus:border-primary`}
                  ></textarea>
                  {contactErrors.message && <p className="mt-1 text-sm text-red-500">{contactErrors.message}</p>}
                </div>
                <motion.button
                  type="submit"
                  className="px-6 py-3 bg-primary text-white font-semibold rounded-md hover:bg-secondary transition-colors duration-300 w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
                {contactSubmitMessage && (
                  <p className={`mt-2 text-center ${contactSubmitMessage.includes('sent') ? 'text-green-600' : 'text-red-600'}`}>
                    {contactSubmitMessage}
                  </p>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cookie Consent Banner */}
      <AnimatePresence>
        {showCookieBanner && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={cookieBannerVariants}
            className="fixed bottom-0 left-0 right-0 bg-gray-800 text-white p-4 flex flex-col md:flex-row items-center justify-between shadow-lg z-50"
          >
            <p className="text-sm mb-2 md:mb-0 md:mr-4">
              We use cookies to ensure you get the best experience on our website. By continuing to use this site, you agree to our use of cookies.
              <a href="#" className="text-primary hover:underline ml-1">Learn more</a>.
            </p>
            <motion.button
              onClick={handleCookieAccept}
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-secondary transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Got it!
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.footer>
  );
};

export default Footer;
