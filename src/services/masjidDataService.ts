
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
  return `${day} ${month.toUpperCase()}`;
};

export const fetchMasjidData = async (): Promise<MasjidData[]> => {
  try {
    const currentDateKey = getCurrentDateKey();
    console.log('Fetching masjid data for date:', currentDateKey);
    
    // Fetch Lusaka masjids
    console.log('Fetching Lusaka masjids...');
    const lusakaResponse = await fetch('/json/zmLUSAKA-m25.json');
    console.log('Lusaka response status:', lusakaResponse.status);
    
    if (!lusakaResponse.ok) {
      console.error('Failed to fetch Lusaka data:', lusakaResponse.status, lusakaResponse.statusText);
      throw new Error(`Failed to fetch Lusaka data: ${lusakaResponse.status}`);
    }
    
    const lusakaText = await lusakaResponse.text();
    console.log('Lusaka response first 100 chars:', lusakaText.substring(0, 100));
    
    let lusakaData: MasjidJsonData;
    try {
      lusakaData = JSON.parse(lusakaText);
    } catch (parseError) {
      console.error('Failed to parse Lusaka JSON:', parseError);
      console.error('Response text:', lusakaText);
      throw new Error('Invalid JSON format for Lusaka data');
    }
    
    // Fetch other regions masjids
    console.log('Fetching Regions masjids...');
    const regionsResponse = await fetch('/json/zmREGIONS-m25.json');
    console.log('Regions response status:', regionsResponse.status);
    
    if (!regionsResponse.ok) {
      console.error('Failed to fetch Regions data:', regionsResponse.status, regionsResponse.statusText);
      throw new Error(`Failed to fetch Regions data: ${regionsResponse.status}`);
    }
    
    const regionsText = await regionsResponse.text();
    console.log('Regions response first 100 chars:', regionsText.substring(0, 100));
    
    let regionsData: MasjidJsonData;
    try {
      regionsData = JSON.parse(regionsText);
    } catch (parseError) {
      console.error('Failed to parse Regions JSON:', parseError);
      console.error('Response text:', regionsText);
      throw new Error('Invalid JSON format for Regions data');
    }
    
    // Get today's data from both files
    const lusakaMasjids = lusakaData[currentDateKey] || [];
    const regionsMasjids = regionsData[currentDateKey] || [];
    
    console.log(`Lusaka masjids for ${currentDateKey}:`, lusakaMasjids.length);
    console.log(`Regions masjids for ${currentDateKey}:`, regionsMasjids.length);
    
    // Log available dates to debug
    console.log('Available dates in Lusaka data:', Object.keys(lusakaData).slice(0, 10));
    console.log('Available dates in Regions data:', Object.keys(regionsData).slice(0, 10));
    
    // Combine all masjids
    const allMasjids = [...lusakaMasjids, ...regionsMasjids];
    
    console.log(`Found ${allMasjids.length} masjids for ${currentDateKey}`);
    console.log('Sample masjid data:', allMasjids[0]);
    
    return allMasjids;
    
  } catch (error) {
    console.error('Error fetching masjid data:', error);
    return [];
  }
};

export const processMasjidData = (rawData: MasjidData[]) => {
  console.log('Processing masjid data:', rawData.length, 'items');
  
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
