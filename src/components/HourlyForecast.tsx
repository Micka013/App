import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { WeatherResponse, HourlyForecastItem } from '../types/weather';
import { getWeatherInfo } from '../utils/weatherCodeMap';
import {
  formatHourLabel,
  getTodayHourlyIndices,
  getCurrentHourIndex,
} from '../utils/formatters';
import { GlassCard } from './GlassCard';

interface HourlyForecastProps {
  weather: WeatherResponse;
}

export function HourlyForecast({ weather }: HourlyForecastProps) {
  const { hourly } = weather;
  const isDay = weather.current.is_day === 1;
  const scrollRef = useRef<ScrollView>(null);

  const indices = getTodayHourlyIndices(hourly.time);
  const currentIndex = getCurrentHourIndex(hourly.time);

  const items: (HourlyForecastItem & { isNow: boolean })[] = indices.map(i => ({
    time: hourly.time[i],
    temperature: Math.round(hourly.temperature_2m[i]),
    weatherCode: hourly.weather_code[i],
    precipitationProbability: hourly.precipitation_probability[i] ?? 0,
    isNow: i === currentIndex,
  }));

  useEffect(() => {
    const nowIdx = items.findIndex(it => it.isNow);
    if (nowIdx > 0 && scrollRef.current) {
      setTimeout(() => {
        scrollRef.current?.scrollTo({ x: Math.max(0, nowIdx - 1) * 72, animated: true });
      }, 300);
    }
  }, []);

  return (
    <GlassCard style={styles.card} padding={0}>
      <Text style={styles.title}>Aujourd'hui</Text>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {items.map((item, idx) => {
          const info = getWeatherInfo(item.weatherCode, isDay);
          return (
            <View
              key={idx}
              style={[styles.item, item.isNow && styles.itemNow]}
            >
              <Text style={[styles.hour, item.isNow && styles.hourNow]}>
                {item.isNow ? 'Maint.' : formatHourLabel(item.time)}
              </Text>
              <MaterialCommunityIcons
                name={info.iconName as any}
                size={24}
                color={item.isNow ? '#fff' : 'rgba(255,255,255,0.85)'}
              />
              {item.precipitationProbability > 10 && (
                <View style={styles.precipRow}>
                  <MaterialCommunityIcons name="water" size={10} color="#93c5fd" />
                  <Text style={styles.precipText}>{item.precipitationProbability}%</Text>
                </View>
              )}
              <Text style={[styles.temp, item.isNow && styles.tempNow]}>
                {item.temperature}°
              </Text>
            </View>
          );
        })}
      </ScrollView>
    </GlassCard>
  );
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
    paddingBottom: 4,
  },
  list: {
    paddingHorizontal: 8,
    paddingBottom: 14,
    gap: 4,
  },
  item: {
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 14,
    minWidth: 64,
    gap: 5,
  },
  itemNow: {
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  hour: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 13,
    fontWeight: '500',
  },
  hourNow: {
    color: '#fff',
    fontWeight: '700',
  },
  temp: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    fontWeight: '600',
  },
  tempNow: {
    color: '#fff',
  },
  precipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  precipText: {
    color: '#93c5fd',
    fontSize: 10,
    fontWeight: '600',
  },
});
