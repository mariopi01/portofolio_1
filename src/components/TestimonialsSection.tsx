import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  avatar: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, title, avatar }) => {
  return (
    <motion.div
      className="bg-darkBg p-8 rounded-lg shadow-lg text-center text-lightText border border-gray-700"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ scale: 1.02, boxShadow: "0 15px 30px rgba(0,0,0,0.3)" }}
    >
      <Quote className="w-12 h-12 text-primary mx-auto mb-4" />
      <p className="text-lg italic mb-6">"{quote}"</p>
      <div className="flex flex-col items-center">
        <img src={avatar} alt={name} className="w-16 h-16 rounded-full object-cover mb-3 border-2 border-primary" />
        <h4 className="text-xl font-bold text-white">{name}</h4>
        <p className="text-gray-400 text-sm">{title}</p>
      </div>
    </motion.div>
  );
};

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: 'PlatUI transformed our online presence. Their attention to detail and innovative approach exceeded our expectations!',
      name: 'Jane Doe',
      title: 'CEO, Tech Solutions',
      avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    },
    {
      quote: 'The team at PlatUI delivered a stunning website that perfectly captures our brand. Highly recommend their services!',
      name: 'John Smith',
      title: 'Founder, Creative Agency',
      avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    },
    {
      quote: 'Exceptional quality and professionalism. PlatUI is our go-to for all web development needs.',
      name: 'Emily White',
      title: 'Marketing Director, Global Corp',
      avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
    },
  ];

  return (
    <section id="testimonials" className="px-4 py-16 bg-darkBg text-lightText">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="What Our Clients Say"
          subtitle="Hear from our satisfied customers about their experience working with us."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
