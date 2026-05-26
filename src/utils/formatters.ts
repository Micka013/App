const DAYS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];

export function formatHourLabel(isoString: string): string {
  const date = new Date(isoString);
  const hours = date.getHours();
  if (hours === 0) return '00h';
  return `${hours}h`;
}

export function formatDayLabel(isoDateString: string): string {
  const today = new Date();
  const date = new Date(isoDateString + 'T00:00:00');
  if (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  ) {
    return "Auj.";
  }
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  if (
    date.getDate() === tomorrow.getDate() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getFullYear() === tomorrow.getFullYear()
  ) {
    return "Dem.";
  }
  return DAYS[date.getDay()];
}

export function formatFullDate(): string {
  const now = new Date();
  return `${DAYS[now.getDay()]} ${now.getDate()} ${MONTHS[now.getMonth()]}`;
}

export function formatSunTime(isoString: string): string {
  const date = new Date(isoString);
  const h = date.getHours().toString().padStart(2, '0');
  const m = date.getMinutes().toString().padStart(2, '0');
  return `${h}:${m}`;
}

export function formatVisibility(metres: number): string {
  if (metres >= 1000) {
    return `${(metres / 1000).toFixed(0)} km`;
  }
  return `${metres} m`;
}

export function formatPressure(hpa: number): string {
  return `${Math.round(hpa)} hPa`;
}

export function degreesToCompass(degrees: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];
  return dirs[Math.round(degrees / 45) % 8];
}

export function uvLabel(uv: number): string {
  if (uv <= 2) return 'Faible';
  if (uv <= 5) return 'Modéré';
  if (uv <= 7) return 'Élevé';
  if (uv <= 10) return 'Très élevé';
  return 'Extrême';
}

export function uvColor(uv: number): string {
  if (uv <= 2) return '#4ade80';
  if (uv <= 5) return '#facc15';
  if (uv <= 7) return '#fb923c';
  if (uv <= 10) return '#f87171';
  return '#c084fc';
}

export function getCurrentHourIndex(hourlyTimes: string[]): number {
  const now = new Date();
  const nowHour = now.getHours();
  const todayStr = now.toISOString().split('T')[0];
  for (let i = 0; i < hourlyTimes.length; i++) {
    const t = hourlyTimes[i];
    if (t.startsWith(todayStr)) {
      const h = new Date(t).getHours();
      if (h === nowHour) return i;
    }
  }
  return 0;
}

export function getTodayHourlyIndices(hourlyTimes: string[]): number[] {
  const today = new Date().toISOString().split('T')[0];
  const indices: number[] = [];
  for (let i = 0; i < hourlyTimes.length; i++) {
    if (hourlyTimes[i].startsWith(today)) {
      indices.push(i);
    }
  }
  return indices;
}
