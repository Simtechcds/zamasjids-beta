
import { useState, useEffect } from 'react';
import { fetchMasjidData, processMasjidData } from '@/services/masjidDataService';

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
}

export const useMasjidData = () => {
  const [masjids, setMasjids] = useState<Masjid[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMasjidData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        console.log('Starting masjid data load...');
        
        const rawData = await fetchMasjidData();
        console.log('Raw masjid data received:', rawData.length, 'entries');
        
        const processedData = processMasjidData(rawData);
        console.log('Processed masjid data:', processedData.length, 'masjids');
        
        setMasjids(processedData);
        console.log('Masjid data loaded successfully and cached');
      } catch (err) {
        console.error('Failed to load masjid data:', err);
        setError('Failed to load masjid data');
        
        // Even on error, try to use fallback data
        try {
          const fallbackData = await fetchMasjidData();
          const processedFallback = processMasjidData(fallbackData);
          setMasjids(processedFallback);
          console.log('Using fallback data:', processedFallback.length, 'masjids');
        } catch (fallbackErr) {
          console.error('Even fallback data failed:', fallbackErr);
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadMasjidData();
  }, []);

  const toggleFavorite = (id: number) => {
    setMasjids(prev => 
      prev.map(masjid => 
        masjid.id === id 
          ? { ...masjid, isFavorite: !masjid.isFavorite }
          : masjid
      )
    );
    console.log(`Toggled favorite for masjid ID: ${id}`);
  };

  return {
    masjids,
    isLoading,
    error,
    toggleFavorite
  };
};
