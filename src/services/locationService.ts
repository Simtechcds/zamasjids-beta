export const openDirections = (mapsUrl?: string, masjidName?: string, area?: string, city?: string, province?: string): void => {
  try {
    // If we have a direct Google Maps URL from the API, use it
    if (mapsUrl && mapsUrl.trim() !== '') {
      console.log('🗺️ Opening direct maps URL:', mapsUrl);
      window.open(mapsUrl, '_blank');
      return;
    }

    // Fallback: Create search query from masjid details
    if (masjidName) {
      const searchTerms = [
        masjidName,
        area && area.trim() !== '' ? area.trim() : null,
        city && city.trim() !== '' ? city.trim() : null,
        province && province.trim() !== '' ? province.trim() : null,
        'Zambia' // Add country for better results
      ].filter(Boolean);

      const searchQuery = searchTerms.join(', ');
      const encodedQuery = encodeURIComponent(searchQuery);
      const searchUrl = `https://www.google.com/maps/search/${encodedQuery}`;
      
      console.log('🗺️ Opening maps search:', searchQuery);
      window.open(searchUrl, '_blank');
      return;
    }

    console.warn('⚠️ No location data available for directions');
  } catch (error) {
    console.error('❌ Error opening directions:', error);
  }
};

export const hasLocationData = (mapsUrl?: string, masjidName?: string): boolean => {
  return !!(mapsUrl?.trim() || masjidName?.trim());
};