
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
    <div className={`w-full max-w-2xl mx-auto ${className}`}>
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 shadow-lg">
        <div className="relative flex items-center">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-600 w-5 h-5" />
          <Input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder={placeholder}
            className="pl-12 pr-12 py-3 bg-transparent border-none text-slate-800 placeholder:text-slate-500 focus:outline-none focus:ring-0 text-base"
          />
          {query && (
            <Button
              onClick={handleClear}
              variant="ghost"
              size="sm"
              className="absolute right-2 p-2 hover:bg-white/20 text-slate-600 hover:text-slate-800"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
      
      {query && (
        <div className="mt-2 text-center">
          <span className="text-sm text-slate-600 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-1">
            Searching for: <span className="font-medium text-slate-800">"{query}"</span>
          </span>
        </div>
      )}
    </div>
  );
};
