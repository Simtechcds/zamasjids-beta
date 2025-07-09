
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const WelcomeHeader = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="text-center mb-12">
      <div className="flex items-center justify-center mb-6">
        <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-full shadow-lg">
          <img 
            src="/lovable-uploads/8d576b2d-5d89-4d8d-b159-a0b94b54de16.png" 
            alt="Zambia Salaah Times Logo" 
            className="w-16 h-16 object-contain"
          />
        </div>
      </div>
      
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="group mb-4 transition-all duration-300 hover:scale-105"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-2 text-slate-800 group-hover:text-amber-600 transition-colors duration-300">
          Welcome to Zambia Salaah Times
        </h1>
        <div className="flex items-center justify-center">
          {isExpanded ? (
            <ChevronUp className="w-6 h-6 text-slate-600" />
          ) : (
            <ChevronDown className="w-6 h-6 text-slate-600" />
          )}
        </div>
      </button>
      
      <div className="mb-4">
        <p className="text-xl md:text-2xl text-slate-600 font-medium">
          Discover and bookmark your preferred masjids
        </p>
      </div>
      
      {isExpanded && (
        <div className="animate-fade-in">
          <p className="text-lg text-slate-500 max-w-4xl mx-auto leading-relaxed">
            Your trusted source for daily, accurate Salaah times across Zambia's regions and masjids. 
            Instantly access prayer times, filter by specific prayers, and save your favorite masjids — 
            all through a clean, responsive interface built for every device.
          </p>
          <p className="text-lg text-slate-500 font-semibold mt-4">
            Stay connected. Stay on time.
          </p>
        </div>
      )}
    </div>
  );
};
