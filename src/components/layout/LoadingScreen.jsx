import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-navy">
      {/* Galaxy Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-violet-glow/20 via-dark-navy to-dark-navy opacity-60"></div>
      
      {/* Rotating Galaxy Loader */}
      <motion.div
        className="relative w-32 h-32 mb-8"
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-electric-cyan opacity-80" />
        <div className="absolute inset-2 rounded-full border-b-2 border-l-2 border-violet-glow opacity-80" />
        <div className="absolute inset-4 rounded-full border-t-2 border-l-2 border-white opacity-40" />
        
        {/* Core */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_20px_#00E5FF] animate-pulse" />
        </div>
      </motion.div>

      {/* Pulsing Text */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h2 className="text-2xl font-bold tracking-[0.2em] text-white neon-text mb-2">
          NEBULA AI
        </h2>
        <p className="text-electric-cyan tracking-widest text-sm animate-pulse">
          Connecting to Weather Satellites...
        </p>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;
