import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ZoomIn, 
  ZoomOut,
  Orbit,
  Type,
  Info,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';

interface Planet {
  name: string;
  nameId: string;
  color: string;
  size: number;
  distance: number;
  speed: number;
  angle: number;
  moons: number;
  temp: string;
  period: string;
  description: string;
}

const PLANETS: Planet[] = [
  { name: 'Mercury', nameId: 'Merkurius', color: '#8C8C8C', size: 6, distance: 60, speed: 4.1, angle: 0, moons: 0, temp: '167°C', period: '88 days', description: 'The smallest planet, closest to the Sun' },
  { name: 'Venus', nameId: 'Venus', color: '#E6E6B8', size: 10, distance: 85, speed: 1.6, angle: 45, moons: 0, temp: '464°C', period: '225 days', description: 'The hottest planet with thick atmosphere' },
  { name: 'Earth', nameId: 'Bumi', color: '#4A90D9', size: 11, distance: 115, speed: 1, angle: 90, moons: 1, temp: '15°C', period: '365 days', description: 'Our home, the only known planet with life' },
  { name: 'Mars', nameId: 'Mars', color: '#C1440E', size: 8, distance: 145, speed: 0.53, angle: 135, moons: 2, temp: '-65°C', period: '687 days', description: 'The Red Planet, target for exploration' },
  { name: 'Jupiter', nameId: 'Yupiter', color: '#D4A373', size: 28, distance: 200, speed: 0.08, angle: 180, moons: 95, temp: '-110°C', period: '12 years', description: 'The largest planet, a gas giant' },
  { name: 'Saturn', nameId: 'Saturnus', color: '#F4D03F', size: 24, distance: 260, speed: 0.03, angle: 225, moons: 146, temp: '-140°C', period: '29 years', description: 'Famous for its beautiful ring system' },
  { name: 'Uranus', nameId: 'Uranus', color: '#7DE3F4', size: 16, distance: 310, speed: 0.01, angle: 270, moons: 27, temp: '-195°C', period: '84 years', description: 'An ice giant that rotates on its side' },
  { name: 'Neptune', nameId: 'Neptunus', color: '#3B6CFF', size: 15, distance: 360, speed: 0.006, angle: 315, moons: 14, temp: '-200°C', period: '165 years', description: 'The windiest planet, deep blue ice giant' },
];

