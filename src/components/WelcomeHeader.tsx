
import { Building } from 'lucide-react';

export const WelcomeHeader = () => {
  return (
    <div className="text-center mb-12">
      <div className="flex items-center justify-center mb-6">
        <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-4 rounded-full shadow-lg">
          <Building className="w-12 h-12 text-white" />
        </div>
      </div>
      
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-slate-800">
        Welcome to Zambia Salaah Times
      </h1>
      
      <p className="text-xl md:text-2xl text-slate-600 font-medium mb-4">
        Find and favorite your local masjids
      </p>
      
      <p className="text-lg text-slate-500 max-w-4xl mx-auto leading-relaxed">
        Build a modern, responsive web application for displaying Islamic prayer times across multiple mosques (masjids). 
        The app features a glassmorphic design with prayer-specific color theming, three-tab navigation, and advanced filtering capabilities. 
        Users can view all masjids, filter by specific prayer times, and maintain a personal favorites collection.
      </p>
    </div>
  );
};
