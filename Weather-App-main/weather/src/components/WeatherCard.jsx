import React, { useEffect } from 'react';

export default function WeatherCard({ weather, onWeatherChange }) {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  useEffect(() => {
    if (onWeatherChange) onWeatherChange(weather.weather[0].main);
  }, [weather, onWeatherChange]);

  return (
    <div className="weather-card">
      <h2>{weather.name}, {weather.sys.country}</h2>
      <img src={iconUrl} alt={weather.weather[0].description} />
      <h3>{weather.weather[0].main}</h3>
      <p>Temperature: {weather.main.temp}°C</p>
      <p>Feels Like: {weather.main.feels_like}°C</p>
      <p>Min: {weather.main.temp_min}°C | Max: {weather.main.temp_max}°C</p>
      <p>Humidity: {weather.main.humidity}%</p>
      <p>Wind: {weather.wind.speed} m/s</p>
      <p>Pressure: {weather.main.pressure} hPa</p>
    </div>
  );
}
