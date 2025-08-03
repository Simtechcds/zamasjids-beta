import type { MasjidData } from '@/types/masjidTypes';
import { getJumuahTime as getStaticJumuahTime } from './jumuahDataService';

export const getLiveJumuahTime = (masjidData: MasjidData): { time: string | undefined; isLive: boolean } => {
  // First try to get Jumuah time from API data
  if (masjidData.Jumuah && masjidData.Jumuah.trim() !== '') {
    console.log(`🕌 Found LIVE Jumuah time for ${masjidData["Masjid Name"]}: ${masjidData.Jumuah}`);
    return {
      time: masjidData.Jumuah.trim(),
      isLive: true
    };
  }

  // Fallback to static Jumuah times
  const staticTime = getStaticJumuahTime(masjidData["Masjid Name"]);
  if (staticTime) {
    console.log(`🕌 Using static Jumuah time for ${masjidData["Masjid Name"]}: ${staticTime}`);
    return {
      time: staticTime,
      isLive: false
    };
  }

  console.log(`❌ No Jumuah time found for ${masjidData["Masjid Name"]}`);
  return {
    time: undefined,
    isLive: false
  };
};

export const hasLiveJumuahData = (masjidData: MasjidData): boolean => {
  return !!(masjidData.Jumuah && masjidData.Jumuah.trim() !== '');
};