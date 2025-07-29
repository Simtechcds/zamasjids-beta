
const FAVORITES_KEY = 'masjid_favorites';

export interface SavedFavorite {
  id: number;
  name: string;
  savedAt: string;
}

export const getFavorites = (): number[] => {
  try {
    const saved = localStorage.getItem(FAVORITES_KEY);
    if (!saved) return [];
    
    const favorites: SavedFavorite[] = JSON.parse(saved);
    const favoriteIds = favorites.map(fav => fav.id);
    
    console.log(`💾 Loaded ${favoriteIds.length} saved favorites from storage`);
    return favoriteIds;
  } catch (error) {
    console.error('Error loading favorites:', error);
    return [];
  }
};

export const saveFavorites = (favoriteIds: number[], masjids: any[]): void => {
  try {
    const favorites: SavedFavorite[] = favoriteIds.map(id => {
      const masjid = masjids.find(m => m.id === id);
      return {
        id,
        name: masjid?.name || `Masjid ${id}`,
        savedAt: new Date().toISOString()
      };
    });
    
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    console.log(`💾 Saved ${favorites.length} favorites to storage`);
  } catch (error) {
    console.error('Error saving favorites:', error);
  }
};

export const addToFavorites = (id: number, masjidName: string): void => {
  try {
    const currentFavorites = getFavorites();
    if (!currentFavorites.includes(id)) {
      const saved = localStorage.getItem(FAVORITES_KEY);
      const favorites: SavedFavorite[] = saved ? JSON.parse(saved) : [];
      
      favorites.push({
        id,
        name: masjidName,
        savedAt: new Date().toISOString()
      });
      
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      console.log(`⭐ Added "${masjidName}" to favorites`);
    }
  } catch (error) {
    console.error('Error adding to favorites:', error);
  }
};

export const removeFromFavorites = (id: number): void => {
  try {
    const saved = localStorage.getItem(FAVORITES_KEY);
    if (saved) {
      const favorites: SavedFavorite[] = JSON.parse(saved);
      const updated = favorites.filter(fav => fav.id !== id);
      
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      console.log(`💔 Removed masjid ${id} from favorites`);
    }
  } catch (error) {
    console.error('Error removing from favorites:', error);
  }
};

export const clearAllFavorites = (): void => {
  try {
    localStorage.removeItem(FAVORITES_KEY);
    console.log('🧹 Cleared all favorites');
  } catch (error) {
    console.error('Error clearing favorites:', error);
  }
};
