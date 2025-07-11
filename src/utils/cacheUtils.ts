
import type { MasjidData } from '@/types/masjidTypes';

const CACHE_KEY = 'masjid_data_cache';
const CACHE_TIMESTAMP_KEY = 'masjid_data_timestamp';
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export const getCachedData = (): MasjidData[] | null => {
  try {
    const cachedData = localStorage.getItem(CACHE_KEY);
    const timestamp = localStorage.getItem(CACHE_TIMESTAMP_KEY);
    
    if (!cachedData || !timestamp) {
      return null;
    }
    
    const cacheAge = Date.now() - parseInt(timestamp);
    if (cacheAge > CACHE_DURATION) {
      // Cache expired, clear it
      clearCache();
      return null;
    }
    
    return JSON.parse(cachedData);
  } catch (error) {
    console.error('Error reading cached data:', error);
    return null;
  }
};

export const setCachedData = (data: MasjidData[]): void => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    localStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());
    console.log(`💾 Cached ${data.length} masjids for offline use`);
  } catch (error) {
    console.error('Error caching data:', error);
  }
};

export const clearCache = (): void => {
  try {
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(CACHE_TIMESTAMP_KEY);
    console.log('🧹 Masjid cache cleared completely - forcing fresh API fetch');
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};

// Force complete cache clear on every page load to ensure fresh data
console.log('🔄 FORCE CLEARING ALL CACHE - FRESH DATA REQUIRED');
clearCache();
