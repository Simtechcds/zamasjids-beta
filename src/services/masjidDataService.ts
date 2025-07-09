
interface MasjidData {
  Masjid: string;
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Esha: string;
  "Area / Region": string;
  City: string;
  Province: string;
}

interface MasjidJsonData {
  [date: string]: MasjidData[];
}

const getCurrentDateKey = (): string => {
  const now = new Date();
  const day = now.getDate();
  const month = now.toLocaleString('en-US', { month: 'long' });
  return `${day} ${month}`;
};

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  try {
    const currentDateKey = getCurrentDateKey();
    console.log('Fetching masjid data for date:', currentDateKey);
    
    // Fetch Lusaka masjids
    const lusakaResponse = await fetch('/json/zmLUSAKA-m25.json');
    const lusakaData: MasjidJsonData = await lusakaResponse.json();
    
    // Fetch other regions masjids
    const regionsResponse = await fetch('/json/zmREGIONS-m25.json');
    const regionsData: MasjidJsonData = await regionsResponse.json();
    
    // Get today's data from both files
    const lusakaMasjids = lusakaData[currentDateKey] || [];
    const regionsMasjids = regionsData[currentDateKey] || [];
    
    // Combine all masjids
    const allMasjids = [...lusakaMasjids, ...regionsMasjids];
    
    console.log(`Found ${allMasjids.length} masjids for ${currentDateKey}`);
    return allMasjids;
    
  } catch (error) {
    console.error('Error fetching masjid data:', error);
    return [];
  }
};

export const processMasjidData = (rawData: MasjidData[]) => {
  return rawData.map((masjid, index) => ({
    id: index + 1,
    name: masjid.Masjid,
    location: `${masjid["Area / Region"]}, ${masjid.City}, ${masjid.Province}`,
    prayerTimes: {
      fajr: masjid.Fajr,
      dhuhr: masjid.Dhuhr,
      asr: masjid.Asr,
      isha: masjid.Esha
    },
    isFavorite: false,
    area: masjid["Area / Region"],
    city: masjid.City,
    province: masjid.Province
  }));
};
