
// Jumuah times data mapping
export const JUMUAH_TIMES_DATA = {
  "MASJID-E-BILAL": "12:50",
  "MASJID-E-UMAR": "12:50",
  "MASJID AL IHSAN": "13:00",
  "DARUL IMAAN": "12:50",
  "MASJID-E-TAWHEED": "12:50",
  "MASJID TAWHEED": "12:50",
  "MASJID BARAKAH": "12:50",
  "MASJID-E-DA'WAH": "12:55",
  "MASJID-E-DAWAH": "12:55",
  "MASJID-E-LUQMAN": "13:00",
  "JAAME MASJID": "13:00",
  "KHADEEJATUL KUBRA": "13:00",
  "MASJID-E-NOOR": "13:00",
  "BUSTAANUL HIDAYAH": "13:15",
  "LUNDAZI JAME MASJID": "12:45",
  "LIVINGSTONE MASJID": "13:00",
  "KATETE MASJID": "13:00",
  "KAFUE MASJID": "13:00",
  "KABWE MASJID": "13:00",
  "CUMBRIA MASJID": "13:00",
  "MASJID-UL-BUSHRA": "12:45",
  "CHIPATA JAME MASJID": "12:45"
};

console.log('🕌 Jumuah Data Initialized:', JUMUAH_TIMES_DATA);

export const getJumuahTime = (masjidName: string): string | undefined => {
  // Normalize masjid name for matching
  const normalizedName = masjidName.toUpperCase().trim();
  console.log(`🕌 Checking Jumuah time for: "${normalizedName}"`);
  console.log(`🔍 Available keys:`, Object.keys(JUMUAH_TIMES_DATA));
  const time = JUMUAH_TIMES_DATA[normalizedName as keyof typeof JUMUAH_TIMES_DATA];
  if (time) {
    console.log(`✅ Found Jumuah time for ${normalizedName}: ${time}`);
  } else {
    console.log(`❌ No Jumuah time found for ${normalizedName}`);
    console.log(`🔍 Exact match failed. Checking all keys for partial matches...`);
    Object.keys(JUMUAH_TIMES_DATA).forEach(key => {
      if (key.includes(normalizedName) || normalizedName.includes(key)) {
        console.log(`🔍 Potential match: "${key}" vs "${normalizedName}"`);
      }
    });
  }
  return time;
};

export const hasJumuahData = (masjidName: string): boolean => {
  return getJumuahTime(masjidName) !== undefined;
};
