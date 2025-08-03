
import { PrayerTimesGrid } from './PrayerTimesGrid';
import { CountdownBlocks } from './CountdownBlocks';
import { useIslamicDate } from '@/hooks/useIslamicDate';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';

interface SalaahHeaderProps {
  currentData: any;
  backgroundImage: string;
  imageOpacity: number;
  onDoubleClick: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onOpacityChange: (value: number[]) => void;
  onTimeBlockClick?: (prayerName: string, time: string) => void;
}

export const SalaahHeader = ({ 
  currentData, 
  backgroundImage, 
  imageOpacity = 60, // Default to 60%
  onDoubleClick, 
  onDragOver, 
  onDrop,
  onOpacityChange,
  onTimeBlockClick
}: SalaahHeaderProps) => {
  const { islamicDate } = useIslamicDate();
  const navigate = useNavigate();

  return (
    <header 
      className="relative min-h-screen overflow-hidden transition-all duration-700 ease-out cursor-pointer"
      onDoubleClick={onDoubleClick}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-slate-950/40 z-10 backdrop-blur-[0.5px]"></div>
        <img 
          src={backgroundImage} 
          alt="Zambia landscape"
          className="w-full h-full object-cover transition-opacity duration-500"
          style={{ 
            opacity: imageOpacity / 100,
            imageRendering: 'crisp-edges'
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-8 relative z-20 h-full flex flex-col justify-center">
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white drop-shadow-2xl">
            ZAMBIA SALAAH TIMES
          </h1>
          <p className="text-xl md:text-2xl text-amber-400 font-medium drop-shadow-lg">
            {currentData.name} • {currentData.date}
          </p>
          <p className="text-lg text-amber-300/80 mt-2 drop-shadow-lg">
            {islamicDate}
          </p>
        </div>

        <PrayerTimesGrid 
          currentData={currentData} 
          onTimeBlockClick={onTimeBlockClick}
        />
        <CountdownBlocks 
          currentData={currentData} 
          backgroundImage={backgroundImage} 
          imageOpacity={imageOpacity} 
        />
        
        {/* Masjid Times Button */}
        <div className="mt-8 text-center">
          <Button 
            onClick={() => navigate('/welcome')}
            className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-8 py-4 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            CLICK FOR MASJID TIMES
          </Button>
        </div>
      </div>
    </header>
  );
};
