import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';
import { Calendar, MapPin } from 'lucide-react';

interface EventCardProps {
  image: string;
  title: string;
  date: string;
  location: string;
  description: string;
  link: string;
}

const EventCard: React.FC<EventCardProps> = ({ image, title, date, location, description, link }) => {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -8, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
    >
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-darkText mb-2">{title}</h3>
        <div className="flex items-center text-gray-600 text-sm mb-2">
          <Calendar size={16} className="mr-2 text-primary" /> {date}
        </div>
        <div className="flex items-center text-gray-600 text-sm mb-4">
          <MapPin size={16} className="mr-2 text-primary" /> {location}
        </div>
        <p className="text-gray-600 mb-4">{description}</p>
        <motion.a
          href={link}
          className="inline-block px-5 py-2 bg-primary text-white rounded-md hover:bg-secondary transition-colors duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Learn More
        </motion.a>
      </div>
    </motion.div>
  );
};

const EventsSection = () => {
  const events = [
    {
      image: 'https://images.unsplash.com/photo-1531051059330-f05b01b07d0e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'Web Dev Workshop 2024',
      date: 'July 20, 2024',
      location: 'Online',
      description: 'Join our intensive workshop to master the latest web development techniques.',
      link: '#',
    },
    {
      image: 'https://images.unsplash.com/photo-1523580494863-604096560c30?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'UI/UX Design Summit',
      date: 'August 15, 2024',
      location: 'New York City',
      description: 'A summit for designers to explore new trends and network with industry leaders.',
      link: '#',
    },
    {
      image: 'https://images.unsplash.com/photo-1505373877861-8e062a054620?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'Future of AI in Web',
      date: 'September 10, 2024',
      location: 'San Francisco',
      description: 'Discover how AI is shaping the future of web development and user experiences.',
      link: '#',
    },
  ];

  return (
    <section id="events" className="px-4 py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Upcoming Events & Offers"
          subtitle="Stay updated with our latest workshops, webinars, and special promotions."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
