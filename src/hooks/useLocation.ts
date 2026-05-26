import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { LocationCoords } from '../types/weather';

type PermissionStatus = 'undetermined' | 'granted' | 'denied';

interface UseLocationResult {
  coords: LocationCoords | null;
  permissionStatus: PermissionStatus;
  isLoading: boolean;
  requestLocation: () => Promise<void>;
}

export function useLocation(): UseLocationResult {
  const [coords, setCoords] = useState<LocationCoords | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<PermissionStatus>('undetermined');
  const [isLoading, setIsLoading] = useState(true);

  const requestLocation = async () => {
    setIsLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(status as PermissionStatus);

      if (status !== 'granted') {
        setIsLoading(false);
        return;
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const reverseGeo = await Location.reverseGeocodeAsync({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });

      const place = reverseGeo[0];
      setCoords({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        cityName: place?.city ?? place?.district ?? place?.subregion ?? 'Ma position',
        country: place?.country ?? '',
      });
    } catch {
      setCoords(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    requestLocation();
  }, []);

  return { coords, permissionStatus, isLoading, requestLocation };
}
