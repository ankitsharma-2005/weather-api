import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CloudLightning, Search, MapPin, Menu, X } from 'lucide-react';

const Header = ({ onSearch, onCurrentLocation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
      setSearchTerm('');
    }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-panel py-3' : 'bg-transparent py-5'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3 text-white">
          <div className="relative">
            <CloudLightning className="w-8 h-8 text-electric-cyan" />
            <div className="absolute inset-0 bg-electric-cyan blur-md opacity-50"></div>
          </div>
          <span className="text-xl font-bold tracking-wider neon-text hidden sm:block">
            NEBULA <span className="font-light">AI</span>
          </span>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 max-w-md mx-4 relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-electric-cyan transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-12 py-2.5 bg-white/5 border border-white/10 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-electric-cyan focus:border-transparent focus:bg-white/10 transition-all backdrop-blur-md shadow-lg"
            placeholder="Search universe of cities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            type="button"
            onClick={onCurrentLocation}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-electric-cyan transition-colors cursor-pointer"
            title="Current Location"
          >
            <MapPin className="h-5 w-5" />
          </button>
        </form>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
          <a href="#" className="hover:text-electric-cyan hover:neon-text transition-all">Dashboard</a>
          <a href="#" className="hover:text-electric-cyan hover:neon-text transition-all">Maps</a>
          <a href="#" className="hover:text-electric-cyan hover:neon-text transition-all">Settings</a>
        </div>
        
        <button className="md:hidden text-white">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </motion.header>
  );
};

export default Header;
