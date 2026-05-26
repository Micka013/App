export interface WeatherInfo {
  label: string;
  iconName: string;
  gradientKey: GradientKey;
}

export type GradientKey =
  | 'clearDay'
  | 'clearNight'
  | 'cloudyDay'
  | 'cloudyNight'
  | 'rainyDay'
  | 'rainyNight'
  | 'snowDay'
  | 'snowNight'
  | 'stormDay'
  | 'stormNight'
  | 'fogDay'
  | 'fogNight';

const DAY_CODES: Record<number, { label: string; iconName: string; gradientKey: GradientKey }> = {
  0:  { label: 'Ciel dégagé',        iconName: 'weather-sunny',              gradientKey: 'clearDay' },
  1:  { label: 'Principalement dégagé', iconName: 'weather-partly-cloudy',   gradientKey: 'clearDay' },
  2:  { label: 'Partiellement nuageux', iconName: 'weather-partly-cloudy',   gradientKey: 'cloudyDay' },
  3:  { label: 'Couvert',             iconName: 'weather-cloudy',             gradientKey: 'cloudyDay' },
  45: { label: 'Brouillard',          iconName: 'weather-fog',                gradientKey: 'fogDay' },
  48: { label: 'Brouillard givrant',  iconName: 'weather-fog',                gradientKey: 'fogDay' },
  51: { label: 'Bruine légère',       iconName: 'weather-partly-rainy',       gradientKey: 'rainyDay' },
  53: { label: 'Bruine modérée',      iconName: 'weather-rainy',              gradientKey: 'rainyDay' },
  55: { label: 'Bruine forte',        iconName: 'weather-rainy',              gradientKey: 'rainyDay' },
  56: { label: 'Bruine verglaçante',  iconName: 'weather-snowy-rainy',        gradientKey: 'rainyDay' },
  57: { label: 'Bruine verglaçante forte', iconName: 'weather-snowy-rainy',   gradientKey: 'rainyDay' },
  61: { label: 'Pluie légère',        iconName: 'weather-rainy',              gradientKey: 'rainyDay' },
  63: { label: 'Pluie modérée',       iconName: 'weather-rainy',              gradientKey: 'rainyDay' },
  65: { label: 'Pluie forte',         iconName: 'weather-pouring',            gradientKey: 'rainyDay' },
  66: { label: 'Pluie verglaçante',   iconName: 'weather-snowy-rainy',        gradientKey: 'rainyDay' },
  67: { label: 'Pluie verglaçante forte', iconName: 'weather-snowy-rainy',    gradientKey: 'rainyDay' },
  71: { label: 'Neige légère',        iconName: 'weather-snowy',              gradientKey: 'snowDay' },
  73: { label: 'Neige modérée',       iconName: 'weather-snowy',              gradientKey: 'snowDay' },
  75: { label: 'Neige forte',         iconName: 'weather-snowy-heavy',        gradientKey: 'snowDay' },
  77: { label: 'Grains de neige',     iconName: 'weather-snowy',              gradientKey: 'snowDay' },
  80: { label: 'Averses légères',     iconName: 'weather-partly-rainy',       gradientKey: 'rainyDay' },
  81: { label: 'Averses modérées',    iconName: 'weather-rainy',              gradientKey: 'rainyDay' },
  82: { label: 'Violentes averses',   iconName: 'weather-pouring',            gradientKey: 'rainyDay' },
  85: { label: 'Averses de neige',    iconName: 'weather-snowy',              gradientKey: 'snowDay' },
  86: { label: 'Averses de neige forte', iconName: 'weather-snowy-heavy',     gradientKey: 'snowDay' },
  95: { label: 'Orage',               iconName: 'weather-lightning',          gradientKey: 'stormDay' },
  96: { label: 'Orage avec grêle',    iconName: 'weather-lightning-rainy',    gradientKey: 'stormDay' },
  99: { label: 'Orage avec grosse grêle', iconName: 'weather-lightning-rainy', gradientKey: 'stormDay' },
};

