import React from 'react';

export default function HourlyCard({ hour }) {
  const time = new Date(hour.dt * 1000).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
  const iconUrl = `https://openweathermap.org/img/wn/${hour.weather[0].icon}@2x.png`;

  return (
    <div className="hourly-card">
      <h5>{time}</h5>
      <img src={iconUrl} alt={hour.weather[0].description} />
      <p>{hour.main.temp}°C</p>
      <p>{hour.weather[0].main}</p>
    </div>
  );
}
