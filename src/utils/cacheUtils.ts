
import type { MasjidData } from '@/types/masjidTypes';

// Temporarily disable caching to ensure fresh data loading and fix filter issues
const CACHE_DISABLED = true;

export const getCachedData = (): MasjidData[] | null => {
  if (CACHE_DISABLED) {
    console.log('🚫 Cache disabled - fetching fresh data to fix filter issues');
    // Clear any existing cache
    clearCache();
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
    // Clear all localStorage items related to masjid data
    const keysToRemove = Object.keys(localStorage);
    keysToRemove.forEach(key => {
      if (key.includes('masjid') || 
          key.includes('prayer') || 
          key.includes('zambia') ||
          key.includes('cache')) {
        localStorage.removeItem(key);
        console.log(`🧹 Cleared cache key: ${key}`);
      }
    });
    
    console.log('🧹 All masjid cache cleared for fresh data load');
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
};
