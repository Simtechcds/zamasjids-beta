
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
        const rawData = await fetchMasjidData();
        const processedData = processMasjidData(rawData);
        setMasjids(processedData);
        console.log('Masjid data loaded successfully:', processedData.length, 'masjids');
      } catch (err) {
        console.error('Failed to load masjid data:', err);
        setError('Failed to load masjid data');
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
  };

  return {
    masjids,
    isLoading,
    error,
    toggleFavorite
  };
};
