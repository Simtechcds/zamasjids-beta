
import { useState, useMemo } from 'react';
import { Masjid } from './useMasjidData';

export const useSearch = (masjids: Masjid[]) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMasjids = useMemo(() => {
    if (!searchQuery.trim()) {
      return masjids;
    }

    const query = searchQuery.toLowerCase().trim();
    
    return masjids.filter((masjid) => {
      const searchableFields = [
        masjid.name,
        masjid.area,
        masjid.city,
        masjid.province,
        masjid.location,
        masjid.jumuahTime // Include Jumuah time in search
      ];

      return searchableFields.some(field => 
        field && field.toLowerCase().includes(query)
      ) || (query.includes('jumuah') && masjid.hasJumuah); // Search for "jumuah" keyword
    });
  }, [masjids, searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const isSearching = Boolean(searchQuery.trim());

  return {
    searchQuery,
    filteredMasjids,
    handleSearch,
    clearSearch,
    isSearching,
    resultCount: filteredMasjids.length
  };
};
