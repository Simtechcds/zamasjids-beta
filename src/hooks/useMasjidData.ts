
import { useState, useEffect, useCallback } from 'react';
import { fetchMasjidData, processMasjidData, getTodayMasjidCache } from '@/services/masjidDataService';
import { getFavorites, saveFavorites, addToFavorites, removeFromFavorites } from '@/utils/favoritesStorage';

export interface Masjid {
  id: number;
  name: string;
  location: string;
  prayerTimes: {
    fajr: string;
    dhuhr: string;
    asr: string;
    isha: string;
  };
  isFavorite: boolean;
  area: string;
  city: string;
  province: string;
  jumuahTime?: string;
  hasJumuah: boolean;
  mapsUrl?: string;
  isLiveJumuah?: boolean;
}

// Calculate ms until midnight
const getMsUntilMidnight = (): number => {
  const now = new Date();
  const midnight = new Date();
  midnight.setDate(midnight.getDate() + 1);
  midnight.setHours(0, 0, 0, 0);
  return midnight.getTime() - now.getTime();
};

export const useMasjidData = () => {
  const [masjids, setMasjids] = useState<Masjid[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(false);

  const loadMasjidData = useCallback(async (forceRefresh = false) => {
    try {
      setIsLoading(true);
      setError(null);
      console.log('🚀 Starting masjid data load...');
      
      const rawData = await fetchMasjidData(forceRefresh);
      console.log('📊 Masjid data received:', rawData.length, 'entries');
      
      if (rawData.length === 0) {
        throw new Error('No masjid data received');
      }
      
      const processedData = processMasjidData(rawData);
      console.log('✅ Processed masjid data:', processedData.length, 'masjids');
      
      if (processedData.length === 0) {
        throw new Error('No processed masjid data');
      }

      const savedFavoriteIds = getFavorites();
      const dataWithFavorites = processedData.map(masjid => ({
        ...masjid,
        isFavorite: savedFavoriteIds.includes(masjid.id)
      }));
      
      setMasjids(dataWithFavorites);
      setIsOffline(false);
      console.log('✅ Masjid data loaded successfully');
    } catch (err) {
      console.error('❌ Failed to load masjid data:', err);
      setError(`Failed to load masjid data: ${err}`);
      setIsOffline(navigator.onLine === false);
      setMasjids([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // Handle online/offline status
    const handleOnline = () => {
      console.log('🌐 Back online');
      setIsOffline(false);
    };

    const handleOffline = () => {
      console.log('📴 Gone offline');
      setIsOffline(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Load data on mount
    loadMasjidData();

    // Set up midnight refresh
    const setupMidnightRefresh = () => {
      const msUntilMidnight = getMsUntilMidnight();
      console.log(`⏰ Scheduling masjid data midnight refresh in ${Math.round(msUntilMidnight / 1000 / 60)} minutes`);
      
      return setTimeout(() => {
        console.log('🌅 Midnight reached - refreshing masjid data');
        loadMasjidData(true); // Force refresh at midnight
        setupMidnightRefresh();
      }, msUntilMidnight);
    };

    const midnightTimeout = setupMidnightRefresh();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearTimeout(midnightTimeout);
    };
  }, [loadMasjidData]);

  const toggleFavorite = (id: number) => {
    setMasjids(prev => {
      const updated = prev.map(masjid => {
        if (masjid.id === id) {
          const newFavoriteStatus = !masjid.isFavorite;
          
          if (newFavoriteStatus) {
            addToFavorites(id, masjid.name);
          } else {
            removeFromFavorites(id);
          }
          
          return { ...masjid, isFavorite: newFavoriteStatus };
        }
        return masjid;
      });
      
      const currentFavoriteIds = updated.filter(m => m.isFavorite).map(m => m.id);
      saveFavorites(currentFavoriteIds, updated);
      
      return updated;
    });
    
    console.log(`⭐ Toggled favorite for masjid ID: ${id}`);
  };

  return {
    masjids,
    isLoading,
    error,
    isOffline,
    toggleFavorite,
    refetch: () => loadMasjidData(true)
  };
};
