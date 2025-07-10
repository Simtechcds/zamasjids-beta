
import type { MasjidData } from '@/types/masjidTypes';

// Disable caching for now to ensure fresh data loading
const CACHE_DISABLED = true;

export const getCachedData = (): MasjidData[] | null => {
  if (CACHE_DISABLED) {
    console.log('🚫 Cache disabled - fetching fresh data');
    return null;
  }
  
  return null;
};

export const setCachedData = (data: MasjidData[]): void => {
  if (CACHE_DISABLED) {
    console.log('🚫 Cache disabled - not storing data');
    return;
  }
  
  console.log(`📊 Data received but cache disabled: ${data.length} masjids`);
};

export const clearCache = (): void => {
  try {
    // Clear all localStorage items
    const keysToRemove = Object.keys(localStorage);
    keysToRemove.forEach(key => {
      if (key.includes('masjid') || 
          key.includes('prayer') || 
          key.includes('zambia') ||
          key.includes('cache')) {
        localStorage.removeItem(key);
      }
    });
    
    console.log('🧹 All cache cleared for fresh start');
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};
