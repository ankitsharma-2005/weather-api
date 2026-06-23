import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Umbrella, Plane, Footprints } from 'lucide-react';

const AIAssistant = ({ weather }) => {
  if (!weather) return null;

  const temp = Math.round(weather.main.temp);
  const condition = weather.weather[0]?.main.toLowerCase();

  const getInsights = () => {
    let clothing = "";
    let activity = "";
    let alert = "";

    if (temp > 28) {
      clothing = "Light, breathable fabrics. Sunglasses and sunscreen are highly recommended.";
      activity = "Perfect for beach or indoor AC activities. Avoid strenuous outdoor exercise midday.";
    } else if (temp > 18) {
      clothing = "Comfortable t-shirts and jeans. A light jacket for the evening.";
      activity = "Ideal weather for hiking, cycling, or outdoor dining.";
    } else if (temp > 5) {
      clothing = "Sweater or medium jacket, long pants.";
      activity = "Great for a brisk walk. Outdoor cafes with heaters.";
    } else {
      clothing = "Heavy winter coat, gloves, and a beanie.";
      activity = "Indoor museums, cozy cafes, or winter sports if snow is present.";
    }

    if (condition.includes('rain') || condition.includes('drizzle')) {
      alert = "Rain detected. Don't forget an umbrella or raincoat.";
      activity = "Opt for indoor activities like museums or shopping.";
    } else if (condition.includes('clear') && temp > 25) {
      alert = "High UV Index likely. Stay hydrated.";
    }

    return { clothing, activity, alert };
  };

  const insights = getInsights();

  return (
    <motion.div
      className="glass-card p-6 mt-8 relative overflow-hidden"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <BrainCircuit className="w-32 h-32 text-violet-glow" />
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
          <div className="p-2 bg-violet-glow/20 rounded-lg border border-violet-glow/30">
            <BrainCircuit className="w-6 h-6 text-violet-glow animate-pulse" />
          </div>
          <h3 className="text-xl font-bold text-white tracking-wide">AI Weather Insights</h3>
        </div>

        <div className="space-y-6">
          {insights.alert && (
            <motion.div 
              className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-start gap-3"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            >
              <Umbrella className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-red-200">Weather Alert</p>
                <p className="text-sm text-red-100/80 mt-1">{insights.alert}</p>
              </div>
            </motion.div>
          )}

          <div className="flex items-start gap-4">
            <div className="p-2 bg-white/5 rounded-lg border border-white/10 shrink-0">
              <Footprints className="w-5 h-5 text-electric-cyan" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-200">Clothing Recommendation</p>
              <p className="text-sm text-gray-400 mt-1 leading-relaxed">{insights.clothing}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-2 bg-white/5 rounded-lg border border-white/10 shrink-0">
              <Plane className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-200">Activity Suggestions</p>
              <p className="text-sm text-gray-400 mt-1 leading-relaxed">{insights.activity}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AIAssistant;
