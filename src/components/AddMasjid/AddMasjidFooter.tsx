
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AddMasjidFooterProps {
  onCancel: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const AddMasjidFooter = ({ onCancel, onSubmit }: AddMasjidFooterProps) => {
  return (
    <>
      {/* Submit Section */}
      <div className="flex gap-4 justify-end pt-4">
        <Button
          type="button"
          onClick={onCancel}
          variant="ghost"
          className="text-white/70 hover:text-white hover:bg-white/10"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-medium px-8"
        >
          <Send className="w-4 h-4 mr-2" />
          Submit Masjid
        </Button>
      </div>

      <div className="mt-6 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
        <p className="text-amber-300 text-sm">
          <strong>Note:</strong> Your submission will be reviewed and added to our directory within 24-48 hours. 
          We may contact you via WhatsApp if additional information is needed.
        </p>
      </div>
    </>
  );
};
