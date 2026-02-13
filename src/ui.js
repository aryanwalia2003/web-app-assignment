
import { getWeatherDescription, formatDate, formatTime, getWeatherIcon } from './utils.js';

export class WeatherUI {
  constructor() {
    this.container = document.querySelector('#app');
    this.weatherCard = document.querySelector('.weather-card');
    this.cityElement = document.querySelector('.city-name');
    this.dateElement = document.querySelector('.current-date');
    this.tempElement = document.querySelector('.temperature');
    this.descElement = document.querySelector('.description');
    this.detailsElement = document.querySelector('.details');
    this.loadingElement = document.querySelector('.loading');
    this.errorElement = document.querySelector('.error-message');
    this.iconContainer = document.querySelector('.weather-icon-container');

    // Create icon container if not exists in HTML (it wasn't in my initial HTML)
    if (!this.iconContainer) {
      this.iconContainer = document.createElement('div');
      this.iconContainer.className = 'weather-icon-container';
      // Insert before temperature container
      const tempContainer = document.querySelector('.temperature-container');
      if (tempContainer) {
        tempContainer.parentNode.insertBefore(this.iconContainer, tempContainer);
      }
    }
  }

  showLoading() {
    this.loadingElement.classList.remove('hidden');
    this.errorElement.classList.add('hidden');
    this.weatherCard.classList.add('hidden');
  }

  hideLoading() {
    this.loadingElement.classList.add('hidden');
  }

  showError(message) {
    this.hideLoading();
    this.errorElement.textContent = message;
    this.errorElement.classList.remove('hidden');
    this.weatherCard.classList.add('hidden');
  }

  updateWeather(data, cityName) {
    this.hideLoading();
    this.weatherCard.classList.remove('hidden');

    // Get current weather data
    const current = data.current;

    // Update City Name
    this.cityElement.textContent = cityName;

    // Update Date
    this.dateElement.textContent = formatDate(new Date());

    // Update Temperature
    this.tempElement.textContent = `${Math.round(current.temperature_2m)}°C`;

    // Update Description
    const weatherCode = current.weather_code;
    const description = getWeatherDescription(weatherCode);
    this.descElement.textContent = description;

    // Update Icon
    const iconClass = getWeatherIcon(weatherCode);
    this.iconContainer.innerHTML = `<i class="${iconClass}"></i>`;

    // Update Background/Icon based on weather code (simple logic for now)
    this.updateTheme(weatherCode, current.is_day);

    // Update Details
    this.detailsElement.innerHTML = `
      <div class="detail-item">
        <span class="label">Wind</span>
        <span class="value">${current.wind_speed_10m} km/h</span>
      </div>
      <div class="detail-item">
        <span class="label">Humidity</span>
        <span class="value">${current.relative_humidity_2m}%</span>
      </div>
      <div class="detail-item">
        <span class="label">Apparent</span>
        <span class="value">${Math.round(current.apparent_temperature)}°C</span>
      </div>
    `;
  }

  updateTheme(weatherCode, isDay) {
    const body = document.body;
    body.setAttribute('data-theme', isDay ? 'day' : 'night');
    body.setAttribute('data-weather', weatherCode);
  }
}
