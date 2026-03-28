import { useState } from 'react';
import SearchBox from './serachbox';
import InfoBox from './InfoBox';

export default function WeatherApp() {
    const [weatherData, setWeatherData] = useState(null);

    const updateWeather = (data) => {
        setWeatherData(data);
    };

    return (
        <div className="weather-app">
            <SearchBox updateWeather={updateWeather} />
            {weatherData && <InfoBox weatherData={weatherData} />}
            {!weatherData && (
                <div className="landing-section">
                    <div className="globe-animation">🌍</div>
                    <h2 className="landing-title">Discover the Weather Anywhere</h2>
                    <p className="landing-subtitle">Search any city to get live weather data, city images, and detailed atmospheric insights.</p>
                    <div className="feature-chips">
                        <span className="feature-chip">🌡️ Real-time Temperature</span>
                        <span className="feature-chip">💧 Humidity & Wind</span>
                        <span className="feature-chip">🌅 Sunrise & Sunset</span>
                        <span className="feature-chip">🌆 City Imagery</span>
                        <span className="feature-chip">🌐 Worldwide Coverage</span>
                    </div>
                </div>
            )}
            <footer className="app-footer">
                <p>Weather data by <a href="https://openweathermap.org" target="_blank" rel="noreferrer">OpenWeatherMap</a> • Images by <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a></p>
            </footer>
        </div>
    );
}
