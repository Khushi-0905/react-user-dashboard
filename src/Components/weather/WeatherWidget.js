import React, { useEffect, useState } from "react";

const getWeatherEmoji = (code) => {
    if (!code && code !== 0) return "❓";

    if (code === 0) return "☀️"; // Clear sky
    if (code === 1 || code === 2) return "⛅"; // Mainly clear, partly cloudy
    if (code === 3) return "☁️"; // Overcast
    if ([45, 48].includes(code)) return "🌫️"; // Fog
    if ([51, 53, 55].includes(code)) return "🌦️"; // Drizzle
    if ([61, 63, 65].includes(code)) return "🌧️"; // Rain
    if ([66, 67].includes(code)) return "🌨️"; // Freezing rain
    if ([71, 73, 75, 77].includes(code)) return "❄️"; // Snow
    if ([80, 81, 82].includes(code)) return "🌦️"; // Rain showers
    if ([95, 96, 99].includes(code)) return "⛈️"; // Thunderstorm
    return "❓"; // Unknown
};

const WeatherWidget = () => {
    const [weather, setWeather] = useState(null);

    useEffect(() => {
        fetch("https://api.open-meteo.com/v1/forecast?latitude=23.02&longitude=72.54&current_weather=true")
            .then((res) => res.json())
            .then((data) => {
                if (data?.current_weather) {
                    setWeather(data.current_weather);
                }
            })
            .catch((err) => console.error("Weather API error:", err));
    }, []);

    if (!weather) return null;

    const emoji = getWeatherEmoji(weather.weathercode);

    return (
        <div className="d-flex flex-column align-items-end me-3">
            <div
                style={{
                    fontWeight: 500,
                    color: "var(--bs-body-color)", // auto changes with theme
                }}
            >
                {emoji} {weather.temperature}°C
            </div>
            <div
                style={{
                    fontSize: "12px",
                    color: "var(--bs-secondary-color)", // softer text in both themes
                }}
            >
                💨 {weather.windspeed} km/h
            </div>
        </div>
    );
};

export default WeatherWidget;
