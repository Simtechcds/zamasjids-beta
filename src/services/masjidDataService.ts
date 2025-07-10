
import type { MasjidData } from '@/types/masjidTypes';
import { getCachedData, setCachedData, clearCache } from '@/utils/cacheUtils';
import { fetchAllMasjidData } from '@/utils/dataFetcher';
import { getFallbackMasjidData } from '@/utils/fallbackData';
import { processMasjidData } from '@/utils/dataProcessor';

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  console.log('🚀 Starting fresh masjid data fetch...');
  
  // Clear existing cache for fresh start
  clearCache();
  
  try {
    const allMasjids = await fetchAllMasjidData();
    
    if (allMasjids.length === 0) {
      console.log('⚠️ No data from JSON files, using fallback');
      const fallbackData = getFallbackMasjidData();
      setCachedData(fallbackData);
      return fallbackData;
    }
    
    console.log(`✅ Successfully loaded ${allMasjids.length} masjids from JSON files`);
    setCachedData(allMasjids);
    return allMasjids;
  } catch (error) {
    console.error('❌ Error in fetchMasjidData:', error);
    const fallbackData = getFallbackMasjidData();
    setCachedData(fallbackData);
    return fallbackData;
  }
};

export { processMasjidData };
export const clearMasjidCache = clearCache;
