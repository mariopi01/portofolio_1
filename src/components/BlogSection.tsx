import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle.tsx';
import { Calendar, User } from 'lucide-react';

interface BlogPostCardProps {
  image: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  link: string;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ image, title, date, author, excerpt, link }) => {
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
        <div className="flex items-center text-gray-600 text-sm mb-3">
          <Calendar size={16} className="mr-2 text-primary" /> {date}
          <User size={16} className="ml-4 mr-2 text-primary" /> {author}
        </div>
        <p className="text-gray-600 mb-4">{excerpt}</p>
        <motion.a
          href={link}
          className="inline-block px-5 py-2 bg-primary text-white rounded-md hover:bg-secondary transition-colors duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Read More
        </motion.a>
      </div>
    </motion.div>
  );
};

const BlogSection = () => {
  const blogPosts = [
    {
      image: 'https://images.unsplash.com/photo-1516110833961-787cd03816bb?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'The Future of Frontend Development',
      date: 'June 1, 2024',
      author: 'Michael Chen',
      excerpt: 'Explore the upcoming trends and technologies shaping the frontend landscape.',
      link: '#',
    },
    {
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'Mastering Responsive Design with Tailwind CSS',
      date: 'May 20, 2024',
      author: 'Sarah Johnson',
      excerpt: 'A comprehensive guide to building responsive layouts using Tailwind CSS.',
      link: '#',
    },
    {
      image: 'https://images.unsplash.com/photo-1517694712248-900862c784ad?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      title: 'Boosting Website Performance: A Developer\'s Guide',
      date: 'May 5, 2024',
      author: 'David Lee',
      excerpt: 'Tips and tricks to optimize your website for speed and efficiency.',
      link: '#',
    },
  ];

  return (
    <section id="blog" className="px-4 py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Our Latest Insights"
          subtitle="Stay informed with our articles, tutorials, and industry news."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <BlogPostCard key={index} {...post} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
