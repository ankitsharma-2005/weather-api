import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = time.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return (
    <div className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 text-center max-w-5xl mx-auto z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-violet-glow mb-2">
            Predict. Explore.
          </span>
          <span className="block text-white neon-text">
            Experience Weather Like Never Before.
          </span>
        </h1>
        
        <p className="mt-4 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
          Real-time weather intelligence powered by modern APIs and advanced visual analytics.
        </p>

        <div className="mt-10 flex justify-center">
          <div className="glass-card px-8 py-4 inline-flex items-center gap-4 hover:border-electric-cyan/50 transition-colors">
            <span className="text-electric-cyan animate-pulse">●</span>
            <span className="text-2xl md:text-3xl font-mono font-medium tracking-widest text-white">
              {timeString}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
