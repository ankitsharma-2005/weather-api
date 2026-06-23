import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

import Header from './components/layout/Header';
import { CinematicEarth } from './components/3d/CinematicEarth';
import { WeatherParticles } from './components/3d/WeatherParticles';
import LoadingScreen from './components/layout/LoadingScreen';
import IndianStates from './components/weather/IndianStates';
import { weatherService } from './services/weatherService';

const HeroSection = ({ onSearch, currentCity }) => (
  <div className="h-screen flex flex-col justify-center px-4 md:px-16 pointer-events-auto max-w-4xl relative z-20">
    <div>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 leading-tight">
        <span className="block text-white neon-text mb-2">Experience</span>
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-2">Weather Like</span>
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-violet-glow">Never Before.</span>
      </h1>
      <p className="mt-6 text-xl md:text-2xl text-gray-300 max-w-2xl font-light leading-relaxed glass-panel p-4 rounded-2xl mb-12">
        Real-time weather intelligence powered by modern APIs and advanced visual analytics.
      </p>
    </div>
    
    <div className="mt-auto pb-12 w-full">
      <IndianStates onSelectCity={onSearch} currentCity={currentCity} />
    </div>
  </div>
);

const CurrentWeatherSection = ({ weather }) => {
  if (!weather) return <div className="h-screen" />;
  const temp = Math.round(weather.main.temp);
  
  return (
    <div className="h-screen flex items-center justify-end px-4 md:px-16 pointer-events-none">
      <div className="glass-card p-8 w-full max-w-md pointer-events-auto">
        <h2 className="text-4xl font-bold text-white mb-2">{weather.name}, {weather.sys.country}</h2>
        <p className="text-electric-cyan tracking-widest uppercase text-sm mb-6">{weather.weather[0]?.description}</p>
        <div className="flex items-center gap-4 mb-8">
          <span className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">{temp}°</span>
          <div className="text-2xl text-gray-300">C</div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-panel p-4 rounded-xl">
            <p className="text-xs text-electric-cyan uppercase mb-1">Humidity</p>
            <p className="text-2xl font-bold text-white">{weather.main.humidity}%</p>
          </div>
          <div className="glass-panel p-4 rounded-xl">
            <p className="text-xs text-electric-cyan uppercase mb-1">Wind Speed</p>
            <p className="text-2xl font-bold text-white">{weather.wind.speed} m/s</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const GlobalForecastSection = () => (
  <div className="h-screen flex items-center justify-start px-4 md:px-16 pointer-events-none">
    <div className="glass-card p-8 w-full max-w-lg pointer-events-auto">
      <h2 className="text-4xl font-bold text-white mb-4 neon-text">Global Network</h2>
      <p className="text-gray-300 mb-8 leading-relaxed">
        Live satellite tracking and interconnected weather grids actively monitoring 
        global atmospheric patterns.
      </p>
      
      <div className="grid gap-4">
        {['Tokyo', 'London', 'New York'].map((city, i) => (
          <div key={city} className="glass-panel p-4 rounded-xl flex items-center justify-between hover:border-electric-cyan transition-colors cursor-pointer group">
            <span className="text-gray-300 group-hover:text-white transition-colors">{city}</span>
            <span className="text-xl font-bold text-electric-cyan">{15 + i * 5}°C</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const WeatherAnalyticsSection = () => (
  <div className="h-screen flex items-center justify-end px-4 md:px-16 pointer-events-none">
    <div className="glass-card p-8 w-full max-w-xl pointer-events-auto">
      <h2 className="text-4xl font-bold text-white mb-6">Atmospheric Data</h2>
      <div className="h-48 glass-panel rounded-xl flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 aurora-bg opacity-30"></div>
        <p className="text-electric-cyan z-10 tracking-widest uppercase">Rendering Heatmaps...</p>
      </div>
    </div>
  </div>
);

const AIWeatherAssistantSection = () => (
  <div className="h-screen flex items-center justify-center px-4 md:px-16 pointer-events-none">
    <div className="glass-card aurora-bg p-12 w-full max-w-2xl text-center pointer-events-auto neon-border">
      <div className="w-20 h-20 mx-auto mb-6 rounded-full glass-panel flex items-center justify-center border-electric-cyan">
        <span className="text-3xl">🤖</span>
      </div>
      <h2 className="text-5xl font-bold text-white mb-4 neon-text">AI Weather Core</h2>
      <p className="text-gray-300 text-lg mb-8 max-w-md mx-auto">
        Your holographic assistant. Ask anything about planetary conditions, forecast modeling, or climate intelligence.
      </p>
      <button className="px-8 py-4 glass-panel bg-electric-cyan/10 border-electric-cyan hover:bg-electric-cyan/30 transition-all text-white font-bold tracking-widest uppercase rounded-full cursor-pointer">
        Initialize Interface
      </button>
    </div>
  </div>
);

function App() {
  const [loading, setLoading] = useState(true);
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);
  const containerRef = useRef(null);
  
  // Framer Motion Scroll Hook - adjusted for 5 sections (600vh)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const indicatorTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      setProgress(latest);
    });
  }, [smoothProgress]);

  useEffect(() => {
    const initApp = async () => {
      try {
        await fetchWeatherData('New Delhi');
      } catch (err) {
        console.error(err);
      } finally {
        setTimeout(() => setLoading(false), 2500);
      }
    };
    initApp();
  }, []);

  const fetchWeatherData = async (city) => {
    try {
      setError(null);
      const current = await weatherService.getWeatherByCity(city);
      setWeatherData(current);
    } catch (err) {
      setError('Failed to fetch weather data.');
    }
  };

  return (
    <div className="bg-dark-navy text-white selection:bg-electric-cyan selection:text-dark-navy">
      <AnimatePresence>
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {!loading && (
        <div ref={containerRef} className="relative h-[600vh] w-full">
          
          <Header onSearch={() => {}} onCurrentLocation={() => {}} />

          {/* Fixed 3D Canvas Background */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            {/* Deep Space Gradients */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-glow/10 via-dark-navy to-dark-navy opacity-80 z-0"></div>
            
            <Canvas className="z-10" camera={{ position: [0, 0, 8], fov: 45 }} gl={{ antialias: true, alpha: true }}>
              <CinematicEarth scrollProgress={progress} />
              <WeatherParticles weatherType={weatherData?.weather?.[0]?.main || 'clear'} />
              <EffectComposer disableNormalPass>
                <Bloom 
                  luminanceThreshold={0.2} 
                  luminanceSmoothing={0.9} 
                  height={300} 
                  intensity={1.5} 
                />
              </EffectComposer>
            </Canvas>
          </div>

          {/* Scrollable Overlay Sections */}
          <div className="relative z-10 pointer-events-none">
            <HeroSection onSearch={fetchWeatherData} currentCity={weatherData?.name} />
            <CurrentWeatherSection weather={weatherData} />
            <GlobalForecastSection />
            <WeatherAnalyticsSection />
            <div className="h-screen" /> {/* Spacer before final section */}
            <AIWeatherAssistantSection />
          </div>

          {/* Scroll Indicator */}
          <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4 pointer-events-none">
            <span className="text-xs tracking-widest text-gray-500 uppercase rotate-90 mb-8">Scroll</span>
            <div className="w-px h-32 bg-white/10 relative">
              <motion.div 
                className="absolute left-1/2 -translate-x-1/2 w-1.5 h-8 bg-electric-cyan rounded-full shadow-[0_0_10px_#00E5FF]"
                style={{ top: indicatorTop, translateY: "-50%" }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
