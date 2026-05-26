import React, { useState, useCallback } from 'react';
import {
  ScrollView,
  StyleSheet,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { useLocation } from './src/hooks/useLocation';
import { useWeather } from './src/hooks/useWeather';
import { LocationCoords } from './src/types/weather';
import { getWeatherInfo, GRADIENTS } from './src/utils/weatherCodeMap';

import { LoadingScreen } from './src/components/LoadingScreen';
import { CurrentWeather } from './src/components/CurrentWeather';
import { HourlyForecast } from './src/components/HourlyForecast';
import { DailyForecast } from './src/components/DailyForecast';
import { WeatherDetails } from './src/components/WeatherDetails';
import { SunriseSunset } from './src/components/SunriseSunset';
import { SearchBar } from './src/components/SearchBar';

export default function App() {
  const { coords: gpsCoords, isLoading: locationLoading, requestLocation } = useLocation();
  const [manualLocation, setManualLocation] = useState<LocationCoords | null>(null);

  const location = manualLocation ?? gpsCoords;
  const { weather, isLoading: weatherLoading, error, refresh } = useWeather(location);

  const isDay = weather ? weather.current.is_day === 1 : true;
  const weatherCode = weather?.current.weather_code ?? 0;
  const info = getWeatherInfo(weatherCode, isDay);
  const gradientColors = GRADIENTS[info.gradientKey] as [string, string, ...string[]];

  const handleSelectLocation = useCallback((loc: LocationCoords) => {
    setManualLocation(loc);
  }, []);

  const handleGPS = useCallback(() => {
    setManualLocation(null);
    requestLocation();
  }, [requestLocation]);

  const isLoading = locationLoading || weatherLoading;

  if (isLoading && !weather) {
    return <LoadingScreen />;
  }

  return (
    <SafeAreaProvider>
    <LinearGradient
      colors={gradientColors}
      style={styles.gradient}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
    >
      <StatusBar style="light" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <SearchBar
          onSelectLocation={handleSelectLocation}
          onPressGPS={handleGPS}
        />

        {error ? (
          <View style={styles.errorContainer}>
            <MaterialCommunityIcons name="weather-cloudy-alert" size={60} color="rgba(255,255,255,0.6)" />
            <Text style={styles.errorText}>Impossible de charger la météo</Text>
            <Text style={styles.errorSub}>{error}</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={refresh}>
              <Text style={styles.retryText}>Réessayer</Text>
            </TouchableOpacity>
          </View>
        ) : !location ? (
          <View style={styles.errorContainer}>
            <MaterialCommunityIcons name="map-marker-off" size={60} color="rgba(255,255,255,0.6)" />
            <Text style={styles.errorText}>Localisation indisponible</Text>
            <Text style={styles.errorSub}>Autorisez la localisation ou recherchez une ville</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={requestLocation}>
              <Text style={styles.retryText}>Autoriser la localisation</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={weatherLoading}
                onRefresh={refresh}
                tintColor="rgba(255,255,255,0.8)"
              />
            }
          >
            {weather ? (
              <>
                <CurrentWeather
                  weather={weather}
                  cityName={location.cityName ?? 'Ma position'}
                  country={location.country}
                />
                <View style={styles.spacer} />
                <HourlyForecast weather={weather} />
                <DailyForecast weather={weather} />
                <SunriseSunset weather={weather} />
                <WeatherDetails weather={weather} />
                <View style={styles.bottomPad} />
              </>
            ) : (
              <View style={styles.noDataContainer}>
                <MaterialCommunityIcons name="weather-cloudy" size={40} color="rgba(255,255,255,0.5)" />
                <Text style={styles.noDataText}>Chargement...</Text>
              </View>
            )}
          </ScrollView>
        )}
      </SafeAreaView>
    </LinearGradient>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 4,
  },
  spacer: {
    height: 16,
  },
  bottomPad: {
    height: 32,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 12,
  },
  errorText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
  errorSub: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    textAlign: 'center',
  },
  retryBtn: {
    marginTop: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  retryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  noDataContainer: {
    alignItems: 'center',
    paddingTop: 80,
    gap: 12,
  },
  noDataText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 16,
  },
});
