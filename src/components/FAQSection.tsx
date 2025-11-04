import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';
import { ChevronDown } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const contentVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: { height: 'auto', opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
  };

  return (
    <motion.div
      className="border-b border-gray-200 py-4"
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <button
        className="flex justify-between items-center w-full text-left font-semibold text-lg text-darkText hover:text-primary transition-colors duration-200"
        onClick={toggleOpen}
      >
        {question}
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown size={24} />
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="overflow-hidden"
          >
            <p className="mt-2 text-gray-700 pr-8">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQSection = () => {
  const faqs = [
    {
      question: 'What services does PlatUI offer?',
      answer: 'PlatUI specializes in web development, UI/UX design, mobile app development, and performance optimization. We create custom digital solutions tailored to your business needs.',
    },
    {
      question: 'How long does it take to build a website?',
      answer: 'The timeline varies depending on the complexity and scope of the project. A simple website might take 4-6 weeks, while more complex applications can take several months. We provide a detailed timeline after understanding your requirements.',
    },
    {
      question: 'What is your pricing model?',
      answer: 'We offer flexible pricing models including fixed-price projects, hourly rates, and dedicated team engagements. We provide a transparent quote after a thorough discussion of your project.',
    },
    {
      question: 'Do you provide post-launch support?',
      answer: 'Yes, we offer comprehensive post-launch support and maintenance packages to ensure your website or application runs smoothly, stays updated, and remains secure.',
    },
    {
      question: 'Can you redesign an existing website?',
      answer: 'Absolutely! We can revamp your existing website to improve its design, functionality, responsiveness, and overall user experience, bringing it up to modern standards.',
    },
    {
      question: 'What technologies do you use?',
      answer: 'We primarily work with modern web technologies such as React, Next.js, Node.js, TypeScript, Tailwind CSS, and various cloud platforms. We choose the best tech stack for each project.',
    },
  ];

  return (
    <section id="faq" className="px-4 py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about our services and processes."
        />
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
