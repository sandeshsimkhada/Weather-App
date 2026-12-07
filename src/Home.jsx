import axios from "axios";
import { useEffect, useState } from "react";

function Home() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Kathmandu");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function fetchWeather() {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8f1623d526474c8b8590f0b898bbbc41&units=metric`
        );

        if (!ignore) {
          setWeather(response.data);
        }
      } catch (error) {
        console.log(error);
        if (!ignore) {
          setWeather(null);
        }
      }
    }

    fetchWeather();
    return () => {
      ignore = true;
    };
  }, [city]);

  // Automatic background colour
  const getBackgroundColor = () => {
    const condition = weather?.weather[0]?.main;

    switch (condition) {
      case "Clear":
        return "skyblue";

      case "Clouds":
        return "lightgray";

      case "Rain":
        return "lightslategray";

      case "Mist":
        return "lightblue";

      case "Haze":
        return "lightyellow";

      case "Thunderstorm":
        return "darkgray";

      default:
        return "white";
    }
  };

  const textColor = darkMode ? "#ffffff" : "#000000";

  return (
    <div
      style={{
        backgroundColor: darkMode
          ? "#121212"
          : getBackgroundColor(),
        color: textColor,
        minHeight: "100vh",
        textAlign: "center",
        padding: "30px",
        transition: "background-color 0.5s",
      }}
    >
      <h1 style={{ color: textColor }}>
        Weather Application
      </h1>

      {/* Light and Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          padding: "12px",
          margin: "15px",
          borderRadius: "8px",
          cursor: "pointer",
          backgroundColor: darkMode ? "#ffffff" : "#222222",
          color: darkMode ? "#000000" : "#ffffff",
          border: "none",
        }}
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <br />

      {/* City Dropdown */}
      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "18px",
          borderRadius: "5px",
          backgroundColor: darkMode ? "#333333" : "#ffffff",
          color: textColor,
          colorScheme: darkMode ? "dark" : "light",
        }}
      >
        <option value="Kathmandu">Kathmandu</option>
        <option value="Pokhara">Pokhara</option>
        <option value="Hetauda">Hetauda</option>
        <option value="Butwal">Butwal</option>
        <option value="Birgunj">Birgunj</option>
      </select>

      <h2 style={{ color: textColor }}>{city}</h2>

      {weather && weather.main ? (
        <div>
          {/* Temperature */}
          <h2 style={{ color: textColor }}>Temperature</h2>

          <p style={{ color: textColor }}>
            {weather.main.temp.toFixed(1)} °C
          </p>

          {/* Weather Description */}
          <h2 style={{ color: textColor }}>
            Weather Description
          </h2>

          <p style={{ color: textColor }}>
            {weather.weather[0].description}
          </p>

          {/* Visibility */}
          <h2 style={{ color: textColor }}>Visibility</h2>

          <p style={{ color: textColor }}>
            {weather.visibility / 1000} km
          </p>
        </div>
      ) : (
        <p style={{ color: textColor }}>
          Loading or weather data unavailable...
        </p>
      )}
    </div>
  );
}

export default Home
