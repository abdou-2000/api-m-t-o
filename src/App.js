import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "573441ef0cf4aab2877216b4d62ddc5c";

  const getWeather = async () => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(res.data);
    } catch (error) {
      console.error("Erreur complète:", error);
      console.error("Status:", error.response?.status);
      console.error("Message:", error.response?.data?.message);
      alert(`Erreur: ${error.response?.data?.message || "Ville non trouvée !"}`);
    }
  };

  const getWeatherIcon = (description) => {
    const desc = description.toLowerCase();
    if (desc.includes('clear') || desc.includes('sunny')) return '☀️';
    if (desc.includes('cloud')) return '☁️';
    if (desc.includes('rain')) return '🌧️';
    if (desc.includes('snow')) return '❄️';
    if (desc.includes('wind')) return '💨';
    if (desc.includes('fog')) return '🌫️';
    return '🌤️';
  };

  return (
    <div className="app">
      <div className="card">
        <div className="search-box">
          <input
            type="text"
            placeholder="Entrer une ville..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && getWeather()}
          />
          <button onClick={getWeather}>🔍</button>
        </div>

        {weather && (
          <div className="weather-main">
            <h2 className="city-name">{weather.name}, {weather.sys.country}</h2>
            <div className="weather-icon">{getWeatherIcon(weather.weather[0].description)}</div>
            <div className="temperature">{Math.round(weather.main.temp)}°C</div>
            <p className="description">{weather.weather[0].description}</p>

            <div className="info">
              <div className="info-item">
                <div className="info-label">🌡️ Ressenti</div>
                <div className="info-value">{Math.round(weather.main.feels_like)}°C</div>
              </div>
              <div className="info-item">
                <div className="info-label">💧 Humidité</div>
                <div className="info-value">{weather.main.humidity}%</div>
              </div>
              <div className="info-item">
                <div className="info-label">☁️ Nuages</div>
                <div className="info-value">{weather.clouds.all}%</div>
              </div>
              <div className="info-item">
                <div className="info-label">💨 Vent</div>
                <div className="info-value">{weather.wind.speed} m/s</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;