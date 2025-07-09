
import { salaahData as fallbackData } from '@/data/salaahData';

interface ApiPrayerData {
  Region: string;
  "Subha Sadiq": string;
  Fajr: string;
  Sunrise: string;
  Zawaal: string;
  Dhuhr: string;
  "Asr (S)": string;
  "Asr (H)": string;
  Sunset: string;
  "Maghrib / Iftaar": string;
  "Isha ": string; // Note: API returns "Isha " with trailing space
}

interface ProcessedPrayerData {
  [key: string]: {
    name: string;
    date: string;
    hijri: string;
    times: string[];
    upcoming: { name: string; time: string; countdown: string };
    sehri: { time: string; countdown: string };
    iftar: { time: string; countdown: string };
  };
}

const API_URL = 'https://script.google.com/macros/s/AKfycbwIDaLJnHFX1Z62Iq7Fp5A9EPw273jvRH60JeAkcaPdqQql3r4nDlqpBW8kjoDS4NSjmQ/exec';
const CACHE_KEY = 'zambia_prayer_times';
const LAST_UPDATE_KEY = 'prayer_times_last_update';

const prayerNames = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr (S)', 'Asr (H)', 'Maghrib', 'Isha'];

// Region name mapping from API to internal keys
const regionMapping: { [key: string]: string } = {
  'Lusaka': 'lusaka',
  'Ndola': 'ndola',
  'Livingstone': 'livingstone',
  'Kitwe': 'kitwe',
  'Chipata': 'chipata',
  'Kabwe': 'kabwe',
  'Solwezi': 'solwezi',
  'Choma': 'choma',
  'Kasama': 'kasama',
  'Mongu': 'mongu',
  'Mansa': 'mansa',
  'Mpika': 'mpika'
};

// Helper function to extract time from API datetime string
const extractTime = (dateTimeString: string): string => {
  try {
    const date = new Date(dateTimeString);
    const hours = date.getUTCHours().toString().padStart(2, '0');
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  } catch (error) {
    console.error('Error extracting time from:', dateTimeString, error);
    return '00:00';
  }
};

const getCurrentDate = (): string => {
  const now = new Date();
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return now.toLocaleDateString('en-US', options);
};

const getHijriDate = (): string => {
  // Use the current Islamic date for Zambia
  return "13 Muharram, 1446";
};

const calculateCountdown = (timeString: string): string => {
  const now = new Date();
  const [hours, minutes] = timeString.split(':').map(Number);
  const targetTime = new Date();
  targetTime.setHours(hours, minutes, 0, 0);
  
  if (targetTime <= now) {
    targetTime.setDate(targetTime.getDate() + 1);
  }
  
  const diff = targetTime.getTime() - now.getTime();
  const totalSeconds = Math.floor(diff / 1000);
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  
  return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const getUpcomingPrayer = (times: string[]): { name: string; time: string; countdown: string } => {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  for (let i = 0; i < times.length; i++) {
    if (!times[i]) continue; // Skip if time is undefined
    const [hours, minutes] = times[i].split(':').map(Number);
    const prayerTime = hours * 60 + minutes;
    
    if (prayerTime > currentTime) {
      return {
        name: prayerNames[i],
        time: times[i],
        countdown: calculateCountdown(times[i])
      };
    }
  }
  
  // If no prayer is upcoming today, return tomorrow's Fajr
  return {
    name: prayerNames[0],
    time: times[0] || '00:00',
    countdown: calculateCountdown(times[0] || '00:00')
  };
};

const processApiData = (apiData: ApiPrayerData[]): ProcessedPrayerData => {
  const processed: ProcessedPrayerData = {};
  const currentDate = getCurrentDate();
  const hijriDate = getHijriDate();
  
  console.log('Processing API data:', apiData);
  
  apiData.forEach((regionData) => {
    const regionKey = regionMapping[regionData.Region];
    if (!regionKey) {
      console.log('Region not found in mapping:', regionData.Region);
      return;
    }
    
    console.log('Processing region:', regionData.Region, 'Raw data:', regionData);
    
    const times = [
      extractTime(regionData.Fajr),
      extractTime(regionData.Sunrise),
      extractTime(regionData.Dhuhr),
      extractTime(regionData["Asr (S)"]),
      extractTime(regionData["Asr (H)"]),
      extractTime(regionData["Maghrib / Iftaar"]),
      extractTime(regionData["Isha "] || regionData["Isha"]) // Handle both with and without space
    ];
    
    console.log('Processed times for', regionData.Region, ':', times);
    
    const upcoming = getUpcomingPrayer(times);
    const sehriTime = extractTime(regionData["Subha Sadiq"]);
    const iftarTime = extractTime(regionData["Maghrib / Iftaar"]);
    
    processed[regionKey] = {
      name: regionData.Region,
      date: currentDate,
      hijri: hijriDate,
      times,
      upcoming,
      sehri: {
        time: sehriTime,
        countdown: calculateCountdown(sehriTime)
      },
      iftar: {
        time: iftarTime,
        countdown: calculateCountdown(iftarTime)
      }
    };
    
    console.log('Final processed data for', regionData.Region, ':', processed[regionKey]);
  });
  
  return processed;
};

const shouldUpdateData = (): boolean => {
  const lastUpdate = localStorage.getItem(LAST_UPDATE_KEY);
  if (!lastUpdate) return true;
  
  const lastUpdateDate = new Date(lastUpdate);
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(0, 0, 0, 0);
  
  return lastUpdateDate < midnight && now >= midnight;
};

export const fetchPrayerTimes = async (): Promise<ProcessedPrayerData> => {
  try {
    // Check if we need to update (once daily after midnight)
    if (!shouldUpdateData()) {
      const cachedData = localStorage.getItem(CACHE_KEY);
      if (cachedData) {
        console.log('Using cached prayer times data');
        return JSON.parse(cachedData);
      }
    }
    
    console.log('Fetching fresh prayer times data from API');
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const apiData: ApiPrayerData[] = await response.json();
    console.log('Raw API response:', apiData);
    
    const processedData = processApiData(apiData);
    console.log('Final processed data:', processedData);
    
    // Cache the data
    localStorage.setItem(CACHE_KEY, JSON.stringify(processedData));
    localStorage.setItem(LAST_UPDATE_KEY, new Date().toISOString());
    
    console.log('Prayer times data updated and cached');
    return processedData;
    
  } catch (error) {
    console.error('Error fetching prayer times:', error);
    
    // Try to use cached data as fallback
    const cachedData = localStorage.getItem(CACHE_KEY);
    if (cachedData) {
      console.log('Using cached data as fallback');
      return JSON.parse(cachedData);
    }
    
    // Final fallback to static data
    console.log('Using static fallback data');
    return fallbackData as ProcessedPrayerData;
  }
};

export const getCachedPrayerTimes = (): ProcessedPrayerData | null => {
  const cachedData = localStorage.getItem(CACHE_KEY);
  return cachedData ? JSON.parse(cachedData) : null;
};
