
import { Badge } from './ui/badge';
import { useNavigate } from 'react-router-dom';

export const Footer = () => {
  const navigate = useNavigate();

  const handleBetaClick = () => {
    navigate('/dashboard');
  };

  return (
    <footer className="bg-gradient-to-r from-slate-900 to-slate-800 border-t border-amber-400/30 py-8 mt-16 relative z-30">
      <div className="container mx-auto px-4 text-center space-y-3">
        <Badge 
          variant="outline" 
          className="bg-[#3B4D3A] text-white border-[#2A3529] font-normal text-sm px-4 py-1 shadow-lg cursor-pointer transition-all duration-300 hover:bg-amber-400 hover:text-slate-900 hover:border-amber-500"
          onClick={handleBetaClick}
        >
          BETA VERSION
        </Badge>
        <p className="text-slate-300 text-sm">
          © 2025 • <span className="text-amber-400 font-medium">www.zamasjdis.com</span> • All Rights Reserved
        </p>
      </div>
    </footer>
  );
};
