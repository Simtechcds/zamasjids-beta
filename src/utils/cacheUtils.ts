
import type { MasjidData } from '@/types/masjidTypes';

interface CacheData {
  data: MasjidData[] | null;
  timestamp: number | null;
}

const CACHE_KEY = 'zambia_masjid_data';
const CACHE_TIMESTAMP_KEY = 'zambia_masjid_data_timestamp';
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes for faster updates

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
      console.log('Returning cached masjid data:', cachedData.length, 'masjids');
      return cachedData;
    } else {
      console.log('Cached masjid data expired');
      return null;
    }
  } catch (error) {
    console.error('Error reading cached data:', error);
    return null;
  }
};

export const setCachedData = (data: MasjidData[]): void => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    localStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());
    
    // Also cache individual masjid entries for faster access
    data.forEach((masjid, index) => {
      const masjidKey = `masjid_${index}_${masjid.Name?.replace(/[^a-zA-Z0-9]/g, '_') || 'unknown'}`;
      localStorage.setItem(masjidKey, JSON.stringify(masjid));
    });
    
    console.log('✅ Fast-cached', data.length, 'masjids in browser storage with individual entries');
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
    
    console.log('🧹 All masjid cache cleared including individual entries');
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};
