
import './style.css';
import { WeatherAPI } from './api.js';
import { WeatherUI } from './ui.js';

const api = new WeatherAPI();
const ui = new WeatherUI();

const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

async function fetchWeatherByCoords(lat, lon, cityName = 'Your Location') {
  ui.showLoading();
  try {
    const data = await api.getCurrentWeather(lat, lon);
    console.log('Weather Data:', data);
    ui.updateWeather(data, cityName);
  } catch (error) {
    ui.showError('Failed to fetch weather data. Please try again.');
  }
}

async function handleSearch() {
  const city = searchInput.value.trim();
  if (!city) return;

  ui.showLoading();
  try {
    const results = await api.searchCity(city);
    if (results.length === 0) {
      ui.showError('City not found.');
      return;
    }

    const { latitude, longitude, name, country } = results[0];
    await fetchWeatherByCoords(latitude, longitude, `${name}, ${country}`);
  } catch (error) {
    ui.showError('Error searching for city.');
  }
}

function init() {
  // Event Listeners
  searchBtn.addEventListener('click', handleSearch);
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
  });

  // Initial Load - Get User Location
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        // Optional: specific reverse geocoding if needed, but "Your Location" works for now
        // Open-Meteo doesn't provide reverse geocoding in forecast endpoint, we might want to call search api with lat/lon but that's complex.
        // Let's just fetch weather.
        fetchWeatherByCoords(latitude, longitude);
      },
      (error) => {
        console.warn('Geolocation denied or error:', error);
        // Fallback to a default city (e.g., London)
        fetchWeatherByCoords(51.5074, -0.1278, 'London, United Kingdom');
      }
    );
  } else {
    // Fallback if geolocation not supported
    fetchWeatherByCoords(51.5074, -0.1278, 'London, United Kingdom');
  }
}

init();
