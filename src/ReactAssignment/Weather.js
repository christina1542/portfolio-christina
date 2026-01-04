import React, { useState, useEffect } from "react";

const API_KEY = "67f509bff658df168dfd2220dad8d761";

const Weather = () => {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${API_KEY}&units=metric`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error("City not found");
        return res.json();
      })
      .then((data) => {
        setWeather(data);
        setError("");
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("Unable to fetch weather data");
        }
      });

    return () => controller.abort();
  }, [searchCity]);

  const handleSearch = () => {
    if (city.trim() === "") {
      setError("Please enter a city name");
      return;
    }
    setSearchCity(city);
    setCity("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>🌦 Weather Dashboard</h2>

      <input
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={handleSearch}>Get Weather</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div>
          <h3>{weather.name}</h3>
          <p>Temperature: {weather.main.temp} °C</p>
          <p>Weather: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
