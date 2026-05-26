import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { WeatherResponse } from '../types/weather';
import { getWeatherInfo } from '../utils/weatherCodeMap';
import { formatDayLabel } from '../utils/formatters';
import { GlassCard } from './GlassCard';

interface DailyForecastProps {
  weather: WeatherResponse;
}

export function DailyForecast({ weather }: DailyForecastProps) {
  const { daily } = weather;

  const weekMin = Math.min(...daily.temperature_2m_min);
  const weekMax = Math.max(...daily.temperature_2m_max);
  const range = weekMax - weekMin || 1;

  return (
    <GlassCard style={styles.card} padding={0}>
      <Text style={styles.title}>Prévisions 7 jours</Text>
      {daily.time.map((dateStr, i) => {
        const info = getWeatherInfo(daily.weather_code[i], true);
        const dayMin = Math.round(daily.temperature_2m_min[i]);
        const dayMax = Math.round(daily.temperature_2m_max[i]);
        const precip = daily.precipitation_probability_max[i] ?? 0;

        const barStart = (dayMin - weekMin) / range;
        const barWidth = (dayMax - dayMin) / range;
        const tempColor = interpolateColor(barStart + barWidth / 2);

        return (
          <View key={dateStr} style={[styles.row, i < daily.time.length - 1 && styles.rowBorder]}>
            <Text style={styles.dayLabel}>{formatDayLabel(dateStr)}</Text>

            <View style={styles.iconArea}>
              <MaterialCommunityIcons name={info.iconName as any} size={22} color="rgba(255,255,255,0.9)" />
              {precip > 10 && (
                <View style={styles.precipBadge}>
                  <Text style={styles.precipText}>{precip}%</Text>
                </View>
              )}
            </View>

            <Text style={styles.tempMin}>{dayMin}°</Text>
            <View style={styles.barContainer}>
              <View
                style={[
                  styles.barFill,
                  {
                    marginLeft: `${barStart * 100}%` as any,
                    width: `${Math.max(barWidth * 100, 8)}%` as any,
                    backgroundColor: tempColor,
                  },
                ]}
              />
            </View>
            <Text style={styles.tempMax}>{dayMax}°</Text>
          </View>
        );
      })}
    </GlassCard>
  );
}

function interpolateColor(t: number): string {
  const cold = [100, 180, 255];
  const warm = [255, 150, 50];
  const r = Math.round(cold[0] + (warm[0] - cold[0]) * t);
  const g = Math.round(cold[1] + (warm[1] - cold[1]) * t);
  const b = Math.round(cold[2] + (warm[2] - cold[2]) * t);
  return `rgb(${r},${g},${b})`;
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  title: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  rowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  dayLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    width: 38,
  },
  iconArea: {
    width: 36,
    alignItems: 'center',
    position: 'relative',
  },
  precipBadge: {
    marginTop: 1,
  },
  precipText: {
    color: '#93c5fd',
    fontSize: 10,
    fontWeight: '600',
  },
  tempMin: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 15,
    width: 32,
    textAlign: 'right',
  },
  barContainer: {
    flex: 1,
    height: 5,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  tempMax: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    width: 32,
    textAlign: 'left',
  },
});
