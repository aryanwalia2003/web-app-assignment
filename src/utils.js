
export const weatherCodes = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
};

export const weatherIcons = {
    0: 'ph-sun',
    1: 'ph-sun-dim',
    2: 'ph-cloud-sun',
    3: 'ph-cloud',
    45: 'ph-cloud-fog',
    48: 'ph-cloud-fog',
    51: 'ph-cloud-drizzle',
    53: 'ph-cloud-drizzle',
    55: 'ph-cloud-drizzle',
    56: 'ph-cloud-snow',
    57: 'ph-cloud-snow',
    61: 'ph-cloud-rain',
    63: 'ph-cloud-rain',
    65: 'ph-cloud-rain',
    66: 'ph-cloud-snow',
    67: 'ph-cloud-snow',
    71: 'ph-snowflake',
    73: 'ph-snowflake',
    75: 'ph-snowflake',
    77: 'ph-snowflake',
    80: 'ph-cloud-rain',
    81: 'ph-cloud-rain',
    82: 'ph-cloud-lightning',
    85: 'ph-snowflake',
    86: 'ph-snowflake',
    95: 'ph-cloud-lightning',
    96: 'ph-cloud-lightning',
    99: 'ph-cloud-lightning',
};

export function getWeatherDescription(code) {
    return weatherCodes[code] || 'Unknown';
}

export function getWeatherIcon(code) {
    return weatherIcons[code] || 'ph-question';
}

export function formatDate(dateStr) {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
    }).format(date);
}

export function formatTime(isoString) {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
    }).format(date);
}
