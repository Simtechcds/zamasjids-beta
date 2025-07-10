
import type { MasjidData } from '@/types/masjidTypes';
import { getCachedData, setCachedData, clearCache } from '@/utils/cacheUtils';
import { fetchAllMasjidData } from '@/utils/dataFetcher';
import { getFallbackMasjidData } from '@/utils/fallbackData';
import { processMasjidData } from '@/utils/dataProcessor';

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  console.log('🔄 Starting masjid data fetch...');
  
  // Check cache first
  const cachedData = getCachedData();
  if (cachedData && cachedData.length > 0) {
    console.log('✅ Using cached masjid data:', cachedData.length, 'masjids');
    return cachedData;
  }

  try {
    console.log('🌐 Attempting to fetch from external sources...');
    const allMasjids = await fetchAllMasjidData();
    
    if (allMasjids.length === 0) {
      console.log('⚠️ No masjid data found from external sources, using fallback data');
      const fallbackData = getFallbackMasjidData();
      setCachedData(fallbackData);
      return fallbackData;
    }
    
    console.log('✅ Successfully fetched external data:', allMasjids.length, 'masjids');
    setCachedData(allMasjids);
    return allMasjids;
  } catch (error) {
    console.error('❌ Error in fetchMasjidData:', error);
    console.log('🔄 Falling back to sample data...');
    const fallbackData = getFallbackMasjidData();
    setCachedData(fallbackData);
    return fallbackData;
  }
};

export { processMasjidData };
export const clearMasjidCache = clearCache;
