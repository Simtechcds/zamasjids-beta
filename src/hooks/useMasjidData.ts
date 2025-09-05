
import { useState, useEffect } from 'react';
import { fetchMasjidData, processMasjidData } from '@/services/masjidDataService';
import { getFavorites, saveFavorites, addToFavorites, removeFromFavorites } from '@/utils/favoritesStorage';
import { getDailyCachedData } from '@/utils/cacheUtils';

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

export const useMasjidData = () => {
  const [masjids, setMasjids] = useState<Masjid[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const loadMasjidData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        console.log('🚀 Starting masjid data load...');
        
        // Try to get cached data first for instant loading
        const cachedData = getDailyCachedData();
        if (cachedData && cachedData.length > 0) {
          console.log('⚡ Loading from daily cache for instant display');
          const processedData = processMasjidData(cachedData);
          const savedFavoriteIds = getFavorites();
          const dataWithFavorites = processedData.map(masjid => ({
            ...masjid,
            isFavorite: savedFavoriteIds.includes(masjid.id)
          }));
          setMasjids(dataWithFavorites);
          setIsLoading(false);
          return;
        }
        
        const rawData = await fetchMasjidData();
        console.log('📊 Raw masjid data received:', rawData.length, 'entries');
        console.log('📊 Sample raw data:', rawData.slice(0, 2));
        
        if (rawData.length === 0) {
          throw new Error('No masjid data received');
        }
        
        const processedData = processMasjidData(rawData);
        console.log('✅ Processed masjid data:', processedData.length, 'masjids');
        console.log('📊 Sample processed data:', processedData.slice(0, 2));
        
        if (processedData.length === 0) {
          throw new Error('No processed masjid data');
        }

        // Load saved favorites and apply them to the data
        const savedFavoriteIds = getFavorites();
        const dataWithFavorites = processedData.map(masjid => ({
          ...masjid,
          isFavorite: savedFavoriteIds.includes(masjid.id)
        }));
        
        setMasjids(dataWithFavorites);
        setIsOffline(false);
        console.log('✅ Masjid data loaded successfully with saved favorites applied');
      } catch (err) {
        console.error('❌ Failed to load masjid data:', err);
        setError(`Failed to load masjid data: ${err}`);
        setIsOffline(navigator.onLine === false);
        
        // Set empty array on error so fallback can be handled
        setMasjids([]);
      } finally {
        setIsLoading(false);
      }
    };

    // Handle online/offline status
    const handleOnline = () => {
      console.log('🌐 Back online - data will refresh on next load');
      setIsOffline(false);
    };

    const handleOffline = () => {
      console.log('📴 Gone offline - using cached data');
      setIsOffline(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    loadMasjidData();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const toggleFavorite = (id: number) => {
    setMasjids(prev => {
      const updated = prev.map(masjid => {
        if (masjid.id === id) {
          const newFavoriteStatus = !masjid.isFavorite;
          
          // Update localStorage
          if (newFavoriteStatus) {
            addToFavorites(id, masjid.name);
          } else {
            removeFromFavorites(id);
          }
          
          return { ...masjid, isFavorite: newFavoriteStatus };
        }
        return masjid;
      });
      
      // Save all current favorites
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
    toggleFavorite
  };
};
