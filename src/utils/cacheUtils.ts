
import type { MasjidData } from '@/types/masjidTypes';

interface CacheData {
  data: MasjidData[] | null;
  timestamp: number | null;
}

const cache: CacheData = {
  data: null,
  timestamp: null
};

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const getCachedData = (): MasjidData[] | null => {
  const now = Date.now();
  if (cache.data && cache.timestamp && (now - cache.timestamp < CACHE_DURATION)) {
    console.log('Returning cached masjid data:', cache.data.length, 'masjids');
    return cache.data;
  }
  return null;
};

export const setCachedData = (data: MasjidData[]): void => {
  cache.data = data;
  cache.timestamp = Date.now();
};

export const clearCache = (): void => {
  cache.data = null;
  cache.timestamp = null;
  console.log('Masjid cache cleared');
};
