import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { WeatherResponse } from '../types/weather';
import {
  degreesToCompass,
  formatVisibility,
  formatPressure,
  uvLabel,
  uvColor,
} from '../utils/formatters';
import { GlassCard } from './GlassCard';

interface WeatherDetailsProps {
  weather: WeatherResponse;
}

export function WeatherDetails({ weather }: WeatherDetailsProps) {
  const { current } = weather;
  const uv = Math.round(current.uv_index);

  const details = [
    {
      icon: 'water-percent',
      label: 'Humidité',
      value: `${current.relative_humidity_2m}%`,
      sub: humidityLabel(current.relative_humidity_2m),
    },
    {
      icon: 'weather-windy',
      label: 'Vent',
      value: `${Math.round(current.wind_speed_10m)} km/h`,
      sub: degreesToCompass(current.wind_direction_10m),
    },
    {
      icon: 'sun-wireless-outline',
      label: 'Indice UV',
      value: uv.toString(),
      sub: uvLabel(uv),
      valueColor: uvColor(uv),
    },
    {
      icon: 'gauge',
      label: 'Pression',
      value: formatPressure(current.surface_pressure),
      sub: pressureLabel(current.surface_pressure),
    },
    {
      icon: 'eye-outline',
      label: 'Visibilité',
      value: formatVisibility(current.visibility),
      sub: visibilityLabel(current.visibility),
    },
    {
      icon: 'thermometer',
      label: 'Ressenti',
      value: `${Math.round(current.apparent_temperature)}°`,
      sub: feelsLikeLabel(current.temperature_2m, current.apparent_temperature),
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Détails météo</Text>
      <View style={styles.grid}>
        {details.map((d, i) => (
          <GlassCard key={i} style={styles.card} padding={14}>
            <View style={styles.cardHeader}>
              <MaterialCommunityIcons name={d.icon as any} size={16} color="rgba(255,255,255,0.55)" />
              <Text style={styles.cardLabel}>{d.label}</Text>
            </View>
            <Text style={[styles.cardValue, d.valueColor ? { color: d.valueColor } : null]}>
              {d.value}
            </Text>
            {d.sub ? <Text style={styles.cardSub}>{d.sub}</Text> : null}
          </GlassCard>
        ))}
      </View>
    </View>
  );
}

function humidityLabel(h: number): string {
  if (h < 30) return 'Très sec';
  if (h < 50) return 'Confortable';
  if (h < 70) return 'Légèrement humide';
  return 'Très humide';
}

function pressureLabel(hpa: number): string {
  if (hpa < 1000) return 'Bas';
  if (hpa < 1015) return 'Normal';
  return 'Élevé';
}

function visibilityLabel(m: number): string {
  if (m < 1000) return 'Mauvaise';
  if (m < 5000) return 'Réduite';
  if (m < 10000) return 'Moyenne';
  return 'Excellente';
}

function feelsLikeLabel(actual: number, feels: number): string {
  const diff = feels - actual;
  if (diff < -5) return 'Bien plus froid';
  if (diff < -2) return 'Plus froid';
  if (diff > 5) return 'Bien plus chaud';
  if (diff > 2) return 'Plus chaud';
  return 'Similaire';
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  card: {
    width: '47.5%',
    minHeight: 80,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 6,
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  cardValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 28,
  },
  cardSub: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 12,
    marginTop: 2,
  },
});
