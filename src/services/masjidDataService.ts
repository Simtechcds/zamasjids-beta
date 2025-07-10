
import type { MasjidData } from '@/types/masjidTypes';
import { fetchAllMasjidData } from '@/utils/dataFetcher';
import { getFallbackMasjidData } from '@/utils/fallbackData';
import { processMasjidData } from '@/utils/dataProcessor';

// Clear all cache on service initialization
const clearAllCache = (): void => {
  try {
    const keysToRemove = Object.keys(localStorage).filter(key => 
      key.includes('masjid') || 
      key.includes('prayer') || 
      key.includes('zambia') ||
      key.includes('cache')
    );
    
    keysToRemove.forEach(key => localStorage.removeItem(key));
    console.log(`🧹 Cleared ${keysToRemove.length} cache entries`);
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  console.log('🚀 Starting fresh masjid data fetch...');
  
  // Always clear cache for fresh data
  clearAllCache();
  
  try {
    const allMasjids = await fetchAllMasjidData();
    
    if (allMasjids.length === 0) {
      console.log('⚠️ No data from JSON files, using fallback');
      const fallbackData = getFallbackMasjidData();
      return fallbackData;
    }
    
    console.log(`✅ Successfully loaded ${allMasjids.length} masjids from JSON files`);
    return allMasjids;
  } catch (error) {
    console.error('❌ Error in fetchMasjidData:', error);
    const fallbackData = getFallbackMasjidData();
    return fallbackData;
  }
};

export { processMasjidData };
export const clearMasjidCache = clearAllCache;
