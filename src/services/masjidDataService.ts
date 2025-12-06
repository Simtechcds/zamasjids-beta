
import type { MasjidData } from '@/types/masjidTypes';
import { fetchAllMasjidData } from '@/utils/dataFetcher';
import { getFallbackMasjidData } from '@/utils/fallbackData';
import { processMasjidData } from '@/utils/dataProcessor';

const MASJID_CACHE_KEY = 'masjid_daily_cache';
const MASJID_CACHE_DATE_KEY = 'masjid_cache_date';

const mergeMasjidData = (apiData: MasjidData[], fallbackData: MasjidData[]): MasjidData[] => {
  console.log(`🔄 Merging ${apiData.length} API masjids with ${fallbackData.length} fallback masjids...`);
  
  const merged = [...apiData];
  const apiNames = new Set(apiData.map(m => m["Masjid Name"]?.toUpperCase().trim()));
  
  fallbackData.forEach(fallbackMasjid => {
    const fallbackName = fallbackMasjid["Masjid Name"]?.toUpperCase().trim();
    if (fallbackName && !apiNames.has(fallbackName)) {
      console.log(`📝 Adding fallback-only masjid: ${fallbackMasjid["Masjid Name"]}`);
      merged.push(fallbackMasjid);
    }
  });
  
  console.log(`✅ Merged result: ${merged.length} total masjids`);
  return merged;
};

// Check if cache is from today
const isCacheFromToday = (): boolean => {
  const cacheDate = localStorage.getItem(MASJID_CACHE_DATE_KEY);
  if (!cacheDate) return false;
  
  const today = new Date().toDateString();
  return cacheDate === today;
};

// Get today's cached data only
export const getTodayMasjidCache = (): MasjidData[] | null => {
  if (!isCacheFromToday()) {
    console.log('📅 Masjid cache is from different day - needs fresh data');
    return null;
  }
  
  const cachedData = localStorage.getItem(MASJID_CACHE_KEY);
  if (cachedData) {
    console.log('✅ Using today\'s cached masjid data');
    return JSON.parse(cachedData);
  }
  return null;
};

// Save data with today's date
const saveTodayMasjidCache = (data: MasjidData[]): void => {
  const today = new Date().toDateString();
  localStorage.setItem(MASJID_CACHE_KEY, JSON.stringify(data));
  localStorage.setItem(MASJID_CACHE_DATE_KEY, today);
  console.log('💾 Cached masjid data for today:', today);
};

export const fetchMasjidData = async (forceRefresh = false): Promise<MasjidData[]> => {
  // Check for today's cache first (unless force refresh)
  if (!forceRefresh) {
    const todayCache = getTodayMasjidCache();
    if (todayCache && todayCache.length > 0) {
      console.log('🚀 Using cached masjid data from today - no API call needed');
      return todayCache;
    }
  }
  
  console.log('🔄 Fetching fresh masjid data...');
  
  try {
    const apiData = await fetchAllMasjidData();
    const fallbackData = getFallbackMasjidData();
    const mergedData = mergeMasjidData(apiData, fallbackData);
    
    saveTodayMasjidCache(mergedData);
    
    console.log(`✅ Successfully loaded ${mergedData.length} masjids and cached for today`);
    return mergedData;
  } catch (error) {
    console.error('❌ Error fetching masjid data:', error);
    
    // Try to use today's cache as fallback
    const todayCache = getTodayMasjidCache();
    if (todayCache && todayCache.length > 0) {
      console.log('✅ Using today\'s cached data as fallback');
      return todayCache;
    }
    
    console.log('🔄 Using fallback data only');
    return getFallbackMasjidData();
  }
};

export const preloadMasjidData = async (): Promise<void> => {
  const todayCache = getTodayMasjidCache();
  if (todayCache && todayCache.length > 0) {
    console.log('📅 Data already cached for today - skipping preload');
    return;
  }
  
  console.log('🔄 Background preloading masjid data...');
  try {
    await fetchMasjidData(true);
    console.log('✅ Background preload completed');
  } catch (error) {
    console.error('❌ Background preload failed:', error);
  }
};

export { processMasjidData };