function adjustColor(color: string, amount: number): string {
  const hex = color.replace('#', '');
  const r = Math.max(0, Math.min(255, parseInt(hex.substring(0, 2), 16) + amount));
  const g = Math.max(0, Math.min(255, parseInt(hex.substring(2, 4), 16) + amount));
  const b = Math.max(0, Math.min(255, parseInt(hex.substring(4, 6), 16) + amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

export default function SolarSystemSimulation() {
  const { t, i18n } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  // UI state (for re-rendering controls only)
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [showOrbits, setShowOrbits] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);

  // Mutable refs for the animation loop — NO re-renders
  const anglesRef = useRef<number[]>(PLANETS.map(p => p.angle));
  const playingRef = useRef(true);
  const speedRef = useRef(1);
  const zoomRef = useRef(1);
  const showOrbitsRef = useRef(true);
  const showLabelsRef = useRef(true);
  const langRef = useRef(i18n.language);

  // Sync state → refs (cheap, no re-render cascade)
  useEffect(() => { playingRef.current = isPlaying; }, [isPlaying]);
  useEffect(() => { speedRef.current = speed; }, [speed]);
  useEffect(() => { zoomRef.current = zoom; }, [zoom]);
  useEffect(() => { showOrbitsRef.current = showOrbits; }, [showOrbits]);
  useEffect(() => { showLabelsRef.current = showLabels; }, [showLabels]);
  useEffect(() => { langRef.current = i18n.language; }, [i18n.language]);

  // Single animation loop — runs once, reads refs
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const z = zoomRef.current;
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Clear
      ctx.fillStyle = '#0B0F19';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Stars
      ctx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 200; i++) {
        const x = (i * 137.5) % canvas.width;
        const y = (i * 73.3) % canvas.height;
        const size = (i % 3) * 0.5 + 0.5;
        ctx.globalAlpha = (i % 5) * 0.15 + 0.2;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Sun
      const sunGrad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 30 * z);
      sunGrad.addColorStop(0, '#FFF7E6');
      sunGrad.addColorStop(0.2, '#FFD700');
      sunGrad.addColorStop(0.5, '#FFA500');
      sunGrad.addColorStop(1, 'rgba(255, 165, 0, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 30 * z, 0, Math.PI * 2);
      ctx.fill();

      // Sun glow
      const glowGrad = ctx.createRadialGradient(centerX, centerY, 15 * z, centerX, centerY, 50 * z);
      glowGrad.addColorStop(0, 'rgba(255, 215, 0, 0.4)');
      glowGrad.addColorStop(1, 'rgba(255, 215, 0, 0)');
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 50 * z, 0, Math.PI * 2);
      ctx.fill();

      // Orbits
      if (showOrbitsRef.current) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        for (const planet of PLANETS) {
          ctx.beginPath();
          ctx.arc(centerX, centerY, planet.distance * z, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Planets
      const angles = anglesRef.current;
      const lang = langRef.current;
      for (let i = 0; i < PLANETS.length; i++) {
        const planet = PLANETS[i];
        const rad = (angles[i] * Math.PI) / 180;
        const x = centerX + Math.cos(rad) * planet.distance * z;
        const y = centerY + Math.sin(rad) * planet.distance * z;

        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.arc(x + 2, y + 2, planet.size * z * 0.8, 0, Math.PI * 2);
        ctx.fill();

        // Body
        const pGrad = ctx.createRadialGradient(
          x - planet.size * z * 0.3, y - planet.size * z * 0.3, 0,
          x, y, planet.size * z
        );
        pGrad.addColorStop(0, planet.color);
        pGrad.addColorStop(1, adjustColor(planet.color, -40));
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(x, y, planet.size * z, 0, Math.PI * 2);
        ctx.fill();

        // Saturn rings
        if (planet.name === 'Saturn') {
          ctx.strokeStyle = 'rgba(244, 208, 63, 0.6)';
          ctx.lineWidth = 3 * z;
          ctx.beginPath();
          ctx.ellipse(x, y, planet.size * z * 2.2, planet.size * z * 0.6, rad + Math.PI / 4, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Labels
        if (showLabelsRef.current) {
          ctx.fillStyle = '#FFFFFF';
          ctx.font = `${10 * z}px Inter, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(lang === 'id' ? planet.nameId : planet.name, x, y + planet.size * z + 15 * z);
        }
      }
    };

    const animate = () => {
      // Update angles mutably — no setState
      if (playingRef.current) {
        const s = speedRef.current;
        const a = anglesRef.current;
        for (let i = 0; i < PLANETS.length; i++) {
          a[i] = (a[i] + PLANETS[i].speed * s) % 360;
        }
      }
      draw();
      animationRef.current = requestAnimationFrame(animate);
    };

    // Resize handler
    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w > 0 && h > 0) {
          canvas.width = w;
          canvas.height = h;
        }
      }
    };

    const container = canvas.parentElement;
    let resizeObserver: ResizeObserver | null = null;
    if (container) {
      resizeObserver = new ResizeObserver(resizeCanvas);
      resizeObserver.observe(container);
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    const resizeTimer = setTimeout(resizeCanvas, 100);

    // Start animation
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resizeCanvas);
      resizeObserver?.disconnect();
      clearTimeout(resizeTimer);
    };
  }, []); // Empty deps — runs once, reads refs

  // Click handler reads angles from ref
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const z = zoomRef.current;
    const angles = anglesRef.current;

    for (let i = 0; i < PLANETS.length; i++) {
      const planet = PLANETS[i];
      const rad = (angles[i] * Math.PI) / 180;
      const px = centerX + Math.cos(rad) * planet.distance * z;
      const py = centerY + Math.sin(rad) * planet.distance * z;
      const dist = Math.sqrt((clickX - px) ** 2 + (clickY - py) ** 2);

      if (dist < planet.size * z + 10) {
        setSelectedPlanet(planet);
        setIsPlaying(false);
        return;
      }
    }
  };

  const reset = () => {
    anglesRef.current = PLANETS.map(p => p.angle);
    setSpeed(1);
    setZoom(1);
    setIsPlaying(true);
    setSelectedPlanet(null);
  };

  return (
    <div className="w-full h-full flex flex-col lg:flex-row gap-4">
      {/* Canvas Container */}
      <div className="flex-1 relative bg-[#0B0F19] rounded-xl overflow-hidden">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className="absolute inset-0 w-full h-full cursor-crosshair"
        />
        
        {/* Controls Overlay */}
        <div className="absolute bottom-4 left-4 right-4 lg:right-auto lg:w-auto">
          <div className="bg-black/70 backdrop-blur-md rounded-xl p-4 flex flex-wrap items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-white hover:bg-white/20"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={reset}
              className="text-white hover:bg-white/20"
            >
              <RotateCcw className="w-5 h-5" />
            </Button>

            <div className="w-px h-6 bg-white/20" />

            <div className="flex items-center gap-2">
              <ZoomOut className="w-4 h-4 text-white/60" />
              <Slider
                value={[zoom]}
                onValueChange={([v]) => setZoom(v)}
                min={0.5}
                max={2}
                step={0.1}
                className="w-24"
              />
              <ZoomIn className="w-4 h-4 text-white/60" />
            </div>

            <div className="w-px h-6 bg-white/20" />

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Orbit className="w-4 h-4 text-white/60" />
                <Switch
                  checked={showOrbits}
                  onCheckedChange={setShowOrbits}
                />
              </div>
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-white/60" />
                <Switch
                  checked={showLabels}
                  onCheckedChange={setShowLabels}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Speed Control */}
        <div className="absolute top-4 right-4">
          <div className="bg-black/70 backdrop-blur-md rounded-xl p-3">
            <label className="text-white/60 text-xs mb-2 block">
              {t('simulation.solarSystem.speed')}
            </label>
            <Slider
              value={[speed]}
              onValueChange={([v]) => setSpeed(v)}
              min={0}
              max={5}
              step={0.5}
              className="w-32"
            />
            <span className="text-white text-xs mt-1 block">{speed}x</span>
          </div>
        </div>
      </div>

      {/* Planet Info Panel */}
      {selectedPlanet && (
        <div className="lg:w-80 bg-gray-900 rounded-2xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold text-white">
                {i18n.language === 'id' ? selectedPlanet.nameId : selectedPlanet.name}
              </h3>
              <p className="text-gray-400 text-sm">{selectedPlanet.description}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedPlanet(null)}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg">
              <Info className="w-5 h-5 text-[#3B6CFF]" />
              <div>
                <p className="text-gray-400 text-xs">{t('simulation.solarSystem.distance')}</p>
                <p className="text-white font-medium">{selectedPlanet.distance} million km</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg">
              <Orbit className="w-5 h-5 text-[#3B6CFF]" />
              <div>
                <p className="text-gray-400 text-xs">{t('simulation.solarSystem.orbitalPeriod')}</p>
                <p className="text-white font-medium">{selectedPlanet.period}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-orange-400 to-red-500" />
              <div>
                <p className="text-gray-400 text-xs">{t('simulation.solarSystem.temperature')}</p>
                <p className="text-white font-medium">{selectedPlanet.temp}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg">
              <div className="w-5 h-5 rounded-full bg-gray-600 flex items-center justify-center text-xs text-white">
                {selectedPlanet.moons}
              </div>
              <div>
                <p className="text-gray-400 text-xs">{t('simulation.solarSystem.moons')}</p>
                <p className="text-white font-medium">{selectedPlanet.moons} moon{selectedPlanet.moons !== 1 ? 's' : ''}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
