
export class WeatherAPI {
    constructor() {
        this.baseUrl = 'https://api.open-meteo.com/v1';
        this.geocodingUrl = 'https://geocoding-api.open-meteo.com/v1';
    }

    async getCurrentWeather(lat, lon) {
        try {
            const response = await fetch(
                `${this.baseUrl}/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`
            );

            if (!response.ok) {
                throw new Error('Weather data fetch failed');
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching weather:', error);
            throw error;
        }
    }

    async searchCity(query) {
        try {
            const response = await fetch(
                `${this.geocodingUrl}/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
            );

            if (!response.ok) {
                throw new Error('City search failed');
            }

            const data = await response.json();
            return data.results || [];
        } catch (error) {
            console.error('Error searching city:', error);
            throw error;
        }
    }
}
