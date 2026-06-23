import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Wind, Eye, Thermometer, Sun, Sunset, Gauge, CloudFog } from 'lucide-react';

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const { name, sys, main, weather: weatherDetails, wind, visibility } = weather;
  const condition = weatherDetails[0]?.main;
  const description = weatherDetails[0]?.description;
  const temp = Math.round(main.temp);
  const feelsLike = Math.round(main.feels_like);

  const getIcon = () => {
    switch (condition?.toLowerCase()) {
      case 'clear': return <Sun className="w-20 h-20 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]" />;
      case 'clouds': return <CloudFog className="w-20 h-20 text-gray-300 drop-shadow-[0_0_15px_rgba(209,213,219,0.5)]" />;
      case 'rain': 
      case 'drizzle': return <Droplets className="w-20 h-20 text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.8)]" />;
      default: return <Sun className="w-20 h-20 text-electric-cyan" />;
    }
  };

  const metrics = [
    { label: 'Feels Like', value: `${feelsLike}°`, icon: <Thermometer className="w-5 h-5 text-red-400" /> },
    { label: 'Humidity', value: `${main.humidity}%`, icon: <Droplets className="w-5 h-5 text-blue-400" /> },
    { label: 'Wind', value: `${wind.speed} m/s`, icon: <Wind className="w-5 h-5 text-gray-300" /> },
    { label: 'Pressure', value: `${main.pressure} hPa`, icon: <Gauge className="w-5 h-5 text-purple-400" /> },
    { label: 'Visibility', value: `${(visibility / 1000).toFixed(1)} km`, icon: <Eye className="w-5 h-5 text-green-400" /> },
    { label: 'UV Index', value: 'Moderate', icon: <Sun className="w-5 h-5 text-yellow-400" /> }, // Mock UV
  ];

  return (
    <motion.div
      className="glass-card p-6 md:p-8 relative overflow-hidden"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Decorative gradient orb */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-electric-cyan rounded-full mix-blend-screen filter blur-[80px] opacity-20"></div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
        
        {/* Left: Temp and Location */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
            {name}, {sys.country}
          </h2>
          <p className="text-gray-300 capitalize text-lg mb-6">{description}</p>
          
          <div className="flex items-center justify-center md:justify-start gap-4">
            <span className="text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
              {temp}°
            </span>
            <div className="flex flex-col justify-center">
              <span className="text-xl text-gray-300">C</span>
            </div>
          </div>
        </div>

        {/* Right: Icon */}
        <div className="flex flex-col items-center justify-center">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {getIcon()}
          </motion.div>
        </div>
      </div>

      {/* Bottom Grid: Metrics */}
      <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4 relative z-10">
        {metrics.map((metric, idx) => (
          <div key={idx} className="bg-white/5 rounded-xl p-4 flex items-center gap-4 hover:bg-white/10 transition-colors border border-white/5">
            <div className="p-2 bg-black/20 rounded-lg">
              {metric.icon}
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{metric.label}</p>
              <p className="text-lg font-semibold text-white">{metric.value}</p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Sunrise/Sunset */}
      <div className="mt-6 flex justify-between items-center bg-black/20 rounded-xl p-4 border border-white/5">
        <div className="flex items-center gap-3">
          <Sun className="w-6 h-6 text-yellow-500" />
          <div>
            <p className="text-xs text-gray-400">Sunrise</p>
            <p className="text-sm font-medium">06:42 AM</p>
          </div>
        </div>
        <div className="w-px h-8 bg-white/10"></div>
        <div className="flex items-center gap-3">
          <Sunset className="w-6 h-6 text-orange-400" />
          <div>
            <p className="text-xs text-gray-400">Sunset</p>
            <p className="text-sm font-medium">07:15 PM</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherCard;
