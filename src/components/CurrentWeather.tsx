import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { WeatherResponse } from '../types/weather';
import { getWeatherInfo } from '../utils/weatherCodeMap';
import { formatFullDate } from '../utils/formatters';

interface CurrentWeatherProps {
  weather: WeatherResponse;
  cityName: string;
  country?: string;
}

export function CurrentWeather({ weather, cityName, country }: CurrentWeatherProps) {
  const { current, daily } = weather;
  const isDay = current.is_day === 1;
  const info = getWeatherInfo(current.weather_code, isDay);
  const tempMax = Math.round(daily.temperature_2m_max[0]);
  const tempMin = Math.round(daily.temperature_2m_min[0]);

  return (
    <View style={styles.container}>
      <View style={styles.locationRow}>
        <MaterialCommunityIcons name="map-marker" size={18} color="rgba(255,255,255,0.8)" />
        <Text style={styles.city}>
          {cityName}{country ? `, ${country}` : ''}
        </Text>
      </View>
      <Text style={styles.date}>{formatFullDate()}</Text>

      <MaterialCommunityIcons
        name={info.iconName as any}
        size={88}
        color="rgba(255,255,255,0.95)"
        style={styles.icon}
      />

      <Text style={styles.temperature}>
        {Math.round(current.temperature_2m)}°
      </Text>
      <Text style={styles.condition}>{info.label}</Text>

      <View style={styles.rangeRow}>
        <Text style={styles.rangeText}>
          <MaterialCommunityIcons name="thermometer-chevron-up" size={14} color="rgba(255,255,255,0.7)" />
          {' '}{tempMax}°
        </Text>
        <Text style={styles.rangeSep}>  /  </Text>
        <Text style={styles.rangeText}>
          <MaterialCommunityIcons name="thermometer-chevron-down" size={14} color="rgba(255,255,255,0.7)" />
          {' '}{tempMin}°
        </Text>
      </View>

      <Text style={styles.feelsLike}>
        Ressenti {Math.round(current.apparent_temperature)}°
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingTop: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  city: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  date: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    marginTop: 2,
    marginBottom: 8,
  },
  icon: {
    marginVertical: 4,
    opacity: 0.95,
  },
  temperature: {
    color: '#fff',
    fontSize: 88,
    fontWeight: '200',
    lineHeight: 96,
    letterSpacing: -4,
  },
  condition: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 20,
    fontWeight: '400',
    marginTop: -4,
  },
  rangeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  rangeText: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 16,
  },
  rangeSep: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 16,
  },
  feelsLike: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    marginTop: 4,
  },
});
