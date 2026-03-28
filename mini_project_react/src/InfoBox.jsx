import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import { WiHumidity, WiStrongWind, WiBarometer, WiSunrise, WiSunset } from 'react-icons/wi';
import { MdVisibility, MdThermostat, MdArrowUpward, MdArrowDownward } from 'react-icons/md';
import { FaMapMarkerAlt } from 'react-icons/fa';

const UNSPLASH_ACCESS_KEY = "YOUR_UNSPLASH_KEY"; // fallback to gradient backgrounds

const weatherThemes = {
    Clear: {
        gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
        accent: '#fda085',
        emoji: '☀️',
        bg: '#fff3e0',
    },
    Clouds: {
        gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
        accent: '#66a6ff',
        emoji: '☁️',
        bg: '#e3f2fd',
    },
    Rain: {
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        accent: '#4facfe',
        emoji: '🌧️',
        bg: '#e1f5fe',
    },
    Drizzle: {
        gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
        accent: '#a1c4fd',
        emoji: '🌦️',
        bg: '#e8f5e9',
    },
    Thunderstorm: {
        gradient: 'linear-gradient(135deg, #373b44 0%, #4286f4 100%)',
        accent: '#4286f4',
        emoji: '⛈️',
        bg: '#ede7f6',
    },
    Snow: {
        gradient: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
        accent: '#90caf9',
        emoji: '❄️',
        bg: '#e3f2fd',
    },
    Mist: {
        gradient: 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)',
        accent: '#90a4ae',
        emoji: '🌫️',
        bg: '#eceff1',
    },
    Haze: {
        gradient: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
        accent: '#ffd200',
        emoji: '🌁',
        bg: '#fff9c4',
    },
    default: {
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        accent: '#764ba2',
        emoji: '🌍',
        bg: '#ede7f6',
    },
};

function formatTime(unix) {
    const d = new Date(unix * 1000);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function StatCard({ icon, label, value, color }) {
    return (
        <div className="stat-card" style={{ '--stat-color': color }}>
            <div className="stat-icon">{icon}</div>
            <div className="stat-value">{value}</div>
            <div className="stat-label">{label}</div>
        </div>
    );
}

export default function InfoBox({ weatherData }) {
    if (!weatherData) return null;

    const theme = weatherThemes[weatherData.weatherMain] || weatherThemes.default;

    // Use Unsplash Source for city images (no API key needed for source API)
    const imageUrl = `https://source.unsplash.com/1200x600/?${encodeURIComponent(weatherData.city + ' city ' + weatherData.country)}&sig=${Date.now()}`;

    return (
        <div className="info-box fade-in">
            {/* City Image Banner */}
            <div className="city-image-wrapper">
                <img
                    src={imageUrl}
                    alt={`${weatherData.city} cityscape`}
                    className="city-image"
                    onError={(e) => {
                        e.target.style.display = 'none';
                    }}
                />
                <div className="city-image-overlay" style={{ background: `${theme.gradient.replace('linear-gradient(135deg,', 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.7) 100%)').replace(')', ')')}` }}>
                    <div className="city-image-text">
                        <div className="city-badge">
                            <FaMapMarkerAlt className="location-icon" />
                            <span>{weatherData.city}, {weatherData.country}</span>
                        </div>
                        <div className="city-temp-big">{weatherData.temp}°C</div>
                        <div className="city-desc">
                            <img src={weatherData.icon} alt={weatherData.description} className="weather-icon-big" />
                            <span>{capitalize(weatherData.description)}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Weather Card */}
            <Card className="weather-main-card" sx={{ borderRadius: '24px', overflow: 'visible', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
                <CardContent sx={{ p: 0 }}>
                    {/* Gradient Header */}
                    <div className="weather-header" style={{ background: theme.gradient }}>
                        <div className="header-emoji">{theme.emoji}</div>
                        <div className="header-info">
                            <div className="header-city">{weatherData.city}</div>
                            <Chip
                                label={capitalize(weatherData.description)}
                                size="small"
                                sx={{ background: 'rgba(255,255,255,0.3)', color: '#fff', fontWeight: 600, backdropFilter: 'blur(10px)' }}
                            />
                        </div>
                        <div className="header-temp">
                            <div className="main-temp">{weatherData.temp}°</div>
                            <div className="temp-range">
                                <span><MdArrowUpward style={{ verticalAlign: 'middle' }} />{weatherData.tempMax}°</span>
                                <span><MdArrowDownward style={{ verticalAlign: 'middle' }} />{weatherData.tempMin}°</span>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="stats-grid">
                        <StatCard
                            icon={<WiHumidity style={{ fontSize: 32, color: '#4facfe' }} />}
                            label="Humidity"
                            value={`${weatherData.humidity}%`}
                            color="#4facfe"
                        />
                        <StatCard
                            icon={<WiStrongWind style={{ fontSize: 32, color: '#43e97b' }} />}
                            label="Wind Speed"
                            value={`${weatherData.wind} m/s`}
                            color="#43e97b"
                        />
                        <StatCard
                            icon={<MdVisibility style={{ fontSize: 28, color: '#f093fb' }} />}
                            label="Visibility"
                            value={`${weatherData.visibility} km`}
                            color="#f093fb"
                        />
                        <StatCard
                            icon={<WiBarometer style={{ fontSize: 32, color: '#ffecd2' }} />}
                            label="Pressure"
                            value={`${weatherData.pressure} hPa`}
                            color="#fda085"
                        />
                        <StatCard
                            icon={<MdThermostat style={{ fontSize: 28, color: '#fd7043' }} />}
                            label="Feels Like"
                            value={`${weatherData.feelsLike}°C`}
                            color="#fd7043"
                        />
                        <StatCard
                            icon={<span style={{ fontSize: 24 }}>🌐</span>}
                            label="Coordinates"
                            value={`${weatherData.lat.toFixed(1)}°N ${weatherData.lon.toFixed(1)}°E`}
                            color="#667eea"
                        />
                    </div>

                    <Divider sx={{ mx: 3, borderColor: 'rgba(0,0,0,0.06)' }} />

                    {/* Sunrise / Sunset */}
                    <div className="sun-row">
                        <div className="sun-item">
                            <WiSunrise style={{ fontSize: 44, color: '#fda085' }} />
                            <div>
                                <div className="sun-label">Sunrise</div>
                                <div className="sun-time">{formatTime(weatherData.sunrise)}</div>
                            </div>
                        </div>
                        <div className="sun-divider"></div>
                        <div className="sun-item">
                            <WiSunset style={{ fontSize: 44, color: '#667eea' }} />
                            <div>
                                <div className="sun-label">Sunset</div>
                                <div className="sun-time">{formatTime(weatherData.sunset)}</div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
