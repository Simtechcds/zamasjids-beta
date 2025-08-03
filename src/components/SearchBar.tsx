
import { useState, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar = ({ 
  onSearch, 
  placeholder = "Search masjids by name, area, city, or province...",
  className = ""
}: SearchBarProps) => {
  const [query, setQuery] = useState('');

  const handleSearch = useCallback((value: string) => {
    setQuery(value);
    onSearch(value);
  }, [onSearch]);

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <div className={`w-full max-w-4xl mx-auto ${className}`}>
      <div className="bg-slate-800/90 backdrop-blur-md border border-slate-700/50 rounded-2xl p-3 shadow-xl">
        <div className="relative flex items-center">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <Input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder={placeholder}
            className="pl-12 pr-12 py-4 bg-transparent border-none text-white placeholder:text-slate-400 focus:outline-none focus:ring-0 text-base"
          />
          {query && (
            <Button
              onClick={handleClear}
              variant="ghost"
              size="sm"
              className="absolute right-2 p-2 hover:bg-slate-700/50 text-slate-400 hover:text-white rounded-lg"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
      
      {query && (
        <div className="mt-2 text-center">
          <span className="text-sm text-white bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-1">
            Searching for: <span className="font-medium text-white">"{query}"</span>
          </span>
        </div>
      )}
    </div>
  );
};
