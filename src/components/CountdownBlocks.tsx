
interface CountdownBlocksProps {
  currentData: any;
  backgroundImage: string;
  imageOpacity: number;
}

export const CountdownBlocks = ({ currentData, backgroundImage, imageOpacity }: CountdownBlocksProps) => {
  return (
    <>
      {/* Desktop - Three blocks side by side: Sehri, Upcoming, Iftar */}
      <div className="hidden lg:grid grid-cols-3 gap-4 mb-8">
        {/* Sehri Block - Always visible on desktop */}
        <div className="bg-slate-950/80 backdrop-blur-md rounded-2xl p-4 text-center border-2 border-teal-600 ring-2 ring-teal-600/50 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0" style={{ opacity: imageOpacity / 100 * 0.3 }}>
            <img 
              src={backgroundImage} 
              alt="Sehri" 
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="relative z-10">
            <div className="mb-2">
              <div className="bg-teal-700 text-white inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold">
                <span>LIVE SEHRI</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-1 text-teal-200 drop-shadow-lg">Suhoor Ends</h3>
            <div className="text-2xl font-bold text-white/80 mb-2">
              {currentData.sehri.countdown}
            </div>
            <div className="rounded-xl border-2 p-2 backdrop-blur-sm shadow-md border-teal-300 bg-white/10">
              <div className="text-lg font-bold text-white">
                {currentData.sehri.time}
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Prayer Block */}
        <div className="bg-slate-950/80 backdrop-blur-md rounded-2xl p-4 text-center border-2 border-amber-400 ring-2 ring-amber-400/50 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0" style={{ opacity: imageOpacity / 100 * 0.3 }}>
            <img 
              src={backgroundImage} 
              alt="Upcoming Prayer" 
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="relative z-10">
            <div className="mb-2">
              <div className="bg-amber-500 text-slate-950 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold">
                <span>UPCOMING TIME</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-1 text-white drop-shadow-lg">{currentData.upcoming.name}</h3>
            <div className="text-2xl font-bold text-white/80 mb-2">
              {currentData.upcoming.countdown}
            </div>
            <div className="rounded-xl border-2 p-2 backdrop-blur-sm shadow-md border-amber-300 bg-white/10">
              <div className="text-lg font-bold text-white">
                {currentData.upcoming.time}
              </div>
            </div>
          </div>
        </div>

        {/* Iftar Block - Always visible on desktop */}
        <div className="bg-slate-950/80 backdrop-blur-md rounded-2xl p-4 text-center border-2 border-purple-400 ring-2 ring-purple-400/50 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0" style={{ opacity: imageOpacity / 100 * 0.3 }}>
            <img 
              src={backgroundImage} 
              alt="Iftar" 
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="relative z-10">
            <div className="mb-2">
              <div className="bg-purple-800 text-white inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold">
                <span>LIVE IFTAR</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-1 text-purple-200 drop-shadow-lg">Maghrib</h3>
            <div className="text-2xl font-bold text-white/80 mb-2">
              {currentData.iftar.countdown}
            </div>
            <div className="rounded-xl border-2 p-2 backdrop-blur-sm shadow-md border-purple-300 bg-white/10">
              <div className="text-lg font-bold text-white">
                {currentData.iftar.time}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet - Two blocks side by side: Upcoming and Dynamic Sehri/Iftar */}
      <div className="hidden md:grid lg:hidden grid-cols-2 gap-4 mb-6">
        {/* Upcoming Prayer Block */}
        <div className="bg-slate-950/80 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-amber-400 ring-2 ring-amber-400/50 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0" style={{ opacity: imageOpacity / 100 * 0.3 }}>
            <img 
              src={backgroundImage} 
              alt="Upcoming Prayer" 
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="relative z-10">
            <div className="mb-3">
              <div className="bg-amber-500 text-slate-950 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold">
                <span>UPCOMING TIME</span>
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">{currentData.upcoming.name}</h3>
            <div className="text-3xl font-bold text-white/80 mb-4">
              {currentData.upcoming.countdown}
            </div>
            <div className="rounded-2xl border-2 p-4 backdrop-blur-sm shadow-md border-amber-300 bg-white/10">
              <div className="text-xl font-bold text-white">
                {currentData.upcoming.time}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Sehri/Iftar Block */}
        {(() => {
          const now = new Date();
          const currentHour = now.getHours();
          
          if (currentHour < 18) {
            // Show Iftar block
            return (
              <div className="bg-slate-950/80 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-purple-400 ring-2 ring-purple-400/50 relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0" style={{ opacity: imageOpacity / 100 * 0.3 }}>
                  <img 
                    src={backgroundImage} 
                    alt="Iftar" 
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
                <div className="relative z-10">
                  <div className="mb-3">
                    <div className="bg-purple-800 text-white inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold">
                      <span>LIVE IFTAR</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-purple-200">Maghrib</h3>
                  <div className="text-3xl font-bold text-white/80 mb-4">
                    {currentData.iftar.countdown}
                  </div>
                  <div className="rounded-2xl border-2 p-4 backdrop-blur-sm shadow-md border-purple-300 bg-white/10">
                    <div className="text-xl font-bold text-white">
                      {currentData.iftar.time}
                    </div>
                  </div>
                </div>
              </div>
            );
          } else {
            // Show Sehri block
            return (
              <div className="bg-slate-950/80 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-teal-600 ring-2 ring-teal-600/50 relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0" style={{ opacity: imageOpacity / 100 * 0.3 }}>
                  <img 
                    src={backgroundImage} 
                    alt="Sehri" 
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
                <div className="relative z-10">
                  <div className="mb-3">
                    <div className="bg-teal-700 text-white inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold">
                      <span>LIVE SEHRI</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-teal-200">Suhoor Ends</h3>
                  <div className="text-3xl font-bold text-white/80 mb-4">
                    {currentData.sehri.countdown}
                  </div>
                  <div className="rounded-2xl border-2 p-4 backdrop-blur-sm shadow-md border-teal-300 bg-white/10">
                    <div className="text-xl font-bold text-white">
                      {currentData.sehri.time}
                    </div>
                  </div>
                </div>
              </div>
            );
          }
        })()}
      </div>

      {/* Mobile - Two blocks side by side: Upcoming and Dynamic Sehri/Iftar */}
      <div className="md:hidden grid grid-cols-2 gap-3 mb-6">
        {/* Upcoming Prayer Block */}
        <div className="bg-slate-950/80 backdrop-blur-md rounded-2xl p-4 text-center border-2 border-amber-400 ring-2 ring-amber-400/50 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0" style={{ opacity: imageOpacity / 100 * 0.3 }}>
            <img 
              src={backgroundImage} 
              alt="Upcoming Prayer" 
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div className="relative z-10">
            <div className="mb-2">
              <div className="bg-amber-500 text-slate-950 inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold">
                <span>UPCOMING</span>
              </div>
            </div>
            <h3 className="text-sm font-semibold mb-1 text-white">{currentData.upcoming.name}</h3>
            <div className="text-lg font-bold text-white/80 mb-2">
              {currentData.upcoming.countdown}
            </div>
            <div className="rounded-xl border-2 p-2 backdrop-blur-sm shadow-md border-amber-300 bg-white/10">
              <div className="text-sm font-bold text-white">
                {currentData.upcoming.time}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Sehri/Iftar Block */}
        {(() => {
          const now = new Date();
          const currentHour = now.getHours();
          
          if (currentHour < 18) {
            // Show Iftar block
            return (
              <div className="bg-slate-950/80 backdrop-blur-md rounded-2xl p-4 text-center border-2 border-purple-400 ring-2 ring-purple-400/50 relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0" style={{ opacity: imageOpacity / 100 * 0.3 }}>
                  <img 
                    src={backgroundImage} 
                    alt="Iftar" 
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
                <div className="relative z-10">
                  <div className="mb-2">
                    <div className="bg-purple-800 text-white inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold">
                      <span>IFTAR</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold mb-1 text-purple-200">Maghrib</h3>
                  <div className="text-lg font-bold text-white/80 mb-2">
                    {currentData.iftar.countdown}
                  </div>
                  <div className="rounded-xl border-2 p-2 backdrop-blur-sm shadow-md border-purple-300 bg-white/10">
                    <div className="text-sm font-bold text-white">
                      {currentData.iftar.time}
                    </div>
                  </div>
                </div>
              </div>
            );
          } else {
            // Show Sehri block
            return (
              <div className="bg-slate-950/80 backdrop-blur-md rounded-2xl p-4 text-center border-2 border-teal-600 ring-2 ring-teal-600/50 relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0" style={{ opacity: imageOpacity / 100 * 0.3 }}>
                  <img 
                    src={backgroundImage} 
                    alt="Sehri" 
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
                <div className="relative z-10">
                  <div className="mb-2">
                    <div className="bg-teal-700 text-white inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold">
                      <span>SEHRI</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold mb-1 text-teal-200">Suhoor Ends</h3>
                  <div className="text-lg font-bold text-white/80 mb-2">
                    {currentData.sehri.countdown}
                  </div>
                  <div className="rounded-xl border-2 p-2 backdrop-blur-sm shadow-md border-teal-300 bg-white/10">
                    <div className="text-sm font-bold text-white">
                      {currentData.sehri.time}
                    </div>
                  </div>
                </div>
              </div>
            );
          }
        })()}
      </div>
    </>
  );
};
