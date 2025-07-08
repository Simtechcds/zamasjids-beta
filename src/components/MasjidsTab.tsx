
import { MasjidCard } from './MasjidCard';
import { Masjid } from '@/hooks/useMasjidData';

interface MasjidsTabProps {
  masjids: Masjid[];
  onToggleFavorite: (id: number) => void;
}

export const MasjidsTab = ({ masjids, onToggleFavorite }: MasjidsTabProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {masjids.map((masjid) => (
        <MasjidCard 
          key={masjid.id} 
          masjid={masjid} 
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};
