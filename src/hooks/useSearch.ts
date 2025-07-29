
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
        masjid.location
      ];

      return searchableFields.some(field => 
        field && field.toLowerCase().includes(query)
      );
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
