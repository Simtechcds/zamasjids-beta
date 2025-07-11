
import { useState } from 'react';
import { Lightbulb, X, Info, Palette, Star, Filter, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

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
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 md:p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/20">
            <div className="flex justify-between items-center mb-4 md:mb-6">
              <div className="flex items-center space-x-2">
                <Lightbulb className="w-5 h-5 md:w-6 md:h-6 text-amber-400" />
                <h3 className="text-lg md:text-2xl font-bold text-amber-300">Zambia Times - User Guide</h3>
              </div>
              <Button 
                onClick={() => setShowTip(false)}
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
              >
                <X className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </div>
            
            <Tabs defaultValue="overview" className="w-full">
              {/* Mobile-optimized tab layout - 2 rows on small screens */}
              <TabsList className="grid w-full grid-cols-3 md:grid-cols-5 gap-1 mb-4 md:mb-6 bg-white/20 h-auto p-2">
                <TabsTrigger 
                  value="overview" 
                  className="text-xs md:text-sm text-white data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900 py-2 px-2 md:px-3"
                >
                  Overview
                </TabsTrigger>
                <TabsTrigger 
                  value="navigation" 
                  className="text-xs md:text-sm text-white data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900 py-2 px-2 md:px-3"
                >
                  Navigate
                </TabsTrigger>
                <TabsTrigger 
                  value="colors" 
                  className="text-xs md:text-sm text-white data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900 py-2 px-2 md:px-3"
                >
                  Colors
                </TabsTrigger>
                <TabsTrigger 
                  value="filtering" 
                  className="text-xs md:text-sm text-white data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900 py-2 px-2 md:px-3 col-span-1 md:col-span-1"
                >
                  Filter
                </TabsTrigger>
                <TabsTrigger 
                  value="features" 
                  className="text-xs md:text-sm text-white data-[state=active]:bg-amber-500 data-[state=active]:text-slate-900 py-2 px-2 md:px-3 col-span-2 md:col-span-1"
                >
                  Features
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4 text-white/90">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Info className="w-5 h-5 text-blue-400" />
                    <h4 className="font-bold text-lg">Welcome to Zambia Times</h4>
                  </div>
                  <div className="space-y-3 text-sm">
                    <p>📍 <strong>What is this site?</strong> Zambia Times displays Islamic prayer times for all regions across Zambia, with accurate timings for Fajr, Dhuhr, Asr, and Isha prayers.</p>
                    <p>🕌 <strong>Masjid Directory:</strong> Browse hundreds of masjids across Zambia's 10 provinces with their daily prayer schedules.</p>
                    <p>⏰ <strong>Live Updates:</strong> Prayer times update automatically based on the current date - today's times are always displayed.</p>
                    <p>🌍 <strong>Regional Coverage:</strong> Complete coverage of all Zambian provinces including Lusaka, Copperbelt, Eastern, Southern, and more.</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="navigation" className="space-y-4 text-white/90">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-5 h-5 text-green-400" />
                    <h4 className="font-bold text-lg">How to Navigate</h4>
                  </div>
                  <div className="space-y-3 text-sm">
                    <p>🏠 <strong>Header Section:</strong> Shows current region's prayer times with beautiful background images. Double-click to change backgrounds!</p>
                    <p>🎯 <strong>Region Buttons:</strong> Click any region button to switch between provinces. Double-click the buttons area to customize which regions are visible.</p>
                    <p>📱 <strong>Responsive Design:</strong> Works perfectly on mobile phones, tablets, and desktop computers.</p>
                    <p>🖼️ <strong>Custom Images:</strong> Drag & drop your own photos onto the header to personalize backgrounds.</p>
                    <p>🔧 <strong>Settings Panel:</strong> Use the slider to adjust background image transparency/intensity.</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="colors" className="space-y-4 text-white/90">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Palette className="w-5 h-5 text-purple-400" />
                    <h4 className="font-bold text-lg">Color System Guide</h4>
                  </div>
                  <div className="space-y-4 text-sm">
                    <div>
                      <h5 className="font-semibold mb-2">Prayer Time Colors:</h5>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-gradient-to-r from-[#2A3B29] to-[#3B4D3A] p-2 rounded text-center">
                          <span className="text-white font-medium">Fajr - Dark Green</span>
                        </div>
                        <div className="bg-gradient-to-r from-[#6B5D42] to-[#8C7C58] p-2 rounded text-center">
                          <span className="text-white font-medium">Dhuhr - Golden Brown</span>
                        </div>
                        <div className="bg-gradient-to-r from-[#6B453C] to-[#875F52] p-2 rounded text-center">
                          <span className="text-white font-medium">Asr - Warm Brown</span>
                        </div>
                        <div className="bg-gradient-to-r from-[#3A2F3F] to-[#4B4155] p-2 rounded text-center">
                          <span className="text-white font-medium">Isha - Dark Purple</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2">Province Badge Colors:</h5>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-emerald-100 text-emerald-900 p-2 rounded text-center border border-emerald-200">
                          <span className="font-semibold">Lusaka - Dark Green</span>
                        </div>
                        <div className="bg-red-100 text-red-900 p-2 rounded text-center border border-red-200">
                          <span className="font-semibold">Eastern - Dark Red</span>
                        </div>
                        <div className="bg-blue-100 text-blue-900 p-2 rounded text-center border border-blue-200">
                          <span className="font-semibold">Southern - Dark Blue</span>
                        </div>
                        <div className="bg-amber-100 text-amber-800 p-2 rounded text-center border border-amber-200">
                          <span className="font-medium">Other Provinces</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="filtering" className="space-y-4 text-white/90">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Filter className="w-5 h-5 text-orange-400" />
                    <h4 className="font-bold text-lg">Prayer Time Filtering</h4>
                  </div>
                  <div className="space-y-3 text-sm">
                    <p>🔍 <strong>Smart Filtering:</strong> In the Masjids section, use the "Filter by Prayer" tab to find masjids by specific prayer times.</p>
                    <p>⏰ <strong>Time-Based Groups:</strong> Prayer times are automatically grouped - only times available today are shown in filters.</p>
                    <p>📅 <strong>Daily Updates:</strong> Filter options update automatically each day to show only current prayer times.</p>
                    <p>🎯 <strong>How to Filter:</strong></p>
                    <div className="ml-4 space-y-1">
                      <p>1. Go to the Masjids section</p>
                      <p>2. Click the "Filter by Prayer" tab</p>
                      <p>3. Expand a prayer time (Fajr, Dhuhr, Asr, or Isha)</p>
                      <p>4. Select a specific time to see all masjids with that timing</p>
                      <p>5. Click the X button to clear filters</p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="features" className="space-y-4 text-white/90">
                <div className="space-y-4">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Star className="w-5 h-5 text-yellow-400" />
                      <h4 className="font-bold text-lg">Favorites System</h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <p>⭐ <strong>Mark Favorites:</strong> Click the star icon on any masjid card to add it to your favorites.</p>
                      <p>📋 <strong>View Favorites:</strong> Use the "Preferred" tab in the Masjids section to see only your favorite masjids.</p>
                      <p>💾 <strong>Persistent Storage:</strong> Your favorites are remembered between sessions.</p>
                    </div>
                  </div>

                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-5 h-5 text-cyan-400" />
                      <h4 className="font-bold text-lg">Additional Features</h4>
                    </div>
                    <div className="space-y-2 text-sm">
                      <p>🔄 <strong>Auto-Refresh:</strong> Prayer times automatically update daily at midnight.</p>
                      <p>📱 <strong>Mobile-First:</strong> Optimized for mobile use with touch-friendly controls.</p>
                      <p>🎨 <strong>Customization:</strong> Personalize backgrounds and adjust transparency to your preference.</p>
                      <p>🗺️ <strong>Complete Coverage:</strong> All 10 provinces of Zambia with hundreds of masjids included.</p>
                      <p>💡 <strong>Smart Design:</strong> Color-coded prayer times and provinces for easy identification.</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      )}
    </>
  );
};
