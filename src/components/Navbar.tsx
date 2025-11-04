import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

interface NavLink {
  name: string;
  href: string;
  dropdown?: NavLink[];
}

const navLinks: NavLink[] = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Features', href: '#features' },
  {
    name: 'Portfolio',
    href: '#portfolio',
    dropdown: [
      { name: 'Web Development', href: '#web-dev' },
      { name: 'UI/UX Design', href: '#ui-ux' },
      { name: 'Mobile Apps', href: '#mobile-apps' },
    ],
  },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Team', href: '#team' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleDropdownToggle = (index: number) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const navbarVariants = {
    initial: { backgroundColor: 'rgba(255, 255, 255, 0)', color: '#f9fafb' },
    scrolled: { backgroundColor: 'rgba(255, 255, 255, 0.95)', color: '#111827' },
  };

  const linkHoverVariants = {
    hover: { scale: 1.05, color: '#3b82f6' },
  };

  const mobileMenuVariants = {
    hidden: { x: '100%' },
    visible: { x: '0%', transition: { type: 'spring', stiffness: 100, damping: 20 } },
  };

  return (
    <motion.nav
      initial="initial"
      animate={isScrolled ? 'scrolled' : 'initial'}
      variants={navbarVariants}
      transition={{ duration: 0.3 }}
      className={`fixed w-full z-50 py-4 shadow-sm ${isScrolled ? 'text-darkText' : 'text-lightText'}`}
    >
      <div className="px-4 py-2 mx-auto flex justify-between items-center max-w-7xl">
        <motion.a
          href="#hero"
          className="text-2xl font-bold"
          whileHover={{ scale: 1.05 }}
        >
          PlatUI
        </motion.a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link, index) => (
            <div key={link.name} className="relative">
              {link.dropdown ? (
                <motion.button
                  className="flex items-center group"
                  onMouseEnter={() => setActiveDropdown(index)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <motion.span variants={linkHoverVariants} whileHover="hover">
                    {link.name}
                  </motion.span>
                  <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                  <AnimatePresence>
                    {activeDropdown === index && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className={`absolute top-full left-0 mt-2 w-48 rounded-md shadow-lg py-1 ${isScrolled ? 'bg-white text-darkText' : 'bg-darkBg text-lightText'}`}
                      >
                        {link.dropdown.map((dropLink) => (
                          <motion.a
                            key={dropLink.name}
                            href={dropLink.href}
                            className="block px-4 py-2 text-sm hover:bg-primary hover:text-white"
                            whileHover={{ x: 5 }}
                            onClick={() => setActiveDropdown(null)}
                          >
                            {dropLink.name}
                          </motion.a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              ) : (
                <motion.a
                  href={link.href}
                  className="hover:text-primary transition-colors duration-200"
                  variants={linkHoverVariants}
                  whileHover="hover"
                >
                  {link.name}
                </motion.a>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMobileMenu} className="focus:outline-none">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={mobileMenuVariants}
            className={`fixed inset-y-0 right-0 w-64 ${isScrolled ? 'bg-white text-darkText' : 'bg-darkBg text-lightText'} shadow-lg p-6 md:hidden`}
          >
            <div className="flex justify-end mb-6">
              <button onClick={toggleMobileMenu} className="focus:outline-none">
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link, index) => (
                <div key={link.name}>
                  {link.dropdown ? (
                    <>
                      <button
                        onClick={() => handleDropdownToggle(index)}
                        className="flex items-center justify-between w-full text-left py-2 hover:text-primary transition-colors duration-200"
                      >
                        {link.name}
                        <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${activeDropdown === index ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {activeDropdown === index && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-4 border-l border-gray-300 mt-2 space-y-2"
                          >
                            {link.dropdown.map((dropLink) => (
                              <motion.a
                                key={dropLink.name}
                                href={dropLink.href}
                                className="block py-1 text-sm hover:text-primary transition-colors duration-200"
                                onClick={toggleMobileMenu}
                              >
                                {dropLink.name}
                              </motion.a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <motion.a
                      href={link.href}
                      className="block py-2 hover:text-primary transition-colors duration-200"
                      onClick={toggleMobileMenu}
                    >
                      {link.name}
                    </motion.a>
                  )}
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
