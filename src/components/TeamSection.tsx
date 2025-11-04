import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';
import { Linkedin, Twitter } from 'lucide-react';

interface TeamMemberProps {
  image: string;
  name: string;
  position: string;
  bio: string;
  linkedin?: string;
  twitter?: string;
}

const TeamMemberCard: React.FC<TeamMemberProps> = ({ image, name, position, bio, linkedin, twitter }) => {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg overflow-hidden text-center border border-gray-100"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -8, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
    >
      <img src={image} alt={name} className="w-full h-64 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-darkText mb-2">{name}</h3>
        <p className="text-primary font-semibold mb-3">{position}</p>
        <p className="text-gray-600 text-sm mb-4">{bio}</p>
        <div className="flex justify-center space-x-4">
          {linkedin && (
            <motion.a href={linkedin} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, color: '#0A66C2' }}>
              <Linkedin size={24} className="text-gray-500 hover:text-primary transition-colors" />
            </motion.a>
          )}
          {twitter && (
            <motion.a href={twitter} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, color: '#1DA1F2' }}>
              <Twitter size={24} className="text-gray-500 hover:text-primary transition-colors" />
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const TeamSection = () => {
  const teamMembers = [
    {
      image: 'https://randomuser.me/api/portraits/men/4.jpg',
      name: 'Michael Chen',
      position: 'CEO & Lead Developer',
      bio: 'Visionary leader with a passion for innovative web solutions and cutting-edge technology.',
      linkedin: '#',
      twitter: '#',
    },
    {
      image: 'https://randomuser.me/api/portraits/women/5.jpg',
      name: 'Sarah Johnson',
      position: 'Head of UI/UX Design',
      bio: 'Expert in crafting intuitive and aesthetically pleasing user experiences.',
      linkedin: '#',
      twitter: '#',
    },
    {
      image: 'https://randomuser.me/api/portraits/men/6.jpg',
      name: 'David Lee',
      position: 'Senior Frontend Engineer',
      bio: 'Specializes in building responsive and high-performance user interfaces.',
      linkedin: '#',
      twitter: '#',
    },
    {
      image: 'https://randomuser.me/api/portraits/women/7.jpg',
      name: 'Jessica Kim',
      position: 'Marketing Specialist',
      bio: 'Drives brand awareness and client engagement through strategic digital campaigns.',
      linkedin: '#',
      twitter: '#',
    },
  ];

  return (
    <section id="team" className="px-4 py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Meet Our Talented Team"
          subtitle="Behind every successful project is a dedicated and passionate team."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <TeamMemberCard key={index} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