const NIGHT_CODES: Record<number, { label: string; iconName: string; gradientKey: GradientKey }> = {
  0:  { label: 'Ciel dégagé',        iconName: 'weather-night',              gradientKey: 'clearNight' },
  1:  { label: 'Principalement dégagé', iconName: 'weather-night-partly-cloudy', gradientKey: 'clearNight' },
  2:  { label: 'Partiellement nuageux', iconName: 'weather-night-partly-cloudy', gradientKey: 'cloudyNight' },
  3:  { label: 'Couvert',             iconName: 'weather-cloudy',             gradientKey: 'cloudyNight' },
  45: { label: 'Brouillard',          iconName: 'weather-fog',                gradientKey: 'fogNight' },
  48: { label: 'Brouillard givrant',  iconName: 'weather-fog',                gradientKey: 'fogNight' },
  51: { label: 'Bruine légère',       iconName: 'weather-partly-rainy',       gradientKey: 'rainyNight' },
  53: { label: 'Bruine modérée',      iconName: 'weather-rainy',              gradientKey: 'rainyNight' },
  55: { label: 'Bruine forte',        iconName: 'weather-rainy',              gradientKey: 'rainyNight' },
  61: { label: 'Pluie légère',        iconName: 'weather-rainy',              gradientKey: 'rainyNight' },
  63: { label: 'Pluie modérée',       iconName: 'weather-rainy',              gradientKey: 'rainyNight' },
  65: { label: 'Pluie forte',         iconName: 'weather-pouring',            gradientKey: 'rainyNight' },
  71: { label: 'Neige légère',        iconName: 'weather-snowy',              gradientKey: 'snowNight' },
  73: { label: 'Neige modérée',       iconName: 'weather-snowy',              gradientKey: 'snowNight' },
  75: { label: 'Neige forte',         iconName: 'weather-snowy-heavy',        gradientKey: 'snowNight' },
  80: { label: 'Averses légères',     iconName: 'weather-partly-rainy',       gradientKey: 'rainyNight' },
  81: { label: 'Averses modérées',    iconName: 'weather-rainy',              gradientKey: 'rainyNight' },
  82: { label: 'Violentes averses',   iconName: 'weather-pouring',            gradientKey: 'rainyNight' },
  95: { label: 'Orage',               iconName: 'weather-lightning',          gradientKey: 'stormNight' },
  96: { label: 'Orage avec grêle',    iconName: 'weather-lightning-rainy',    gradientKey: 'stormNight' },
  99: { label: 'Orage avec grosse grêle', iconName: 'weather-lightning-rainy', gradientKey: 'stormNight' },
};

export function getWeatherInfo(code: number, isDay: boolean): WeatherInfo {
  const map = isDay ? DAY_CODES : NIGHT_CODES;
  const info = map[code] ?? DAY_CODES[code] ?? {
    label: 'Inconnu',
    iconName: 'weather-cloudy',
    gradientKey: isDay ? 'cloudyDay' : 'cloudyNight',
  };
  return info as WeatherInfo;
}

export const GRADIENTS: Record<GradientKey, string[]> = {
  clearDay:    ['#0f5fc2', '#4a90d9', '#f0a500'],
  clearNight:  ['#0a0e27', '#141850', '#1c2763'],
  cloudyDay:   ['#3a5068', '#607d8b', '#90a4ae'],
  cloudyNight: ['#1a2030', '#2d3748', '#3d4a60'],
  rainyDay:    ['#1e3a5f', '#2d5a8b', '#4a7ab5'],
  rainyNight:  ['#0d1b2e', '#1a2d42', '#243650'],
  snowDay:     ['#6b9cc8', '#a8c8e8', '#daeaf5'],
  snowNight:   ['#1a2a3a', '#2a3f55', '#3a5470'],
  stormDay:    ['#1a1a2e', '#2d1b4e', '#3d2060'],
  stormNight:  ['#0a0a1a', '#150d25', '#1e1035'],
  fogDay:      ['#4a5568', '#718096', '#a0aec0'],
  fogNight:    ['#1a1f2e', '#2d3545', '#3d4a60'],
};
