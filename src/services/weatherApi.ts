import { WeatherResponse, GeocodingResult } from '../types/weather';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export async function fetchWeather(
  latitude: number,
  longitude: number,
  timezone: string = 'auto'
): Promise<WeatherResponse> {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'uv_index',
      'surface_pressure',
      'visibility',
      'is_day',
    ].join(','),
    hourly: [
      'temperature_2m',
      'weather_code',
      'precipitation_probability',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_probability_max',
      'uv_index_max',
      'sunrise',
      'sunset',
    ].join(','),
    wind_speed_unit: 'kmh',
    timezone,
    forecast_days: '7',
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Erreur météo : ${response.status}`);
  }
  return response.json() as Promise<WeatherResponse>;
}

export async function searchCities(query: string): Promise<GeocodingResult[]> {
  if (!query.trim()) return [];
  const params = new URLSearchParams({
    name: query.trim(),
    count: '6',
    language: 'fr',
    format: 'json',
  });
  const response = await fetch(`${GEO_URL}?${params.toString()}`);
  if (!response.ok) return [];
  const data = await response.json() as { results?: GeocodingResult[] };
  return data.results ?? [];
}
