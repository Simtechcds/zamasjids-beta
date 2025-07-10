import { Badge } from './ui/badge';

export const BetaVersion = () => {
  return (
    <div className="fixed top-4 left-4 z-50">
      <Badge 
        variant="outline" 
        className="bg-amber-500/90 text-amber-900 border-amber-600 font-bold text-xs px-3 py-1 shadow-lg backdrop-blur-sm"
      >
        BETA VERSION
      </Badge>
    </div>
  );
};