import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

export const getWeatherByCity = async (city, country) => {
  try {
    // OpenWeatherMap permite buscar directamente por ciudad y país
    const weatherResponse = await axios.get(API_URL, {
      params: {
        q: `${city},${country}`,
        appid: API_KEY,
        units: 'metric', // Para obtener temperatura en Celsius directamente
        lang: 'es' // Descripciones en español
      }
    });

    return {
      ...weatherResponse.data,
      cityName: city,
      country: country
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    if (error.response?.status === 404) {
      throw new Error('Ciudad no encontrada. Verifica el nombre de la ciudad y el código del país.');
    }
    if (error.response?.status === 401) {
      throw new Error('API key inválida. Verifica tu configuración.');
    }
    throw error;
  }
};

