import { Badge } from './ui/badge';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-900 to-slate-800 border-t border-amber-400/30 py-8 mt-16">
      <div className="container mx-auto px-4 text-center space-y-3">
        <Badge 
          variant="outline" 
          className="bg-amber-500/90 text-slate-900 border-amber-400 font-medium text-sm px-4 py-1"
        >
          ⚠️ BETA VERSION - EXPECT ERRORS
        </Badge>
        <p className="text-slate-300 text-sm">
          © 2025 • <span className="text-amber-400 font-medium">www.zamasjdis.com</span> • All Rights Reserved
        </p>
      </div>
    </footer>
  );
};