import { useState } from 'react';
import '../styles/WeatherForm.css';

const WeatherForm = ({ onSubmit, loading }) => {
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() && country.trim()) {
      onSubmit(city.trim(), country.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="weather-form">
      <h1 className="form-title">
        Weather App
      </h1>
      
      <div className="form-group">
        <label htmlFor="city" className="form-label">
          Ciudad
        </label>
        <input
          type="text"
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Ej: Madrid"
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="country" className="form-label">
          País (código ISO)
        </label>
        <input
          type="text"
          id="country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder="Ej: ES"
          maxLength="2"
          className="form-input"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="submit-button"
      >
        {loading ? (
          <>
            <svg className="loading-spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Buscando...
          </>
        ) : (
          'Buscar Clima'
        )}
      </button>
    </form>
  );
};

export default WeatherForm;

