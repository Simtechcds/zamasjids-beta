
import { useState } from 'react';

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
}

const initialMasjids: Masjid[] = [
  {
    id: 1,
    name: "Masjid Al-Huda",
    location: "Eastside",
    prayerTimes: {
      fajr: "05:15",
      dhuhr: "12:45",
      asr: "16:15",
      isha: "19:45"
    },
    isFavorite: false
  },
  {
    id: 2,
    name: "Masjid An-Nur",
    location: "Downtown District", 
    prayerTimes: {
      fajr: "05:20",
      dhuhr: "12:50",
      asr: "16:20",
      isha: "19:50"
    },
    isFavorite: false
  },
  {
    id: 3,
    name: "Masjid At-Taqwa",
    location: "Westlands",
    prayerTimes: {
      fajr: "05:10",
      dhuhr: "12:40",
      asr: "16:10",
      isha: "19:40"
    },
    isFavorite: false
  },
  {
    id: 4,
    name: "Masjid As-Sabur",
    location: "Northview",
    prayerTimes: {
      fajr: "05:25",
      dhuhr: "12:55",
      asr: "16:25",
      isha: "19:55"
    },
    isFavorite: false
  },
  {
    id: 5,
    name: "Masjid Ar-Rahman",
    location: "Central Plaza",
    prayerTimes: {
      fajr: "05:18",
      dhuhr: "12:48",
      asr: "16:18",
      isha: "19:48"
    },
    isFavorite: false
  },
  {
    id: 6,
    name: "Masjid Al-Barakah",
    location: "Riverside",
    prayerTimes: {
      fajr: "05:12",
      dhuhr: "12:42",
      asr: "16:12",
      isha: "19:42"
    },
    isFavorite: false
  }
];

export const useMasjidData = () => {
  const [masjids, setMasjids] = useState<Masjid[]>(initialMasjids);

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
    toggleFavorite
  };
};
