
import { Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AddMasjidHeaderProps {
  onClose: () => void;
}

export const AddMasjidHeader = ({ onClose }: AddMasjidHeaderProps) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <div className="flex items-center gap-3">
        <div className="bg-amber-500/20 p-2 rounded-xl">
          <Plus className="w-6 h-6 text-amber-400" />
        </div>
        <h2 className="text-2xl font-bold text-white">Add New Masjid</h2>
      </div>
      <Button 
        onClick={onClose}
        variant="ghost"
        className="text-white hover:bg-white/20 rounded-full p-2"
      >
        <X className="w-6 h-6" />
      </Button>
    </div>
  );
};
