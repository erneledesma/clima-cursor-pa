import '../styles/WeatherDisplay.css';

const WeatherDisplay = ({ weatherData }) => {
  if (!weatherData) return null;

  const {
    main,
    weather,
    wind,
    clouds,
    dt,
    cityName,
    country
  } = weatherData;

  // La temperatura ya viene en Celsius gracias a units: 'metric'
  const tempCelsius = main ? main.temp.toFixed(1) : 'N/A';
  const feelsLike = main ? main.feels_like.toFixed(1) : 'N/A';
  
  // Formatear fecha
  const date = new Date(dt * 1000);
  const formattedDate = date.toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="weather-display">
      <div className="weather-header">
        <h2 className="weather-location">
          {cityName}, {country}
        </h2>
        <p className="weather-date">{formattedDate}</p>
      </div>

      {weather && weather[0] && (
        <div className="weather-main">
          <div className="weather-icon-container">
            <img 
              src={`http://openweathermap.org/img/wn/${weather[0].icon}@4x.png`}
              alt={weather[0].description}
              className="weather-icon"
            />
          </div>
          <div className="weather-temp">
            {tempCelsius}°C
          </div>
          <div className="weather-description">
            {weather[0].description}
          </div>
        </div>
      )}

      <div className="weather-details">
        <div className="detail-card">
          <div className="detail-label">Sensación térmica</div>
          <div className="detail-value">{feelsLike}°C</div>
        </div>

        {main && (
          <>
            <div className="detail-card">
              <div className="detail-label">Humedad</div>
              <div className="detail-value">{main.humidity}%</div>
            </div>

            <div className="detail-card">
              <div className="detail-label">Presión</div>
              <div className="detail-value">{main.pressure} hPa</div>
            </div>
          </>
        )}

        {wind && (
          <div className="detail-card">
            <div className="detail-label">Viento</div>
            <div className="detail-value">{wind.speed} m/s</div>
          </div>
        )}

        {clouds && (
          <div className="detail-card">
            <div className="detail-label">Nubosidad</div>
            <div className="detail-value">{clouds.all}%</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherDisplay;

