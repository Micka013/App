import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Svg, { Path, Circle, Line } from 'react-native-svg';
import { WeatherResponse } from '../types/weather';
import { formatSunTime } from '../utils/formatters';
import { GlassCard } from './GlassCard';

interface SunriseSunsetProps {
  weather: WeatherResponse;
}

export function SunriseSunset({ weather }: SunriseSunsetProps) {
  const sunrise = weather.daily.sunrise[0];
  const sunset = weather.daily.sunset[0];

  const sunriseTime = formatSunTime(sunrise);
  const sunsetTime = formatSunTime(sunset);

  const sunriseMs = new Date(sunrise).getTime();
  const sunsetMs = new Date(sunset).getTime();
  const nowMs = Date.now();
  const totalDay = sunsetMs - sunriseMs;
  const elapsed = Math.max(0, Math.min(1, (nowMs - sunriseMs) / totalDay));

  const dayDurationMs = sunsetMs - sunriseMs;
  const hours = Math.floor(dayDurationMs / 3600000);
  const minutes = Math.floor((dayDurationMs % 3600000) / 60000);
  const daylightLabel = `${hours}h ${minutes}min`;

  const W = 200;
  const H = 80;
  const cx = W / 2;
  const cy = H + 10;
  const r = H + 10;

  const startAngle = Math.PI;
  const endAngle = 0;
  const sunAngle = startAngle + elapsed * (endAngle - startAngle);

  const arcPath = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;

  const sunX = cx + r * Math.cos(sunAngle);
  const sunY = cy + r * Math.sin(sunAngle);

  return (
    <GlassCard style={styles.card} padding={16}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="white-balance-sunny" size={16} color="rgba(255,255,255,0.55)" />
        <Text style={styles.title}>Lever & Coucher</Text>
      </View>

      <View style={styles.arcContainer}>
        <Svg width={W} height={H + 20}>
          <Path
            d={arcPath}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth={2}
            fill="none"
            strokeDasharray="6 4"
          />
          <Path
            d={arcPath}
            stroke="rgba(255, 200, 80, 0.7)"
            strokeWidth={2.5}
            fill="none"
            strokeLinecap="round"
          />
          <Circle cx={sunX} cy={sunY} r={7} fill="#fbbf24" opacity={0.95} />
          <Circle cx={sunX} cy={sunY} r={10} fill="rgba(251,191,36,0.25)" />
        </Svg>
      </View>

      <View style={styles.row}>
        <View style={styles.item}>
          <MaterialCommunityIcons name="weather-sunset-up" size={22} color="#fbbf24" />
          <Text style={styles.timeLabel}>Lever</Text>
          <Text style={styles.time}>{sunriseTime}</Text>
        </View>
        <View style={styles.middle}>
          <MaterialCommunityIcons name="clock-outline" size={14} color="rgba(255,255,255,0.45)" />
          <Text style={styles.daylightLabel}>{daylightLabel}</Text>
          <Text style={styles.daylightSub}>de clarté</Text>
        </View>
        <View style={styles.item}>
          <MaterialCommunityIcons name="weather-sunset-down" size={22} color="#f97316" />
          <Text style={styles.timeLabel}>Coucher</Text>
          <Text style={styles.time}>{sunsetTime}</Text>
        </View>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 8,
  },
  title: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  arcContainer: {
    alignItems: 'center',
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  item: {
    alignItems: 'center',
    gap: 2,
  },
  timeLabel: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 11,
    fontWeight: '500',
  },
  time: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  middle: {
    alignItems: 'center',
    gap: 2,
  },
  daylightLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 15,
    fontWeight: '600',
  },
  daylightSub: {
    color: 'rgba(255,255,255,0.45)',
    fontSize: 11,
  },
});
