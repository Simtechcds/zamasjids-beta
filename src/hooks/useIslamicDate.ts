import { useState, useEffect } from 'react';

export const useIslamicDate = () => {
  const [islamicDate, setIslamicDate] = useState('14 Muharram 1447');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchIslamicDate = async () => {
      try {
        // Using AlAdhan API for Islamic date
        const response = await fetch('https://api.aladhan.com/v1/gToH');
        const data = await response.json();
        
        if (data.code === 200 && data.data) {
          const hijriDate = data.data.hijri;
          const formattedDate = `${hijriDate.day} ${hijriDate.month.en} ${hijriDate.year}`;
          setIslamicDate(formattedDate);
        }
      } catch (error) {
        console.error('Failed to fetch Islamic date:', error);
        // Keep the fallback date
      } finally {
        setIsLoading(false);
      }
    };

    fetchIslamicDate();
    
    // Update daily at midnight
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    const timeUntilMidnight = tomorrow.getTime() - now.getTime();
    
    const timeout = setTimeout(() => {
      fetchIslamicDate();
      // Set up daily interval
      const interval = setInterval(fetchIslamicDate, 24 * 60 * 60 * 1000);
      return () => clearInterval(interval);
    }, timeUntilMidnight);

    return () => clearTimeout(timeout);
  }, []);

  return { islamicDate, isLoading };
};
