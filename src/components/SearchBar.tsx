import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { GeocodingResult, LocationCoords } from '../types/weather';
import { searchCities } from '../services/weatherApi';

interface SearchBarProps {
  onSelectLocation: (location: LocationCoords) => void;
  onPressGPS: () => void;
}

export function SearchBar({ onSelectLocation, onPressGPS }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setIsSearching(true);
      const found = await searchCities(query);
      setResults(found);
      setIsSearching(false);
    }, 350);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  const handleSelect = (result: GeocodingResult) => {
    onSelectLocation({
      latitude: result.latitude,
      longitude: result.longitude,
      cityName: result.name,
      country: result.country,
      timezone: result.timezone,
    });
    setQuery('');
    setResults([]);
    setIsFocused(false);
  };

  const showDropdown = isFocused && (results.length > 0 || isSearching) && query.length > 0;

  return (
    <View style={styles.wrapper}>
      <View style={styles.bar}>
        <MaterialCommunityIcons name="magnify" size={20} color="rgba(255,255,255,0.6)" />
        <TextInput
          style={styles.input}
          placeholder="Rechercher une ville..."
          placeholderTextColor="rgba(255,255,255,0.45)"
          value={query}
          onChangeText={setQuery}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          returnKeyType="search"
          autoCorrect={false}
        />
        {query.length > 0 ? (
          <TouchableOpacity onPress={() => { setQuery(''); setResults([]); }}>
            <MaterialCommunityIcons name="close-circle" size={18} color="rgba(255,255,255,0.5)" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={onPressGPS}>
            <MaterialCommunityIcons name="crosshairs-gps" size={20} color="rgba(255,255,255,0.7)" />
          </TouchableOpacity>
        )}
      </View>

      {showDropdown && (
        <View style={styles.dropdown}>
          {isSearching ? (
            <ActivityIndicator size="small" color="rgba(255,255,255,0.7)" style={styles.loader} />
          ) : (
            <FlatList
              data={results}
              keyExtractor={item => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.resultItem} onPress={() => handleSelect(item)}>
                  <MaterialCommunityIcons name="map-marker-outline" size={16} color="rgba(255,255,255,0.6)" />
                  <View>
                    <Text style={styles.resultName}>{item.name}</Text>
                    <Text style={styles.resultSub}>
                      {[item.admin1, item.country].filter(Boolean).join(', ')}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
              scrollEnabled={false}
            />
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginBottom: 8,
    zIndex: 100,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    padding: 0,
  },
  dropdown: {
    backgroundColor: 'rgba(20,30,60,0.97)',
    borderRadius: 14,
    marginTop: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
  },
  loader: {
    padding: 16,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  resultName: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  resultSub: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    marginTop: 1,
  },
});
