import { Badge } from './ui/badge';

export const BetaVersion = () => {
  return (
    <div className="relative">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 border-t border-amber-400/30 py-2">
        <div className="container mx-auto px-4 text-center">
          <Badge 
            variant="outline" 
            className="bg-red-600/90 text-white border-red-400 font-black text-sm px-4 py-2 shadow-lg backdrop-blur-sm"
          >
            ⚠️ BETA VERSION - EXPECT ERRORS
          </Badge>
        </div>
      </div>
    </div>
  );
};