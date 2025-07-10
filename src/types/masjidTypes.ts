
export interface MasjidData {
  Date: string;
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Esha: string;
  "Area / Region": string;
  Name: string; // Added Name property
  Area: string; // Added Area property
  City: string;
  Province: string;
}

export interface MasjidJsonData {
  [date: string]: MasjidData[];
}

export interface ProcessedMasjid {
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
