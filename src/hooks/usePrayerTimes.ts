
import { useState, useEffect, useCallback } from 'react';
import { fetchPrayerTimes, generateFreshDisplayData, getMsUntilMidnight } from '@/services/prayerTimesService';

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
  // Initialize with fresh current date data immediately
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimesData>(() => generateFreshDisplayData());
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const loadPrayerTimes = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await fetchPrayerTimes();
      setPrayerTimes(data);
      setLastUpdated(new Date());
      console.log('✅ Prayer times loaded successfully');
    } catch (error) {
      console.error('Failed to load prayer times:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // Load data on mount
    loadPrayerTimes();

    // Set up midnight refresh
    const setupMidnightRefresh = () => {
      const msUntilMidnight = getMsUntilMidnight();
      console.log(`⏰ Scheduling midnight refresh in ${Math.round(msUntilMidnight / 1000 / 60)} minutes`);
      
      return setTimeout(() => {
        console.log('🌅 Midnight reached - refreshing prayer times');
        loadPrayerTimes();
        // Schedule next midnight refresh
        setupMidnightRefresh();
      }, msUntilMidnight);
    };

    const midnightTimeout = setupMidnightRefresh();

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

    return () => {
      clearInterval(countdownInterval);
      clearTimeout(midnightTimeout);
    };
  }, [loadPrayerTimes]);

  return {
    prayerTimes,
    isLoading,
    lastUpdated,
    refetch: loadPrayerTimes
  };
};
