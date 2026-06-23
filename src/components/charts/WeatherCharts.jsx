import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { motion } from 'framer-motion';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const WeatherCharts = ({ forecast }) => {
  if (!forecast || !forecast.list) return null;

  // Take next 8 periods (approx 24 hours)
  const next24h = forecast.list.slice(0, 8);
  
  const labels = next24h.map(item => {
    const date = new Date(item.dt_txt);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
  });

  const temps = next24h.map(item => item.main.temp);

  const data = {
    labels,
    datasets: [
      {
        label: 'Temperature (°C)',
        data: temps,
        borderColor: '#00E5FF',
        backgroundColor: 'rgba(0, 229, 255, 0.1)',
        borderWidth: 2,
        pointBackgroundColor: '#00E5FF',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#00E5FF',
        pointRadius: 4,
        pointHoverRadius: 6,
        fill: true,
        tension: 0.4, // Smooth curve
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(2, 6, 23, 0.9)',
        titleColor: '#00E5FF',
        bodyColor: '#fff',
        borderColor: 'rgba(0, 229, 255, 0.3)',
        borderWidth: 1,
        padding: 10,
        displayColors: false,
        callbacks: {
          label: (context) => `${context.parsed.y.toFixed(1)} °C`,
        }
      },
    },
    scales: {
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
          callback: (value) => `${value}°`,
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
        },
      },
    },
    animation: {
      duration: 2000,
      easing: 'easeOutQuart',
    }
  };

  return (
    <motion.div
      className="glass-card p-6 mt-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className="text-xl font-semibold mb-6 text-white flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-electric-cyan shadow-[0_0_8px_#00E5FF]"></span>
        24-Hour Forecast
      </h3>
      <div className="h-64 w-full">
        <Line data={data} options={options} />
      </div>
    </motion.div>
  );
};

export default WeatherCharts;
