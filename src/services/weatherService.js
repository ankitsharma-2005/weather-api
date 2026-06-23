const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const weatherService = {
  async getWeatherByCity(city) {
    if (!API_KEY) return this.getMockWeather(city);
    
    try {
      const response = await fetch(`${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`);
      if (!response.ok) throw new Error('City not found');
      return await response.json();
    } catch (error) {
      console.error("Error fetching weather:", error);
      throw error;
    }
  },

  async getWeatherByCoords(lat, lon) {
    if (!API_KEY) return this.getMockWeather('Local Area');

    try {
      const response = await fetch(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
      if (!response.ok) throw new Error('Location not found');
      return await response.json();
    } catch (error) {
      console.error("Error fetching weather:", error);
      throw error;
    }
  },

  async getForecast(city) {
    if (!API_KEY) return this.getMockForecast();

    try {
      const response = await fetch(`${BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`);
      if (!response.ok) throw new Error('Forecast not found');
      return await response.json();
    } catch (error) {
      console.error("Error fetching forecast:", error);
      throw error;
    }
  },

  getMockWeather(city) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          name: city,
          sys: { country: 'Universe' },
          main: {
            temp: 24,
            feels_like: 26,
            humidity: 65,
            pressure: 1012,
          },
          weather: [
            {
              main: 'Clear',
              description: 'stellar visibility',
              icon: '01d'
            }
          ],
          wind: { speed: 5.5 },
          visibility: 10000,
        });
      }, 800);
    });
  },

  getMockForecast() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          list: Array.from({ length: 8 }).map((_, i) => ({
            dt_txt: new Date(Date.now() + i * 3 * 3600 * 1000).toISOString(),
            main: {
              temp: 20 + Math.random() * 10,
              humidity: 50 + Math.random() * 30,
            },
            wind: { speed: Math.random() * 10 },
            weather: [{ main: 'Clouds' }]
          }))
        });
      }, 800);
    });
  }
};
