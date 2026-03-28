import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import { useState } from 'react';
import InputAdornment from '@mui/material/InputAdornment';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';

export default function SearchBox({ updateWeather }) {
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "1031e82180981b48e6b9fba105594774";

    const [city, setCity] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    let getWeatherInfo = async () => {
        if (!city.trim()) return;
        setLoading(true);
        setError("");
        try {
            let response = await fetch(
                `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
            );
            if (!response.ok) {
                throw new Error("City not found");
            }
            let data = await response.json();
            let result = {
                city: data.name,
                country: data.sys.country,
                temp: Math.round(data.main.temp),
                feelsLike: Math.round(data.main.feels_like),
                humidity: data.main.humidity,
                wind: data.wind.speed,
                description: data.weather[0].description,
                weatherMain: data.weather[0].main,
                icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
                visibility: (data.visibility / 1000).toFixed(1),
                pressure: data.main.pressure,
                tempMax: Math.round(data.main.temp_max),
                tempMin: Math.round(data.main.temp_min),
                lat: data.coord.lat,
                lon: data.coord.lon,
                sunrise: data.sys.sunrise,
                sunset: data.sys.sunset,
            };
            updateWeather(result);
        } catch (err) {
            setError("City not found. Please try again.");
            updateWeather(null);
        } finally {
            setLoading(false);
        }
    };

    let handleChange = (evt) => {
        setCity(evt.target.value);
        setError("");
    };

    let handleSubmit = (evt) => {
        evt.preventDefault();
        getWeatherInfo();
    };

    let handleKeyDown = (evt) => {
        if (evt.key === 'Enter') getWeatherInfo();
    };

    return (
        <div className="search-container">
            <div className="search-box">
                <h1 className="app-title">
                    <span className="title-weather">Weather</span>
                    <span className="title-scope">Scope</span>
                </h1>
                <p className="app-subtitle">Real-time weather for any city in the world</p>
                <form onSubmit={handleSubmit} className="search-form">
                    <TextField
                        fullWidth
                        variant="outlined"
                        placeholder="Search city... (e.g. Mumbai, Paris, Tokyo)"
                        value={city}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        className="search-input"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ color: 'rgba(255,255,255,0.7)' }} />
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                color: '#fff',
                                borderRadius: '16px',
                                background: 'rgba(255,255,255,0.12)',
                                backdropFilter: 'blur(10px)',
                                fontSize: '1.1rem',
                                '& fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                                '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.6)' },
                                '&.Mui-focused fieldset': { borderColor: '#fff' },
                            },
                            '& .MuiInputBase-input::placeholder': {
                                color: 'rgba(255,255,255,0.6)',
                                opacity: 1,
                            },
                        }}
                    />
                    <Button
                        variant="contained"
                        onClick={getWeatherInfo}
                        disabled={loading || !city.trim()}
                        className="search-btn"
                        sx={{
                            borderRadius: '16px',
                            padding: '14px 36px',
                            fontSize: '1rem',
                            fontWeight: 700,
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
                            '&:hover': {
                                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                transform: 'translateY(-2px)',
                                boxShadow: '0 12px 40px rgba(99,102,241,0.5)',
                            },
                            transition: 'all 0.3s ease',
                        }}
                    >
                        {loading ? <CircularProgress size={24} sx={{ color: '#fff' }} /> : 'Search'}
                    </Button>
                </form>
                {error && (
                    <Alert severity="error" sx={{ mt: 2, borderRadius: '12px', background: 'rgba(211,47,47,0.15)', color: '#ff8a80', border: '1px solid rgba(211,47,47,0.3)', '& .MuiAlert-icon': { color: '#ff8a80' } }}>
                        {error}
                    </Alert>
                )}
            </div>
        </div>
    );
}