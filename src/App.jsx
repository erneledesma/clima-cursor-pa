import { useState } from 'react';
import WeatherForm from './components/WeatherForm';
import WeatherDisplay from './components/WeatherDisplay';
import { getWeatherByCity } from './services/weatherService';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearchWeather = async (city, country) => {
    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const data = await getWeatherByCity(city, country);
      setWeatherData(data);
    } catch (err) {
      setError(
        err.response?.data?.message || 
        err.message || 
        'Error al obtener los datos del clima. Por favor, verifica la ciudad y el país.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="app-content">
        <WeatherForm onSubmit={handleSearchWeather} loading={loading} />
        
        {error && (
          <div className="error-message">
            <svg className="error-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}

        {weatherData && <WeatherDisplay weatherData={weatherData} />}
      </div>
    </div>
  );
}

export default App;

