import React from 'react';

export default function ForecastCard({ forecast }) {
  const date = new Date(forecast.dt * 1000).toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric'
  });
  const iconUrl = `https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`;

  return (
    <div className="forecast-card">
      <h4>{date}</h4>
      <img src={iconUrl} alt={forecast.weather[0].description} />
      <p>{forecast.weather[0].main}</p>
      <p>Min: {forecast.main.temp_min}°C | Max: {forecast.main.temp_max}°C</p>
      <p>Humidity: {forecast.main.humidity}%</p>
    </div>
  );
}
