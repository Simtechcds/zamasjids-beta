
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
const LAST_UPDATE_KEY = 'prayer_times_last_update';

// Updated prayer names to include Zawal and Sunset in the sequence
const prayerNames = ['Fajr', 'Sunrise', 'Zawal', 'Dhuhr', 'Asr (S)', 'Asr (H)', 'Sunset', 'Maghrib', 'Isha'];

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
  
  console.log('🔄 Processing live API data:', apiData);
  
  apiData.forEach((regionData) => {
    const regionKey = regionMapping[regionData.Region];
    if (!regionKey) {
      console.log('⚠️ Region not found in mapping:', regionData.Region);
      return;
    }
    
    console.log('✅ Processing live data for region:', regionData.Region);
    
    // Map the times correctly from API data including Zawal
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
  
  console.log('Processing correct prayer times data');
  
  Object.values(correctPrayerTimes).forEach((regionData) => {
    const regionKey = regionMapping[regionData.Region];
    if (!regionKey) {
      console.log('Region not found in mapping:', regionData.Region);
      return;
    }
    
    console.log('Processing region:', regionData.Region, 'Raw data:', regionData);
    
    // Map the times correctly from the correct data structure including Zawal and Sunset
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
    
    console.log('Processed times for', regionData.Region, ':', times);
    
    const upcoming = getUpcomingPrayer(times);
    const sehriTime = regionData["Suhoor Ends"]; // Use Suhoor Ends instead of Fajr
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
    // First check session cache for instant loading during navigation
    const sessionCached = getCachedPrayerTimes();
    if (sessionCached) {
      console.log('🚀 Using cached prayer times for instant loading');
      // Still fetch fresh data in background but return cached immediately
      setTimeout(() => fetchFreshData(), 100);
      return sessionCached;
    }
    
    return await fetchFreshData();
    
  } catch (error) {
    console.error('💥 Error in fetchPrayerTimes:', error);
    
    // Try to use cached data as fallback
    const cachedData = localStorage.getItem(CACHE_KEY);
    if (cachedData) {
      console.log('🔄 Using cached data as fallback');
      return JSON.parse(cachedData);
    }
    
    // Final fallback to static data
    console.log('🔄 Using final fallback data');
    return fallbackData as ProcessedPrayerData;
  }
};

const fetchFreshData = async (): Promise<ProcessedPrayerData> => {
  console.log('🔄 Fetching LIVE prayer times from API...');
  
  // Try to fetch live data from API
  try {
    const response = await fetch(API_URL);
    if (response.ok) {
      const apiData = await response.json();
      console.log('✅ Live API data received:', apiData);
      
      if (Array.isArray(apiData) && apiData.length > 0) {
        const processedApiData = processApiData(apiData);
        
        // Cache the live data
        localStorage.setItem(CACHE_KEY, JSON.stringify(processedApiData));
        localStorage.setItem(LAST_UPDATE_KEY, new Date().toISOString());
        setSessionCachedPrayerTimes(processedApiData);
        
        console.log('✅ Live prayer times data updated and cached');
        return processedApiData;
      }
    }
  } catch (apiError) {
    console.warn('⚠️ API fetch failed, using static data:', apiError);
  }
  
  // Fallback to static data
  console.log('📊 Using static prayer times data');
  const processedData = processCorrectData();
  
  // Cache the static data
  localStorage.setItem(CACHE_KEY, JSON.stringify(processedData));
  localStorage.setItem(LAST_UPDATE_KEY, new Date().toISOString());
  setSessionCachedPrayerTimes(processedData);
  
  console.log('✅ Static prayer times data updated and cached');
  return processedData;
};

export const getCachedPrayerTimes = (): ProcessedPrayerData | null => {
  // First try session cache for instant navigation
  const sessionCached = sessionStorage.getItem('prayer_times_session');
  if (sessionCached) {
    try {
      const sessionData = JSON.parse(sessionCached);
      const sessionTimestamp = sessionStorage.getItem('prayer_times_session_timestamp');
      if (sessionTimestamp) {
        const cacheAge = Date.now() - parseInt(sessionTimestamp);
        if (cacheAge < 30 * 60 * 1000) { // 30 minutes
          console.log('🚀 Using session cached prayer times for instant loading');
          return sessionData;
        }
      }
    } catch (error) {
      console.error('Error reading session cached prayer times:', error);
    }
  }
  
  // Fallback to localStorage cache
  const cachedData = localStorage.getItem(CACHE_KEY);
  return cachedData ? JSON.parse(cachedData) : null;
};

export const setSessionCachedPrayerTimes = (data: ProcessedPrayerData): void => {
  try {
    sessionStorage.setItem('prayer_times_session', JSON.stringify(data));
    sessionStorage.setItem('prayer_times_session_timestamp', Date.now().toString());
    console.log('🚀 Prayer times cached for instant navigation');
  } catch (error) {
    console.error('Error session caching prayer times:', error);
  }
};
