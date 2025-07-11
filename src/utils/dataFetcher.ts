
import type { MasjidData, MasjidJsonData } from '@/types/masjidTypes';

const API_URL = 'https://script.google.com/macros/s/AKfycbyj7lbTHw9WuNdiEpk8kWOD_6dMbNdMSyluMo-40flaPe86xyj6uCCOjwTk5d6XTWGh/exec';
const CACHE_KEY = 'masjid_data_cache';
const CACHE_TIMESTAMP_KEY = 'masjid_data_timestamp';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

const validatePrayerTime = (time: string): string => {
  if (!time || time === '00:00' || time === '' || time === 'undefined') {
    return '06:00';
  }
  
  const [hours, minutes] = time.split(':').map(Number);
  
  if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return '06:00';
  }
  
  return time;
};

const correctPrayerTimes = (masjid: MasjidData): MasjidData => {
  const fajr = validatePrayerTime(masjid.Fajr);
  const dhuhr = validatePrayerTime(masjid.Dhuhr);
  const asr = validatePrayerTime(masjid.Asr);
  const esha = validatePrayerTime(masjid.Esha);
  
  return {
    ...masjid,
    Fajr: fajr,
    Dhuhr: dhuhr,
    Asr: asr,
    Esha: esha
  };
};

const getCachedData = (): MasjidData[] | null => {
  try {
    const cachedData = localStorage.getItem(CACHE_KEY);
    const timestamp = localStorage.getItem(CACHE_TIMESTAMP_KEY);
    
    if (!cachedData || !timestamp) {
      console.log('📦 No cached masjid data found');
      return null;
    }
    
    const cacheAge = Date.now() - parseInt(timestamp);
    if (cacheAge > CACHE_DURATION) {
      console.log('📦 Cached masjid data expired, needs refresh');
      localStorage.removeItem(CACHE_KEY);
      localStorage.removeItem(CACHE_TIMESTAMP_KEY);
      return null;
    }
    
    const parsedData = JSON.parse(cachedData);
    console.log(`📦 Using cached masjid data (${parsedData.length} masjids)`);
    return parsedData;
  } catch (error) {
    console.error('❌ Error reading cached data:', error);
    return null;
  }
};

const setCachedData = (data: MasjidData[]): void => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    localStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());
    console.log(`💾 Cached ${data.length} masjids for offline use`);
  } catch (error) {
    console.error('❌ Error caching data:', error);
  }
};

export const fetchMasjidDataFromAPI = async (): Promise<MasjidData[]> => {
  try {
    console.log('🔄 Fetching fresh masjid data from API...');
    
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      cache: 'no-store'
    });
    
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }
    
    const data = await response.json();
    console.log('📊 Raw API response:', data);
    
    if (!data.zmJSON || !Array.isArray(data.zmJSON)) {
      throw new Error('Invalid API response structure - missing zmJSON array');
    }
    
    const rawMasjids = data.zmJSON;
    console.log(`📊 Processing ${rawMasjids.length} masjids from API`);
    
    if (rawMasjids.length === 0) {
      throw new Error('No masjid data received from API');
    }
    
    // Filter out empty or invalid entries before processing
    const validMasjids = rawMasjids.filter((masjid: any) => {
      const masjidName = masjid["Masjid Name"];
      const isValid = masjidName && 
                     masjidName.toString().trim() !== '' && 
                     masjidName.toString().toLowerCase() !== 'unknown' &&
                     masjidName.toString().toLowerCase() !== 'n/a';
      
      if (!isValid) {
        console.log('Filtering out invalid masjid from API:', masjid);
      }
      
      return isValid;
    });
    
    console.log(`📊 Valid masjids after filtering: ${validMasjids.length}`);
    
    const processedMasjids = validMasjids.map(correctPrayerTimes);
    console.log(`✅ Successfully processed ${processedMasjids.length} masjids from API`);
    
    // Cache the processed data
    setCachedData(processedMasjids);
    
    return processedMasjids;
  } catch (error) {
    console.error('❌ Error fetching from API:', error);
    throw error;
  }
};

export const fetchAllMasjidData = async (): Promise<MasjidData[]> => {
  console.log('🚀 Starting masjid data fetch process...');
  
  // First, try to get cached data
  const cachedData = getCachedData();
  if (cachedData && cachedData.length > 0) {
    console.log('✅ Using cached masjid data - no API call needed');
    return cachedData;
  }
  
  // If no valid cache, fetch from API
  try {
    const freshData = await fetchMasjidDataFromAPI();
    return freshData;
  } catch (error) {
    console.error('❌ Failed to fetch from API:', error);
    
    // Try to use expired cache as last resort
    const expiredCache = localStorage.getItem(CACHE_KEY);
    if (expiredCache) {
      try {
        const parsedCache = JSON.parse(expiredCache);
        console.log('⚠️ Using expired cache as fallback');
        return parsedCache;
      } catch (parseError) {
        console.error('❌ Failed to parse expired cache:', parseError);
      }
    }
    
    throw new Error('No masjid data available - API failed and no cache found');
  }
};

// Legacy function for backward compatibility
export const fetchJsonData = async (url: string): Promise<MasjidData[]> => {
  console.log(`⚠️ Legacy fetchJsonData called with ${url} - redirecting to API`);
  return fetchAllMasjidData();
};
