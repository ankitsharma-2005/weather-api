import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const INDIAN_CITIES = [
  { name: 'New Delhi', state: 'Delhi' },
  { name: 'Mumbai', state: 'Maharashtra' },
  { name: 'Bangalore', state: 'Karnataka' },
  { name: 'Chennai', state: 'Tamil Nadu' },
  { name: 'Kolkata', state: 'West Bengal' },
  { name: 'Hyderabad', state: 'Telangana' },
  { name: 'Ahmedabad', state: 'Gujarat' },
  { name: 'Jaipur', state: 'Rajasthan' },
];

const IndianStates = ({ onSelectCity, currentCity }) => {
  return (
    <div className="w-full mt-12 mb-8">
      <div className="flex items-center gap-2 mb-4 px-2">
        <MapPin className="w-5 h-5 text-electric-cyan" />
        <h3 className="text-xl font-bold text-white tracking-wide">Explore Indian States</h3>
      </div>
      
      <div className="flex overflow-x-auto pb-4 gap-4 snap-x hide-scrollbar">
        {INDIAN_CITIES.map((city, idx) => (
          <motion.button
            key={city.name}
            onClick={() => onSelectCity(city.name)}
            className={`flex-none snap-center px-6 py-4 rounded-xl border backdrop-blur-md transition-all duration-300 min-w-[160px] text-left group ${
              currentCity?.includes(city.name) || currentCity?.includes(city.name.split(' ')[0])
                ? 'bg-electric-cyan/20 border-electric-cyan shadow-[0_0_15px_rgba(0,229,255,0.3)]'
                : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <p className="text-white font-bold text-lg group-hover:text-electric-cyan transition-colors">{city.name}</p>
            <p className="text-gray-400 text-sm">{city.state}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default IndianStates;
