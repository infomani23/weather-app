import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {
    if (!city) return;

    // Get coordinates from city name
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    const geoData = await geoRes.json();

    if (!geoData.results) {
      alert("City not found");
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Get weather
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    const weatherData = await weatherRes.json();

    setWeather({
      city: name,
      country: country,
      temp: weatherData.current_weather.temperature,
      wind: weatherData.current_weather.windspeed
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h1>🌤 Weather App</h1>

      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>

      {weather && (
        <div style={{ marginTop: "30px" }}>
          <h2>{weather.city}, {weather.country}</h2>
          <h3>🌡 {weather.temp} °C</h3>
          <p>💨 Wind: {weather.wind} km/h</p>
        </div>
      )}
    </div>
  );
}

export default App;