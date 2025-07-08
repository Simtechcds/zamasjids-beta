
import { useState } from 'react';
import { Lightbulb, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const ProTip = () => {
  const [showTip, setShowTip] = useState(false);

  return (
    <>
      {/* Pro Tip Icon */}
      <div className="fixed bottom-6 right-6 z-20">
        <Button
          onClick={() => setShowTip(true)}
          className="bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-full p-3 shadow-lg"
        >
          <Lightbulb className="w-6 h-6" />
        </Button>
      </div>

      {/* Pro Tip Popup */}
      {showTip && (
        <div className="fixed inset-0 z-30 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 max-w-md w-full border border-white/20">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-2">
                <Lightbulb className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-amber-300">Pro Tips</h3>
              </div>
              <Button 
                onClick={() => setShowTip(false)}
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="space-y-3 text-white/80 text-sm">
              <p>💡 <strong>Background Images:</strong> Double-click the header to change background images or drag & drop your own photos</p>
              <p>🌍 <strong>Region Settings:</strong> Double-click the region buttons area to customize which regions are visible</p>
              <p>🎨 <strong>Image Opacity:</strong> Use the intensity slider in the image panel to adjust background transparency</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
