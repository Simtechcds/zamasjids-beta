
import type { MasjidData, MasjidJsonData } from '@/types/masjidTypes';

const API_URL = 'https://script.google.com/macros/s/AKfycbzHADXziTP-IILpzOjLotFIUGO2ItZBdK2GMgmLylfIfwXmLxOtpaXvd3gwuKCS_vkC/exec';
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
  return {
    ...masjid,
    Fajr: validatePrayerTime(masjid.Fajr),
    Dhuhr: validatePrayerTime(masjid.Dhuhr),
    Asr: validatePrayerTime(masjid.Asr),
    Esha: validatePrayerTime(masjid.Esha)
  };
};

const getCachedData = (): { data: MasjidData[] | null; isExpired: boolean } => {
  try {
    const cachedData = localStorage.getItem(CACHE_KEY);
    const timestamp = localStorage.getItem(CACHE_TIMESTAMP_KEY);
    
    if (!cachedData || !timestamp) {
      console.log('📦 No cached masjid data found');
      return { data: null, isExpired: true };
    }
    
    const cacheAge = Date.now() - parseInt(timestamp);
    const isExpired = cacheAge > CACHE_DURATION;
    const parsedData = JSON.parse(cachedData);
    
    if (isExpired) {
      console.log('📦 Cached masjid data expired, will try to refresh');
    } else {
      console.log(`📦 Using fresh cached data (${parsedData.length} masjids)`);
    }
    
    return { data: parsedData, isExpired };
  } catch (error) {
    console.error('❌ Error reading cached data:', error);
    return { data: null, isExpired: true };
  }
};

const setCachedData = (data: MasjidData[]): void => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    localStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());
    console.log(`💾 Cached ${data.length} masjids for 24h offline use`);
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
    console.log('📊 Raw API response received:', data.length, 'entries');
    
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('Invalid API response - expected non-empty array');
    }
    
    // Filter out empty or invalid entries before processing
    const validMasjids = data.filter((masjid: any) => {
      const masjidName = masjid["Masjid Name"];
      return masjidName && 
             masjidName.toString().trim() !== '' && 
             masjidName.toString().toLowerCase() !== 'unknown' &&
             masjidName.toString().toLowerCase() !== 'n/a';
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
  
  // Get cached data and check if expired
  const { data: cachedData, isExpired } = getCachedData();
  
  // If we have fresh cache, use it immediately
  if (cachedData && !isExpired) {
    console.log('✅ Using fresh cached data - no API call needed');
    return cachedData;
  }
  
  // Try to fetch fresh data from API
  try {
    const freshData = await fetchMasjidDataFromAPI();
    return freshData;
  } catch (error) {
    console.error('❌ API fetch failed:', error);
    
    // Use expired cache as fallback if available
    if (cachedData) {
      console.log('⚠️ Using expired cache as fallback due to API failure');
      return cachedData;
    }
    
    throw new Error('No masjid data available - API failed and no cache found');
  }
};

// Remove legacy function - no longer needed
export const fetchJsonData = fetchAllMasjidData;
