import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function LoadingScreen() {
  const pulse = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.8, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.4, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <LinearGradient colors={['#1a6bca', '#4a90d9']} style={styles.container}>
      <Animated.View style={[styles.block, styles.city, { opacity: pulse }]} />
      <Animated.View style={[styles.block, styles.temp, { opacity: pulse }]} />
      <Animated.View style={[styles.block, styles.condition, { opacity: pulse }]} />
      <View style={styles.row}>
        <Animated.View style={[styles.block, styles.card, { opacity: pulse }]} />
        <Animated.View style={[styles.block, styles.card, { opacity: pulse }]} />
        <Animated.View style={[styles.block, styles.card, { opacity: pulse }]} />
      </View>
      <Animated.View style={[styles.block, styles.wide, { opacity: pulse }]} />
      <Animated.View style={[styles.block, styles.wide, { opacity: pulse }]} />
    </LinearGradient>
  );
}

const SKEL = 'rgba(255,255,255,0.2)';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 100,
    paddingHorizontal: 20,
    gap: 16,
  },
  block: {
    backgroundColor: SKEL,
    borderRadius: 12,
  },
  city:       { width: 180, height: 24 },
  temp:       { width: 120, height: 80 },
  condition:  { width: 140, height: 20 },
  row: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  card:  { flex: 1, height: 70 },
  wide:  { width: '100%', height: 100 },
});
