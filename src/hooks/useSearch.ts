
import { useState, useMemo } from 'react';
import { Masjid } from './useMasjidData';

export const useSearch = (masjids: Masjid[]) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);

  const filteredMasjids = useMemo(() => {
    let result = masjids;

    // Apply province filter first
    if (selectedProvince) {
      result = result.filter(masjid => masjid.province.trim() === selectedProvince);
    }

    // Apply text search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      
      result = result.filter((masjid) => {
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
    }

    return result;
  }, [masjids, searchQuery, selectedProvince]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleProvinceSelect = (province: string | null) => {
    setSelectedProvince(province);
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedProvince(null);
  };

  const isSearching = Boolean(searchQuery.trim());
  const isFiltering = Boolean(selectedProvince);

  return {
    searchQuery,
    selectedProvince,
    filteredMasjids,
    handleSearch,
    handleProvinceSelect,
    clearSearch,
    clearAllFilters,
    isSearching,
    isFiltering,
    resultCount: filteredMasjids.length
  };
};
