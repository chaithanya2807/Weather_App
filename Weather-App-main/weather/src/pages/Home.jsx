import React, { useState } from 'react';
import { fetchCurrentWeather, fetchForecast } from '../api/weatherApi';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import ForecastCard from '../components/ForecastCard';
import HourlyCard from '../components/HourlyCard';

export default function Home() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [hourly, setHourly] = useState([]);
  const [error, setError] = useState('');
  const [weatherType, setWeatherType] = useState('Clear'); 

  const weatherClassMap = {
    Clear: 'clear',
    Clouds: 'clouds',
    Rain: 'rain',
    Drizzle: 'rain',
    Thunderstorm: 'thunderstorm',
    Snow: 'snow',
    Mist: 'mist',
    Smoke: 'mist',
    Haze: 'mist',
    Dust: 'mist',
    Fog: 'mist',
    Sand: 'mist',
    Ash: 'mist',
    Squall: 'mist',
    Tornado: 'thunderstorm'
  };

  // --- Updated handleSearch ---
  const handleSearch = async (city) => {
    if (!city || city.trim() === '') {
      setError('Please enter a city name.');
      return;
    }

    try {
      setError('');
      // Reset previous data to show loading
      setCurrentWeather(null);
      setForecast([]);
      setHourly([]);

      const weatherData = await fetchCurrentWeather(city);
      setCurrentWeather(weatherData);
      setWeatherType(weatherData.weather[0].main);

      const forecastData = await fetchForecast(city);

      // Daily forecast (5 days)
      const dailyForecast = forecastData.list.filter((_, idx) => idx % 8 === 0).slice(0, 5);
      setForecast(dailyForecast);

      // Hourly forecast (next 24 hours, every 3-hour interval)
      setHourly(forecastData.list.slice(0, 8));

    } catch (err) {
      setError('City not found. Please try again.');
      setCurrentWeather(null);
      setForecast([]);
      setHourly([]);
      setWeatherType('Clear');
    }
  };

  return (
    <div className={`home-page ${weatherClassMap[weatherType] || 'clear'}`}>
      {/* Sky animations */}
      <div className="sky-elements">
        <div className="sun"></div>
        <div className="moon"></div>
        <div className="cloud cloud1"></div>
        <div className="cloud cloud2"></div>
      </div>

      <SearchBar onSearch={handleSearch} />

      {error && <p className="error">{error}</p>}

      {currentWeather && (
        <WeatherCard weather={currentWeather} onWeatherChange={setWeatherType} />
      )}

      {hourly.length > 0 && (
        <div className="hourly-forecast-section">
          <h3>Hourly Forecast</h3>
          <div className="hourly-container">
            {hourly.map((h, idx) => (
              <HourlyCard key={idx} hour={h} />
            ))}
          </div>
        </div>
      )}

      {forecast.length > 0 && (
        <div className="daily-forecast-section">
          <h3>5-Day Forecast</h3>
          <div className="forecast-container">
            {forecast.map((f, idx) => (
              <ForecastCard key={idx} forecast={f} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
