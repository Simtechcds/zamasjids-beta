
import { useState, useEffect } from 'react';
import { fetchPrayerTimes, getCachedPrayerTimes, setSessionCachedPrayerTimes } from '@/services/prayerTimesService';
import { salaahData as fallbackData } from '@/data/salaahData';

interface PrayerTimesData {
  [key: string]: {
    name: string;
    date: string;
    hijri: string;
    times: string[];
    upcoming: { name: string; time: string; countdown: string };
    sehri: { time: string; countdown: string };
    iftar: { time: string; countdown: string };
  };
}

export const usePrayerTimes = () => {
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimesData>(fallbackData);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    const initializePrayerTimes = async () => {
      // First, try to get cached data for immediate display
      const cachedData = getCachedPrayerTimes();
      if (cachedData) {
        setPrayerTimes(cachedData);
        setLastUpdated(new Date(localStorage.getItem('prayer_times_last_update') || ''));
      }

      // Then fetch fresh data (will use cache if not time to update)
      try {
        const freshData = await fetchPrayerTimes();
        setPrayerTimes(freshData);
        setLastUpdated(new Date());
        
        // Cache for session-based navigation
        setSessionCachedPrayerTimes(freshData);
        
        console.log('Prayer times initialized successfully');
      } catch (error) {
        console.error('Failed to initialize prayer times:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializePrayerTimes();

    // Update countdowns every second
    const countdownInterval = setInterval(() => {
      setPrayerTimes(prevData => {
        const updatedData = { ...prevData };
        
        Object.keys(updatedData).forEach(region => {
          const regionData = updatedData[region];
          
          // Update upcoming prayer countdown
          const now = new Date();
          const [upcomingHours, upcomingMinutes] = regionData.upcoming.time.split(':').map(Number);
          const upcomingTarget = new Date();
          upcomingTarget.setHours(upcomingHours, upcomingMinutes, 0, 0);
          
          if (upcomingTarget <= now) {
            upcomingTarget.setDate(upcomingTarget.getDate() + 1);
          }
          
          const upcomingDiff = upcomingTarget.getTime() - now.getTime();
          const upcomingTotalSeconds = Math.floor(upcomingDiff / 1000);
          const upcomingHrs = Math.floor(upcomingTotalSeconds / 3600);
          const upcomingMins = Math.floor((upcomingTotalSeconds % 3600) / 60);
          const upcomingSecs = upcomingTotalSeconds % 60;
          
          updatedData[region].upcoming.countdown = 
            `${upcomingHrs.toString().padStart(2, '0')}:${upcomingMins.toString().padStart(2, '0')}:${upcomingSecs.toString().padStart(2, '0')}`;
          
          // Update sehri countdown
          const [sehriHours, sehriMinutes] = regionData.sehri.time.split(':').map(Number);
          const sehriTarget = new Date();
          sehriTarget.setHours(sehriHours, sehriMinutes, 0, 0);
          
          if (sehriTarget <= now) {
            sehriTarget.setDate(sehriTarget.getDate() + 1);
          }
          
          const sehriDiff = sehriTarget.getTime() - now.getTime();
          const sehriTotalSeconds = Math.floor(sehriDiff / 1000);
          const sehriHrs = Math.floor(sehriTotalSeconds / 3600);
          const sehriMins = Math.floor((sehriTotalSeconds % 3600) / 60);
          const sehriSecs = sehriTotalSeconds % 60;
          
          updatedData[region].sehri.countdown = 
            `${sehriHrs.toString().padStart(2, '0')}:${sehriMins.toString().padStart(2, '0')}:${sehriSecs.toString().padStart(2, '0')}`;
          
          // Update iftar countdown
          const [iftarHours, iftarMinutes] = regionData.iftar.time.split(':').map(Number);
          const iftarTarget = new Date();
          iftarTarget.setHours(iftarHours, iftarMinutes, 0, 0);
          
          if (iftarTarget <= now) {
            iftarTarget.setDate(iftarTarget.getDate() + 1);
          }
          
          const iftarDiff = iftarTarget.getTime() - now.getTime();
          const iftarTotalSeconds = Math.floor(iftarDiff / 1000);
          const iftarHrs = Math.floor(iftarTotalSeconds / 3600);
          const iftarMins = Math.floor((iftarTotalSeconds % 3600) / 60);
          const iftarSecs = iftarTotalSeconds % 60;
          
          updatedData[region].iftar.countdown = 
            `${iftarHrs.toString().padStart(2, '0')}:${iftarMins.toString().padStart(2, '0')}:${iftarSecs.toString().padStart(2, '0')}`;
        });
        
        return updatedData;
      });
    }, 1000);

    return () => clearInterval(countdownInterval);
  }, []);

  return {
    prayerTimes,
    isLoading,
    lastUpdated,
    refetch: fetchPrayerTimes
  };
};
