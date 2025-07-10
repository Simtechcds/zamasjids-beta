
import type { MasjidData } from '@/types/masjidTypes';
import { getCachedData, setCachedData, clearCache } from '@/utils/cacheUtils';
import { fetchAllMasjidData } from '@/utils/dataFetcher';
import { getFallbackMasjidData } from '@/utils/fallbackData';
import { processMasjidData } from '@/utils/dataProcessor';

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  // Check cache first
  const cachedData = getCachedData();
  if (cachedData) {
    return cachedData;
  }

  try {
    const allMasjids = await fetchAllMasjidData();
    
    if (allMasjids.length === 0) {
      console.log('No masjid data found, using fallback data');
      const fallbackData = getFallbackMasjidData();
      setCachedData(fallbackData);
      return fallbackData;
    }
    
    // Cache the data
    setCachedData(allMasjids);
    return allMasjids;
  } catch (error) {
    console.error('Error in fetchMasjidData:', error);
    const fallbackData = getFallbackMasjidData();
    setCachedData(fallbackData);
    return fallbackData;
  }
};

export { processMasjidData };
export const clearMasjidCache = clearCache;
