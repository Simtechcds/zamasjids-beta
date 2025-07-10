
import type { MasjidData } from '@/types/masjidTypes';

interface CacheData {
  data: MasjidData[] | null;
  timestamp: number | null;
}

const CACHE_KEY = 'zambia_masjid_data';
const CACHE_TIMESTAMP_KEY = 'zambia_masjid_data_timestamp';
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour for better performance

export const getCachedData = (): MasjidData[] | null => {
  try {
    const cachedDataStr = localStorage.getItem(CACHE_KEY);
    const timestampStr = localStorage.getItem(CACHE_TIMESTAMP_KEY);
    
    if (!cachedDataStr || !timestampStr) {
      console.log('No cached masjid data found');
      return null;
    }
    
    const timestamp = parseInt(timestampStr);
    const now = Date.now();
    
    if (now - timestamp < CACHE_DURATION) {
      const cachedData = JSON.parse(cachedDataStr);
      console.log('✅ Returning cached masjid data:', cachedData.length, 'masjids');
      return cachedData;
    } else {
      console.log('⏰ Cached masjid data expired, fetching fresh data');
      clearCache();
      return null;
    }
  } catch (error) {
    console.error('Error reading cached data:', error);
    clearCache();
    return null;
  }
};

export const setCachedData = (data: MasjidData[]): void => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    localStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());
    
    console.log(`💾 Cached ${data.length} masjids successfully`);
  } catch (error) {
    console.error('Error caching data:', error);
  }
};

export const clearCache = (): void => {
  try {
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(CACHE_TIMESTAMP_KEY);
    
    // Clear individual masjid entries
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith('masjid_')) {
        localStorage.removeItem(key);
      }
    });
    
    console.log('🧹 All masjid cache cleared');
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};
