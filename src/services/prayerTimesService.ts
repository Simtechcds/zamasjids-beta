
import { salaahData as fallbackData } from '@/data/salaahData';

interface ApiPrayerData {
  Region: string;
  "Suhoor Ends": string;
  Fajr: string;
  Sunrise: string;
  Zawaal: string;
  Dhuhr: string;
  "Asr (S)": string;
  "Asr (H)": string;
  Sunset: string;
  "Maghrib / Iftaar": string;
  "Isha ": string;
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

// Correct prayer times data as provided by the user
const correctPrayerTimes: { [key: string]: ApiPrayerData } = {
  'Lusaka': {
    Region: 'Lusaka',
    'Suhoor Ends': '05:18',
    Fajr: '05:18',
    Sunrise: '06:34',
    Zawaal: '12:09',
    Dhuhr: '12:12',
    'Asr (S)': '15:26',
    'Asr (H)': '16:14',
    Sunset: '17:50',
    'Maghrib / Iftaar': '17:52',
    'Isha ': '19:06'
  },
  'Ndola': {
    Region: 'Ndola',
    'Suhoor Ends': '05:13',
    Fajr: '05:13',
    Sunrise: '06:29',
    Zawaal: '12:08',
    Dhuhr: '12:11',
    'Asr (S)': '15:27',
    'Asr (H)': '16:16',
    Sunset: '17:53',
    'Maghrib / Iftaar': '17:55',
    'Isha ': '19:08'
  },
  'Kitwe': {
    Region: 'Kitwe',
    'Suhoor Ends': '05:15',
    Fajr: '05:15',
    Sunrise: '06:30',
    Zawaal: '12:09',
    Dhuhr: '12:12',
    'Asr (S)': '15:29',
    'Asr (H)': '16:18',
    Sunset: '17:55',
    'Maghrib / Iftaar': '17:57',
    'Isha ': '19:10'
  },
  'Livingstone': {
    Region: 'Livingstone',
    'Suhoor Ends': '05:31',
    Fajr: '05:31',
    Sunrise: '06:48',
    Zawaal: '12:19',
    Dhuhr: '12:22',
    'Asr (S)': '15:32',
    'Asr (H)': '16:19',
    Sunset: '17:55',
    'Maghrib / Iftaar': '17:57',
    'Isha ': '19:12'
  },
  'Chipata': {
    Region: 'Chipata',
    'Suhoor Ends': '04:58',
    Fajr: '04:58',
    Sunrise: '06:14',
    Zawaal: '11:52',
    Dhuhr: '11:55',
    'Asr (S)': '15:10',
    'Asr (H)': '15:59',
    Sunset: '17:35',
    'Maghrib / Iftaar': '17:37',
    'Isha ': '18:51'
  },
  'Kabwe': {
    Region: 'Kabwe',
    'Suhoor Ends': '05:16',
    Fajr: '05:16',
    Sunrise: '06:32',
    Zawaal: '12:08',
    Dhuhr: '12:11',
    'Asr (S)': '15:26',
    'Asr (H)': '16:15',
    Sunset: '17:51',
    'Maghrib / Iftaar': '17:53',
    'Isha ': '19:07'
  },
  'Solwezi': {
    Region: 'Solwezi',
    'Suhoor Ends': '05:21',
    Fajr: '05:21',
    Sunrise: '06:36',
    Zawaal: '12:17',
    Dhuhr: '12:20',
    'Asr (S)': '15:37',
    'Asr (H)': '16:26',
    Sunset: '18:03',
    'Maghrib / Iftaar': '18:05',
    'Isha ': '19:18'
  },
  'Choma': {
    Region: 'Choma',
    'Suhoor Ends': '05:25',
    Fajr: '05:25',
    Sunrise: '06:42',
    Zawaal: '12:14',
    Dhuhr: '12:17',
    'Asr (S)': '15:29',
    'Asr (H)': '16:17',
    Sunset: '17:53',
    'Maghrib / Iftaar': '17:55',
    'Isha ': '19:09'
  },
  'Kasama': {
    Region: 'Kasama',
    'Suhoor Ends': '04:59',
    Fajr: '04:59',
    Sunrise: '06:14',
    Zawaal: '11:58',
    Dhuhr: '12:01',
    'Asr (S)': '15:19',
    'Asr (H)': '16:10',
    Sunset: '17:47',
    'Maghrib / Iftaar': '17:49',
    'Isha ': '19:02'
  },
  'Mongu': {
    Region: 'Mongu',
    'Suhoor Ends': '05:39',
    Fajr: '05:39',
    Sunrise: '06:55',
    Zawaal: '12:30',
    Dhuhr: '12:33',
    'Asr (S)': '15:46',
    'Asr (H)': '16:35',
    Sunset: '18:11',
    'Maghrib / Iftaar': '18:13',
    'Isha ': '19:27'
  },
  'Mansa': {
    Region: 'Mansa',
    'Suhoor Ends': '05:10',
    Fajr: '05:10',
    Sunrise: '06:25',
    Zawaal: '12:07',
    Dhuhr: '12:10',
    'Asr (S)': '15:28',
    'Asr (H)': '16:18',
    Sunset: '17:55',
    'Maghrib / Iftaar': '17:57',
    'Isha ': '19:10'
  },
  'Mpika': {
    Region: 'Mpika',
    'Suhoor Ends': '05:00',
    Fajr: '05:00',
    Sunrise: '06:16',
    Zawaal: '11:56',
    Dhuhr: '11:59',
    'Asr (S)': '15:17',
    'Asr (H)': '16:07',
    Sunset: '17:43',
    'Maghrib / Iftaar': '17:45',
    'Isha ': '18:59'
  },
  'Katete': {
    Region: 'Katete',
    'Suhoor Ends': '04:55',
    Fajr: '04:55',
    Sunrise: '06:11',
    Zawaal: '11:50',
    Dhuhr: '11:53',
    'Asr (S)': '15:08',
    'Asr (H)': '15:57',
    Sunset: '17:33',
    'Maghrib / Iftaar': '17:35',
    'Isha ': '18:49'
  }
};

const API_URL = 'https://script.google.com/macros/s/AKfycbzYGpEHwGihYDvPcMixwfYkAYekpzHW1mvLjqeHWybrpy1-TrqVOHtfgN5o7Gkqx_xvZg/exec';
const CACHE_KEY = 'zambia_prayer_times';
const CACHE_DATE_KEY = 'prayer_times_cache_date';

const prayerNames = ['Fajr', 'Sunrise', 'Zawal', 'Dhuhr', 'Asr (S)', 'Asr (H)', 'Sunset', 'Maghrib', 'Isha'];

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
  'Mpika': 'mpika',
  'Katete': 'katete'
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
  try {
    const now = new Date();
    const hijriFormatter = new Intl.DateTimeFormat('en-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    return hijriFormatter.format(now);
  } catch {
    return "Muharram, 1446";
  }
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
    if (!times[i]) continue;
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
  
  console.log('🔄 Processing live API data:', apiData);
  
  apiData.forEach((regionData) => {
    const regionKey = regionMapping[regionData.Region];
    if (!regionKey) return;
    
    const times = [
      regionData.Fajr,
      regionData.Sunrise,
      regionData.Zawaal,
      regionData.Dhuhr,
      regionData["Asr (S)"],
      regionData["Asr (H)"],
      regionData.Sunset,
      regionData["Maghrib / Iftaar"],
      regionData["Isha "] || regionData["Isha"]
    ];
    
    const upcoming = getUpcomingPrayer(times);
    const sehriTime = regionData["Suhoor Ends"];
    const iftarTime = regionData["Maghrib / Iftaar"];
    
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
  });
  
  return processed;
};

const processCorrectData = (): ProcessedPrayerData => {
  const processed: ProcessedPrayerData = {};
  const currentDate = getCurrentDate();
  const hijriDate = getHijriDate();
  
  Object.values(correctPrayerTimes).forEach((regionData) => {
    const regionKey = regionMapping[regionData.Region];
    if (!regionKey) return;
    
    const times = [
      regionData.Fajr,
      regionData.Sunrise,
      regionData.Zawaal,
      regionData.Dhuhr,
      regionData["Asr (S)"],
      regionData["Asr (H)"],
      regionData.Sunset,
      regionData["Maghrib / Iftaar"],
      regionData["Isha "] || regionData["Isha"]
    ];
    
    const upcoming = getUpcomingPrayer(times);
    const sehriTime = regionData["Suhoor Ends"];
    const iftarTime = regionData["Maghrib / Iftaar"];
    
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
  });
  
  return processed;
};

// Check if cache is from today
const isCacheFromToday = (): boolean => {
  const cacheDate = localStorage.getItem(CACHE_DATE_KEY);
  if (!cacheDate) return false;
  
  const today = new Date().toDateString();
  return cacheDate === today;
};

// Get today's cached data (only if from same day)
export const getTodayCachedData = (): ProcessedPrayerData | null => {
  if (!isCacheFromToday()) {
    console.log('📅 Cache is from different day - needs fresh data');
    return null;
  }
  
  const cachedData = localStorage.getItem(CACHE_KEY);
  if (cachedData) {
    console.log('✅ Using today\'s cached data');
    return JSON.parse(cachedData);
  }
  return null;
};

// Save data with today's date
const saveTodayCache = (data: ProcessedPrayerData): void => {
  const today = new Date().toDateString();
  localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  localStorage.setItem(CACHE_DATE_KEY, today);
  console.log('💾 Cached prayer times for today:', today);
};

// Main fetch function - checks cache first, only fetches if new day
export const fetchPrayerTimes = async (): Promise<ProcessedPrayerData> => {
  // First check if we have today's data cached
  const todayCache = getTodayCachedData();
  if (todayCache) {
    console.log('🚀 Using cached data from today - no API call needed');
    return todayCache;
  }
  
  console.log('🔄 New day detected - fetching fresh prayer times...');
  
  try {
    const response = await fetch(API_URL);
    if (response.ok) {
      const apiData = await response.json();
      console.log('✅ Live API data received:', apiData);
      
      if (Array.isArray(apiData) && apiData.length > 0) {
        const processedApiData = processApiData(apiData);
        saveTodayCache(processedApiData);
        console.log('✅ Fresh prayer times loaded and cached for today');
        return processedApiData;
      }
    }
    throw new Error('Invalid API response');
  } catch (error) {
    console.error('❌ API fetch failed:', error);
    
    // Use static fallback data with current dates
    console.log('🔄 Using static fallback data');
    const fallbackProcessed = processCorrectData();
    saveTodayCache(fallbackProcessed);
    return fallbackProcessed;
  }
};

// Generate fresh data with current dates (for initial display)
export const generateFreshDisplayData = (): ProcessedPrayerData => {
  // Check if we have today's cache
  const todayCache = getTodayCachedData();
  if (todayCache) {
    // Update dates to current in cached data
    const currentDate = getCurrentDate();
    const hijriDate = getHijriDate();
    const updated = { ...todayCache };
    Object.keys(updated).forEach(key => {
      updated[key] = {
        ...updated[key],
        date: currentDate,
        hijri: hijriDate
      };
    });
    return updated;
  }
  
  // Generate fresh from static data with current dates
  return processCorrectData();
};

// Calculate ms until midnight
export const getMsUntilMidnight = (): number => {
  const now = new Date();
  const midnight = new Date();
  midnight.setDate(midnight.getDate() + 1);
  midnight.setHours(0, 0, 0, 0);
  return midnight.getTime() - now.getTime();
};

export const getCachedPrayerTimes = (): ProcessedPrayerData | null => {
  return getTodayCachedData();
};

export const setSessionCachedPrayerTimes = (data: ProcessedPrayerData): void => {
  // No longer needed - using daily cache only
};
