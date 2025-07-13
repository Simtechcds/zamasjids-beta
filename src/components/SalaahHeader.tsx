
import { useNavigate } from 'react-router-dom';
import { Badge } from "@/components/ui/badge";

export const SalaahHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="text-center mb-6 md:mb-8">
      <div className="flex items-center justify-center gap-2 mb-4">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 bg-clip-text text-transparent">
          Salaah Times
        </h1>
        <Badge 
          variant="secondary" 
          className="text-xs cursor-pointer hover:bg-secondary/80 transition-colors"
          onClick={() => navigate('/dashboard')}
        >
          Beta Version
        </Badge>
      </div>
      <p className="text-lg md:text-xl text-white/80 font-medium">
        Accurate Prayer Times for Zambia
      </p>
      <p className="text-sm text-white/60 mt-2">
        Stay connected with your daily prayers across all regions
      </p>
    </div>
  );
};
