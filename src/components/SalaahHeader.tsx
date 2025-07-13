
import { PrayerTimesGrid } from './PrayerTimesGrid';
import { CountdownBlocks } from './CountdownBlocks';

interface SalaahHeaderProps {
  currentData: any;
  backgroundImage: string;
  imageOpacity: number;
  onDoubleClick: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onOpacityChange: (value: number[]) => void;
  onTimeBlockClick?: (prayer: string, time: string) => void;
}

export const SalaahHeader = ({ 
  currentData, 
  backgroundImage, 
  imageOpacity, 
  onDoubleClick, 
  onDragOver, 
  onDrop, 
  onOpacityChange,
  onTimeBlockClick 
}: SalaahHeaderProps) => {
  const handleBetaClick = () => {
    window.location.href = '/dashboard';
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
          opacity: imageOpacity / 100
        }}
        onDoubleClick={onDoubleClick}
        onDragOver={onDragOver}
        onDrop={onDrop}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-950/60" />
      
      {/* Content */}
      <div className="relative z-10 px-4 md:px-6 lg:px-8 pt-8 pb-12">
        {/* Header */}
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-2xl">
                Zambia Times
              </h1>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2">
                <p className="text-lg md:text-xl text-amber-300 drop-shadow-lg">
                  {currentData.date}
                </p>
                <p className="text-lg md:text-xl text-amber-300 drop-shadow-lg">
                  {currentData.hijri}
                </p>
              </div>
            </div>
            
            {/* Beta Version Badge */}
            <button 
              onClick={handleBetaClick}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 hover:scale-105 shadow-lg"
            >
              Beta Version
            </button>
          </div>

          {/* Countdown Blocks */}
          <CountdownBlocks 
            currentData={currentData}
            backgroundImage={backgroundImage}
            imageOpacity={imageOpacity}
          />

          {/* Prayer Times Grid */}
          <PrayerTimesGrid 
            currentData={currentData}
            onTimeBlockClick={onTimeBlockClick}
          />
        </div>
      </div>
    </div>
  );
};
