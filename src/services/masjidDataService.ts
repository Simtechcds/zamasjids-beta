
import type { MasjidData } from '@/types/masjidTypes';
import { fetchAllMasjidData } from '@/utils/dataFetcher';
import { getFallbackMasjidData } from '@/utils/fallbackData';
import { processMasjidData } from '@/utils/dataProcessor';
import { getDailyCachedData, setDailyCachedData, shouldLoadToday } from '@/utils/cacheUtils';

const mergeMasjidData = (apiData: MasjidData[], fallbackData: MasjidData[]): MasjidData[] => {
  console.log(`🔄 Merging ${apiData.length} API masjids with ${fallbackData.length} fallback masjids...`);
  
  const merged = [...apiData];
  const apiNames = new Set(apiData.map(m => m["Masjid Name"]?.toUpperCase().trim()));
  
  // Add fallback masjids that don't exist in API data
  fallbackData.forEach(fallbackMasjid => {
    const fallbackName = fallbackMasjid["Masjid Name"]?.toUpperCase().trim();
    if (fallbackName && !apiNames.has(fallbackName)) {
      console.log(`📝 Adding fallback-only masjid: ${fallbackMasjid["Masjid Name"]}`);
      merged.push(fallbackMasjid);
    } else if (fallbackName && apiNames.has(fallbackName)) {
      console.log(`⚠️ Skipping duplicate masjid: ${fallbackMasjid["Masjid Name"]}`);
    }
  });
  
  console.log(`✅ Merged result: ${merged.length} total masjids`);
  return merged;
};

export const fetchMasjidData = async (forceRefresh = false): Promise<MasjidData[]> => {
  console.log('🚀 Fetching masjid data...');
  
  // Check daily cache first unless forced refresh
  if (!forceRefresh) {
    const cachedData = getDailyCachedData();
    if (cachedData && cachedData.length > 0) {
      console.log(`⚡ Using daily cached data: ${cachedData.length} masjids`);
      return cachedData;
    }
  }
  
  try {
    const apiData = await fetchAllMasjidData();
    const fallbackData = getFallbackMasjidData();
    
    // Always merge API data with fallback data to ensure complete coverage
    const mergedData = mergeMasjidData(apiData, fallbackData);
    
    // Cache the merged data for daily use
    setDailyCachedData(mergedData);
    
    console.log(`✅ Successfully loaded ${mergedData.length} masjids (API + fallback)`);
    return mergedData;
  } catch (error) {
    console.error('❌ Error fetching masjid data:', error);
    
    // Try to return expired cache as fallback
    const expiredCache = getDailyCachedData();
    if (expiredCache && expiredCache.length > 0) {
      console.log('🔄 Using expired cache as fallback');
      return expiredCache;
    }
    
    console.log('🔄 Using fallback data only');
    return getFallbackMasjidData();
  }
};

// Background preloader function
export const preloadMasjidData = async (): Promise<void> => {
  if (!shouldLoadToday()) {
    console.log('📅 Data already loaded today - skipping preload');
    return;
  }
  
  console.log('🔄 Background preloading masjid data...');
  try {
    await fetchMasjidData(true); // Force refresh for preload
    console.log('✅ Background preload completed');
  } catch (error) {
    console.error('❌ Background preload failed:', error);
  }
};

export { processMasjidData };
