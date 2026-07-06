export type DayLog = {
  date: string; // YYYY-MM-DD
  morningEnergy: number | null; // 1-5
  eveningEnergy: number | null; // 1-5
  hydrationTaps: number;
  hydrationTarget: number;
  plateCategories: {
    breakfast: string[];
    lunch: string[];
    dinner: string[];
  };
  sleepHours: number | null;
  screenTime: number | null;
};

const STORAGE_KEY_PREFIX = 'fuelup_log_';
const DEFAULT_HYDRATION_TARGET = 8;

export function getTodayDateString(): string {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  date.setMinutes(date.getMinutes() - offset);
  return date.toISOString().split('T')[0];
}

export function getDefaultDayLog(date: string): DayLog {
  return {
    date,
    morningEnergy: null,
    eveningEnergy: null,
    hydrationTaps: 0,
    hydrationTarget: DEFAULT_HYDRATION_TARGET,
    plateCategories: {
      breakfast: [],
      lunch: [],
      dinner: [],
    },
    sleepHours: null,
    screenTime: null,
  };
}

export function getDayLog(date: string): DayLog {
  if (typeof window === 'undefined') return getDefaultDayLog(date);
  
  const key = `${STORAGE_KEY_PREFIX}${date}`;
  const stored = localStorage.getItem(key);
  if (stored) {
    try {
      return JSON.parse(stored) as DayLog;
    } catch (e) {
      console.error('Failed to parse stored DayLog', e);
    }
  }
  return getDefaultDayLog(date);
}

export function updateDayLog(date: string, partial: Partial<DayLog>): DayLog {
  if (typeof window === 'undefined') return getDefaultDayLog(date);
  
  const current = getDayLog(date);
  const updated = { ...current, ...partial };
  
  const key = `${STORAGE_KEY_PREFIX}${date}`;
  localStorage.setItem(key, JSON.stringify(updated));
  
  // Dispatch custom event for cross-component reactivity
  window.dispatchEvent(new Event('fuelup-data-updated'));
  
  return updated;
}

export function getWeeklyLogs(endDate: string): DayLog[] {
  if (typeof window === 'undefined') return [];
  
  const logs: DayLog[] = [];
  const date = new Date(endDate);
  
  for (let i = 0; i < 7; i++) {
    const d = new Date(date);
    d.setDate(d.getDate() - i);
    const dateString = d.toISOString().split('T')[0];
    logs.push(getDayLog(dateString));
  }
  
  return logs.reverse();
}
