
import type { MasjidData, MasjidJsonData } from '@/types/masjidTypes';
import { getCurrentDateKey } from './dateUtils';

const validatePrayerTime = (time: string): string => {
  if (!time || time === '00:00' || time === '') {
    return '06:00'; // Default fallback time
  }
  
  const [hours, minutes] = time.split(':').map(Number);
  
  // Basic validation for realistic prayer times
  if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return '06:00'; // Default fallback
  }
  
  return time;
};

const correctPrayerTimes = (masjid: MasjidData): MasjidData => {
  // Validate and correct prayer times
  const fajr = validatePrayerTime(masjid.Fajr);
  const dhuhr = validatePrayerTime(masjid.Dhuhr);
  const asr = validatePrayerTime(masjid.Asr);
  const esha = validatePrayerTime(masjid.Esha);
  
  return {
    ...masjid,
    Fajr: fajr,
    Dhuhr: dhuhr,
    Asr: asr,
    Esha: esha
  };
};

export const fetchJsonData = async (url: string): Promise<MasjidData[]> => {
  try {
    console.log(`Fetching data from: ${url}`);
    const response = await fetch(url);
    
    if (!response.ok) {
      console.log(`Failed to fetch ${url}, status: ${response.status}`);
      return [];
    }
    
    const text = await response.text();
    const data: MasjidJsonData = JSON.parse(text);
    const currentDateKey = getCurrentDateKey();
    
    const rawMasjids = data[currentDateKey] || [];
    const correctedMasjids = rawMasjids.map(correctPrayerTimes);
    
    console.log(`Successfully fetched ${correctedMasjids.length} masjids from ${url}`);
    return correctedMasjids;
  } catch (error) {
    console.log(`Error fetching ${url}:`, error);
    return [];
  }
};

export const fetchAllMasjidData = async (): Promise<MasjidData[]> => {
  const currentDateKey = getCurrentDateKey();
  console.log('Fetching fresh masjid data for date:', currentDateKey);
  
  // Fetch both datasets concurrently for better performance
  const [lusakaMasjids, regionsMasjids] = await Promise.all([
    fetchJsonData('/zmtLUSAKA25.json'),
    fetchJsonData('/zmtREGIONS25.json')
  ]);
  
  console.log(`Lusaka masjids for ${currentDateKey}:`, lusakaMasjids.length);
  console.log(`Regions masjids for ${currentDateKey}:`, regionsMasjids.length);
  
  // Combine all masjids from both files
  const allMasjids = [...lusakaMasjids, ...regionsMasjids];
  console.log(`Found ${allMasjids.length} total masjids for ${currentDateKey}`);
  
  return allMasjids;
};
