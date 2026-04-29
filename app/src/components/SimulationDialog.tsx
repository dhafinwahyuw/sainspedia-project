import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Gamepad2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SolarSystemSimulation from './simulations/SolarSystem';

interface SimulationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SimulationDialog({ open, onOpenChange }: SimulationDialogProps) {
  const { t } = useTranslation();

  // Prevent body scroll when dialog is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // ESC to close
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      {/* Dialog */}
      <div className="absolute inset-0 bg-gray-900 flex flex-col z-10">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">
                {t('simulation.solarSystem.title')}
              </h2>
              <p className="text-sm text-gray-400">
                {t('simulation.solarSystem.subtitle')}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onOpenChange(false)}
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <SolarSystemSimulation />
        </div>
      </div>
    </div>
  );
}
