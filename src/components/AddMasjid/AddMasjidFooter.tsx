
import { Button } from '@/components/ui/button';
import { Plus, X, Loader2 } from 'lucide-react';

interface AddMasjidFooterProps {
  onCancel: () => void;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting?: boolean;
}

export const AddMasjidFooter = ({ onCancel, onSubmit, isSubmitting = false }: AddMasjidFooterProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        disabled={isSubmitting}
        className="flex-1 bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white"
      >
        <X className="w-4 h-4 mr-2" />
        Cancel
      </Button>
      <Button
        type="submit"
        disabled={isSubmitting}
        className="flex-1 bg-amber-500 hover:bg-amber-600 text-black font-medium"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Plus className="w-4 h-4 mr-2" />
            Add Masjid
          </>
        )}
      </Button>
    </div>
  );
};
