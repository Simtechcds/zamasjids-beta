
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
    console.log('🧹 Masjid cache cleared - forcing fresh data load');
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};

// Smart cache management - only clear if data is stale or on explicit request
// Don't force clear on every load to enable session-based caching
export const shouldClearCache = (): boolean => {
  const timestamp = localStorage.getItem(CACHE_TIMESTAMP_KEY);
  if (!timestamp) return false;
  
  const cacheAge = Date.now() - parseInt(timestamp);
  return cacheAge > CACHE_DURATION;
};

// Session storage for navigation caching
const SESSION_CACHE_KEY = 'masjid_session_cache';
const SESSION_TIMESTAMP_KEY = 'masjid_session_timestamp';

export const getSessionCachedData = (): MasjidData[] | null => {
  try {
    const cachedData = sessionStorage.getItem(SESSION_CACHE_KEY);
    const timestamp = sessionStorage.getItem(SESSION_TIMESTAMP_KEY);
    
    if (!cachedData || !timestamp) {
      return null;
    }
    
    // Session cache expires after 30 minutes or browser close
    const cacheAge = Date.now() - parseInt(timestamp);
    if (cacheAge > 30 * 60 * 1000) {
      clearSessionCache();
      return null;
    }
    
    return JSON.parse(cachedData);
  } catch (error) {
    console.error('Error reading session cached data:', error);
    return null;
  }
};

export const setSessionCachedData = (data: MasjidData[]): void => {
  try {
    sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(data));
    sessionStorage.setItem(SESSION_TIMESTAMP_KEY, Date.now().toString());
    console.log(`🚀 Session cached ${data.length} masjids for instant navigation`);
  } catch (error) {
    console.error('Error session caching data:', error);
  }
};

export const clearSessionCache = (): void => {
  try {
    sessionStorage.removeItem(SESSION_CACHE_KEY);
    sessionStorage.removeItem(SESSION_TIMESTAMP_KEY);
  } catch (error) {
    console.error('Error clearing session cache:', error);
  }
};
