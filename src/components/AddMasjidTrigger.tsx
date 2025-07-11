
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AddMasjidPanel } from './AddMasjidPanel';

export const AddMasjidTrigger = () => {
  const [showPanel, setShowPanel] = useState(false);

  return (
    <>
      {/* Floating Add Button */}
      <div className="fixed bottom-6 left-6 z-20">
        <Button
          onClick={() => setShowPanel(true)}
          className="bg-green-500 hover:bg-green-600 text-white rounded-full p-3 shadow-lg"
          title="Add New Masjid"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>

      {/* Add Masjid Panel */}
      {showPanel && (
        <AddMasjidPanel onClose={() => setShowPanel(false)} />
      )}
    </>
  );
};
