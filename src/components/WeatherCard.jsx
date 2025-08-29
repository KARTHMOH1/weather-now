import React from 'react';

const WeatherCard = ({ weather }) => {
  return (
    <div className="bg-white shadow-md rounded-md p-6 max-w-md mx-auto text-center">
      <h2 className="text-xl font-semibold mb-2">{weather.city}</h2>
      <p className="text-gray-700">🌡️ Temperature: {weather.temperature}°C</p>
      <p className="text-gray-700">💨 Wind Speed: {weather.windspeed} km/h</p>
      <p className="text-gray-700">🧭 Wind Direction: {weather.winddirection}°</p>
    </div>
  );
};

export default WeatherCard;