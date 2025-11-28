export interface TimeBlock {
  time: string; // Format: "HH:mm"
  label: string;
}

export interface DayData {
  date: string; // Format: "YYYY-MM-DD"
  blocks: TimeBlock[];
}

export interface ScheduleSettings {
  startHour: number; // 0-23
  endHour: number; // 0-23
}

const STORAGE_KEY = 'timer_tracker_data';
const SETTINGS_KEY = 'timer_tracker_settings';

export const loadDayData = (date: string): DayData => {
  const allData = getAllData();
  const existing = allData.find(d => d.date === date);
  
  if (existing) {
    return existing;
  }

  // Create empty day with 15-minute blocks based on schedule settings
  const settings = getScheduleSettings();
  const blocks: TimeBlock[] = [];
  
  for (let hour = settings.startHour; hour <= settings.endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 15) {
      // Don't add blocks beyond the end hour
      if (hour === settings.endHour && minute > 0) break;
      
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      blocks.push({ time, label: '' });
    }
  }

  return { date, blocks };
};

export const saveDayData = (dayData: DayData): void => {
  const allData = getAllData();
  const index = allData.findIndex(d => d.date === dayData.date);
  
  if (index >= 0) {
    allData[index] = dayData;
  } else {
    allData.push(dayData);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
};

export const getAllData = (): DayData[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const updateBlockLabel = (date: string, time: string, label: string): void => {
  const dayData = loadDayData(date);
  const block = dayData.blocks.find(b => b.time === time);
  
  if (block) {
    block.label = label;
    saveDayData(dayData);
  }
};

export const getScheduleSettings = (): ScheduleSettings => {
  const settings = localStorage.getItem(SETTINGS_KEY);
  if (settings) {
    return JSON.parse(settings);
  }
  // Default: 6am to 8pm
  return { startHour: 6, endHour: 20 };
};

export const saveScheduleSettings = (settings: ScheduleSettings): void => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};
