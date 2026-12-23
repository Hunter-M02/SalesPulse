const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

export const fetchWeather = async (lat, lon) => {
  try {
    const response = await fetch(`${BASE_URL}?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`);
    if (!response.ok) throw new Error('Weather API error');
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("fetchWeather error:", err);
    return null;
  }
};

export const CITIES = [
  { name: 'New York', lat: 40.71, lon: -74.01 },
  { name: 'San Francisco', lat: 37.77, lon: -122.42 },
  { name: 'London', lat: 51.51, lon: -0.13 },
  { name: 'Tokyo', lat: 35.69, lon: 139.69 },
  { name: 'Sydney', lat: -33.87, lon: 151.21 }
];

export const celsiusToFahrenheit = (celsius) => Math.round((celsius * 9) / 5 + 32);

export const getTacticalAdvice = (weather) => {
  if (!weather || !weather.daily) return "No weather data available.";

  const precipProb = weather.daily.precipitation_probability_max[0];
  const maxTemp = weather.daily.temperature_2m_max[0];

  let advice = "Condition looks good for networking.";

  if (precipProb > 30) {
    advice = `High chance of rain (${precipProb}%). Confirm your venue is indoors and bring an umbrella.`;
  } else if (maxTemp > 30) {
    advice = `Heatwave warning (${celsiusToFahrenheit(maxTemp)}°F). Ensure hydration and check venue air conditioning.`;
  } else if (maxTemp < 5) {
    advice = `Cold weather (${celsiusToFahrenheit(maxTemp)}°F). Dress warmly and check if venue has a coat check.`;
  }

  return advice;
};
