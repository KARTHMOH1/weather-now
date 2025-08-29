import React, { useState } from 'react';
import WeatherCard from './components/WeatherCard';

const App = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    try {
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
      const geoData = await geoRes.json();
      const location = geoData.results?.[0];
      if (!location) throw new Error('City not found');

      const { latitude, longitude } = location;

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();
      setWeather({ ...weatherData.current_weather, city: location.name });
    } catch (err) {
      console.error(err);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">🌤️ WeatherSnap</h1>
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Enter city name..."
          className="w-full max-w-md px-4 py-2 border rounded-l-md focus:outline-none"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          onClick={fetchWeather}
          className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700"
        >
          Check
        </button>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Fetching weather...</p>
      ) : weather ? (
        <WeatherCard weather={weather} />
      ) : (
        <p className="text-center text-gray-500">No data yet. Try searching!</p>
      )}
    </div>
  );
};

export default App;