import { useState, useEffect, useCallback } from 'react';
import { fetchWeather } from '../services/weatherApi';
import { WeatherResponse, LocationCoords } from '../types/weather';

interface UseWeatherResult {
  weather: WeatherResponse | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useWeather(location: LocationCoords | null): UseWeatherResult {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => {
    setRefreshKey(k => k + 1);
  }, []);

  useEffect(() => {
    if (!location) return;

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchWeather(location.latitude, location.longitude, location.timezone ?? 'auto')
      .then(data => {
        if (!cancelled) {
          setWeather(data);
          setIsLoading(false);
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Erreur inconnue');
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [location?.latitude, location?.longitude, refreshKey]);

  return { weather, isLoading, error, refresh };
}
