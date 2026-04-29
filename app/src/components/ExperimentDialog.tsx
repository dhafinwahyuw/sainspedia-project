import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Zap, Rocket, Clock, CheckCircle2, Lightbulb, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { experiments } from '@/data/experiments';

interface ExperimentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  experimentId: string | null;
}

export default function ExperimentDialog({ open, onOpenChange, experimentId }: ExperimentDialogProps) {
  const { i18n } = useTranslation();
  const isIndonesian = i18n.language === 'id';

  const experiment = experiments.find(e => e.id === experimentId);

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

  if (!open || !experiment) return null;

  const Icon = experiment.icon === 'zap' ? Zap : Rocket;
  
  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'easy': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'hard': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      
      {/* Dialog */}
      <div className="relative w-full max-w-3xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-slate-100 dark:border-gray-800 z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-gray-800 flex items-center justify-between shrink-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center">
              <Icon className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isIndonesian ? experiment.titleId : experiment.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Step-by-step Guide
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onOpenChange(false)}
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-gray-800 rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
          
          {/* Hero & Info */}
          <div className="space-y-6">
            <div className="aspect-video w-full rounded-2xl overflow-hidden card-shadow">
              <img 
                src={experiment.image} 
                alt={experiment.title} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Badge className={`px-3 py-1 text-xs font-semibold uppercase tracking-wide border-0 ${getDifficultyColor(experiment.difficulty)}`}>
                {experiment.difficulty}
              </Badge>
              <Badge variant="outline" className="px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 gap-1.5 border-slate-200 dark:border-gray-700">
                <Clock className="w-3.5 h-3.5" />
                {isIndonesian ? experiment.durationId : experiment.duration}
              </Badge>
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
              {isIndonesian ? experiment.descriptionId : experiment.description}
            </p>
          </div>

          {/* Materials */}
          <div className="bg-slate-50 dark:bg-gray-800/50 rounded-2xl p-6 border border-slate-100 dark:border-gray-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <div className="w-1 h-5 bg-blue-500 rounded-full"/>
              {isIndonesian ? 'Bahan-bahan' : 'Materials Needed'}
            </h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {(isIndonesian ? experiment.materialsId : experiment.materials).map((item, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Safety Warning */}
          <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 rounded-2xl p-4 flex gap-4">
            <div className="bg-amber-100 dark:bg-amber-900/30 w-10 h-10 rounded-full flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-amber-600 dark:text-amber-500" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-800 dark:text-amber-400 mb-1">
                {isIndonesian ? 'Peringatan Keselamatan' : 'Safety First'}
              </h4>
              <p className="text-sm text-amber-700 dark:text-amber-300/80 leading-relaxed">
                {isIndonesian ? experiment.safetyNoteId : experiment.safetyNote}
              </p>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {isIndonesian ? 'Instruksi Langkah demi Langkah' : 'Step-by-Step Instructions'}
            </h3>
            
            <div className="space-y-4">
              {experiment.steps.map((step) => (
                <div key={step.step} className="group relative pl-8 pb-4 last:pb-0">
                  {/* Vertical Line */}
                  <div className="absolute left-[11px] top-8 bottom-0 w-px bg-slate-200 dark:bg-gray-800 group-last:hidden" />
                  
                  {/* Step Number Bubble */}
                  <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center ring-4 ring-white dark:ring-gray-900">
                    {step.step}
                  </div>

                  {/* Card */}
                  <div className="bg-white dark:bg-gray-800 border border-slate-100 dark:border-gray-700 rounded-xl p-5 hover:border-blue-200 dark:hover:border-blue-800 transition-colors shadow-sm">
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                      {isIndonesian ? step.titleId : step.title}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-3">
                      {isIndonesian ? step.descriptionId : step.description}
                    </p>
                    
                    {(step.tip || step.tipId) && (
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 flex gap-3 items-start">
                        <Lightbulb className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
                        <p className="text-xs text-blue-700 dark:text-blue-300 italic">
                          <span className="font-semibold not-italic mr-1">Tip:</span>
                          {isIndonesian ? step.tipId : step.tip}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
