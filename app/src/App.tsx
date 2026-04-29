import { useEffect, useRef, useState, useMemo, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  FlaskConical, 
  Microscope, 
  Telescope, 
  ArrowRight, 
  Zap, 
  Rocket, 
  Menu,
  X,
  Gamepad2,
  Loader2,
  Star,
  Calendar,
  Sparkles,
  TrendingUp,
  Lightbulb,
  Sun,
  Moon,
  Languages,
  Bookmark,
  BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useNASA } from '@/hooks/useNASA';
import { getTotalTopicsCount } from '@/data/scienceTopics';
const SearchDialog = lazy(() => import('@/components/SearchDialog'));

const SimulationDialog = lazy(() => import('@/components/SimulationDialog'));
const ExperimentDialog = lazy(() => import('@/components/ExperimentDialog'));
import './App.css';
import './i18n';

gsap.registerPlugin(ScrollTrigger);

// Types
interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

// Theme Toggle Component
function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
      aria-label="Toggle theme"
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
}

// Language Switcher Component
function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩' },
  ];

  const currentLang = languages.find(l => l.code === i18n.language) || languages[0];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
      >
        <Languages className="w-5 h-5" />
        <span className="text-sm font-medium uppercase">{currentLang.code}</span>
      </button>
      
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 z-50 overflow-hidden">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  i18n.changeLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${
                  i18n.language === lang.code ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="text-lg">{lang.flag}</span>
                <span className="text-sm font-medium">{lang.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// Navigation Component
function Navigation() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.topics'), href: '#topics' },
    { name: t('nav.quizzes'), href: '#quiz' },
    { name: t('nav.experiments'), href: '#experiments' },
    { name: t('nav.simulations'), href: '#simulations' },
  ];

  const routeLinks = [
    { name: t('nav.browseTopics') || 'Browse Topics', path: '/topics', icon: BookOpen },
    { name: t('nav.bookmarks') || 'Bookmarks', path: '/bookmarks', icon: Bookmark },
  ];

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed z-50 transition-all duration-300 ${
      isScrolled 
        ? 'top-3 left-4 right-4 rounded-2xl bg-white/85 dark:bg-gray-900/85 backdrop-blur-md shadow-sm' 
        : 'top-0 left-0 right-0 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <img src="/logo.png" alt="Sainspedia" className="w-8 h-8 lg:w-10 lg:h-10 object-contain" />
            <span className="font-semibold text-lg lg:text-xl text-slate-900 dark:text-white">Sainspedia</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {link.name}
              </button>
            ))}
            {routeLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1.5"
              >
                <link.icon className="w-4 h-4" />
                {link.name}
              </button>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
            <Button onClick={() => scrollToSection('#topics')} className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-6">
              {t('nav.startExploring')}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button className="p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6 text-slate-900 dark:text-white" /> : <Menu className="w-6 h-6 text-slate-900 dark:text-white" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-slate-100 dark:border-slate-800">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <button key={link.name} onClick={() => scrollToSection(link.href)} className="block w-full text-left py-2 text-slate-600 dark:text-slate-300">
                {link.name}
              </button>
            ))}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
              {routeLinks.map((link) => (
                <button key={link.path} onClick={() => { navigate(link.path); setIsMobileMenuOpen(false); }} className="flex items-center gap-2 w-full text-left py-2 text-slate-600 dark:text-slate-300">
                  <link.icon className="w-4 h-4" />
                  {link.name}
                </button>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <LanguageSwitcher />
            </div>
            <Button onClick={() => scrollToSection('#topics')} className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-full mt-4">
              {t('nav.startExploring')}
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

// Hero Section
function HeroSection() {
  const { t } = useTranslation();
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(textRef.current, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power2.out', delay: 0.2 });
    gsap.fromTo(imageRef.current, { x: 60, scale: 0.98, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 1, ease: 'power2.out', delay: 0.4 });
  }, []);

  const scrollToTopics = () => document.querySelector('#topics')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 to-white dark:from-gray-900 dark:to-gray-950">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 dark:bg-purple-500/10 rounded-full blur-3xl delay-1000" />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-20 lg:py-0">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div ref={textRef} className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">{t('hero.eyebrow')}</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 dark:text-white leading-[0.95] mb-6">
                {t('hero.title').split('simple')[0]}
                <span className="relative">
                  simple
                  <span className="absolute -bottom-2 left-0 w-24 lg:w-32 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
                </span>
              </h1>
              
              <p className="text-base lg:text-lg text-slate-600 dark:text-slate-300 max-w-lg mb-8 leading-relaxed">
                {t('hero.subtitle')}
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button onClick={scrollToTopics} className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-6 lg:px-8 py-5 lg:py-6 text-sm lg:text-base shadow-lg shadow-blue-500/25">
                  {t('hero.ctaPrimary')}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="outline" onClick={scrollToTopics} className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl px-6">
                  {t('hero.ctaSecondary')}
                </Button>
              </div>

              <div className="flex flex-wrap gap-8 mt-10 pt-10 border-t border-slate-200 dark:border-slate-700">
                <div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">{getTotalTopicsCount()}+</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Science Topics</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">13</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Categories</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">∞</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">Possibilities</div>
                </div>
              </div>
            </div>

            <div ref={imageRef} className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-[28px] transform rotate-3" />
                <div className="relative rounded-[28px] overflow-hidden card-shadow aspect-[4/3] lg:aspect-auto lg:h-[62vh] lg:min-h-[420px]">
                  <img src="/hero_experiment.jpg" alt="Student doing science experiment" className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Category Grid Section
function CategorySection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const categories = useMemo(() => [
    { title: t('categories.physics.title'), description: t('categories.physics.description'), icon: Zap as React.ComponentType<{ className?: string; style?: React.CSSProperties }>, color: '#3B6CFF', article: 'Physics' },
    { title: t('categories.biology.title'), description: t('categories.biology.description'), icon: Microscope as React.ComponentType<{ className?: string; style?: React.CSSProperties }>, color: '#10B981', article: 'Biology' },
    { title: t('categories.chemistry.title'), description: t('categories.chemistry.description'), icon: FlaskConical as React.ComponentType<{ className?: string; style?: React.CSSProperties }>, color: '#F59E0B', article: 'Chemistry' },
    { title: t('categories.astronomy.title'), description: t('categories.astronomy.description'), icon: Telescope as React.ComponentType<{ className?: string; style?: React.CSSProperties }>, color: '#8B5CF6', article: 'Astronomy' },
  ], [t]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        if (card) gsap.fromTo(card, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none reverse' } });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="topics" className="py-20 lg:py-28 bg-slate-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex items-center justify-between mb-10 lg:mb-14">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-900 dark:text-white">{t('categories.title')}</h2>
          <Badge variant="secondary" className="hidden sm:flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {getTotalTopicsCount()}+ Topics
          </Badge>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((category, index) => (
            <div
              key={category.title}
              ref={(el) => { if (el) cardsRef.current[index] = el; }}
              onClick={() => navigate(`/article/${encodeURIComponent(category.article)}`)}
              className="group bg-white dark:bg-slate-800 rounded-2xl p-6 lg:p-8 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer border border-slate-100 dark:border-slate-700"
            >
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl flex items-center justify-center mb-5" style={{ backgroundColor: `${category.color}15` }}>
                <category.icon className="w-6 h-6 lg:w-7 lg:h-7" style={{ color: category.color }} />
              </div>
              <h3 className="text-xl lg:text-2xl font-semibold text-slate-900 dark:text-white mb-2">{category.title}</h3>
              <p className="text-sm lg:text-base text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">{category.description}</p>
              <div className="flex items-center text-blue-500 font-medium text-sm group-hover:gap-2 transition-all">
                {t('categories.explore')}
                <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Featured Article Section
function FeaturedArticleSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(cardRef.current, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: cardRef.current, start: 'top 85%', toggleActions: 'play none none reverse' } });
  }, []);

  return (
    <section className="py-14 lg:py-20 relative overflow-hidden bg-white dark:bg-gray-900">
      <div className="blob-bg absolute w-[500px] h-[500px] bg-blue-500" style={{ top: '20%', left: '-15%', opacity: 0.1 }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div ref={cardRef} onClick={() => navigate('/article/Vaccine')} className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden card-shadow cursor-pointer hover:card-shadow-hover transition-all duration-300 border border-slate-100 dark:border-slate-700">
          <div className="grid lg:grid-cols-2">
            <div className="aspect-video lg:aspect-auto">
              <img src="/featured_vaccine_lab.jpg" alt="Vaccine research" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="p-6 lg:p-10 xl:p-12 flex flex-col justify-center">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-blue-500 mb-4">
                <Lightbulb className="w-4 h-4" />
                {t('featured.eyebrow')}
              </span>
              <h3 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">{t('featured.title')}</h3>
              <p className="text-base lg:text-lg text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">{t('featured.description')}</p>
              <div className="flex flex-wrap items-center gap-4">
                <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-full" onClick={(e) => { e.stopPropagation(); navigate('/article/Vaccine'); }}>
                  {t('featured.cta')}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <span className="text-sm text-slate-500 dark:text-slate-400">{t('featured.meta')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Quiz Section
function QuizSection() {
  const { t } = useTranslation();
  const cardRef = useRef<HTMLDivElement>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const quiz: QuizQuestion = {
    question: t('quiz.question'),
    options: t('quiz.options', { returnObjects: true }) as string[],
    correctAnswer: 0,
  };

  useEffect(() => {
    gsap.fromTo(cardRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: cardRef.current, start: 'top 85%', toggleActions: 'play none none reverse' } });
  }, []);

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) { toast.info(t('quiz.selectFirst')); return; }
    setShowResult(true);
    toast[selectedAnswer === quiz.correctAnswer ? 'success' : 'error'](selectedAnswer === quiz.correctAnswer ? t('quiz.correct') : t('quiz.incorrect'));
  };

  return (
    <section id="quiz" className="py-16 lg:py-24 bg-slate-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div ref={cardRef} className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden card-shadow border border-slate-100 dark:border-slate-700">
          <div className="grid lg:grid-cols-5">
            <div className="lg:col-span-2 aspect-[3/4] lg:aspect-auto">
              <img src="/quiz_plant_leaf.jpg" alt="Plant leaf" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="lg:col-span-3 p-6 lg:p-10 xl:p-12 flex flex-col justify-center">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-blue-500 mb-4">{t('quiz.eyebrow')}</span>
              <h3 className="text-xl lg:text-2xl xl:text-3xl font-bold text-slate-900 dark:text-white mb-6">{quiz.question}</h3>
              <div className="space-y-3 mb-6">
                {quiz.options.map((option, index) => (
                  <button
                    key={option}
                    onClick={() => { setSelectedAnswer(index); setShowResult(false); }}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      selectedAnswer === index
                        ? showResult ? index === quiz.correctAnswer ? 'border-green-500 bg-green-50 dark:bg-green-900/20' : 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-slate-100 dark:border-slate-700 hover:border-slate-200 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedAnswer === index ? (showResult ? index === quiz.correctAnswer ? 'border-green-500' : 'border-red-500' : 'border-blue-500') : 'border-slate-300 dark:border-slate-600'}`}>
                        {selectedAnswer === index && <div className={`w-3 h-3 rounded-full ${showResult ? index === quiz.correctAnswer ? 'bg-green-500' : 'bg-red-500' : 'bg-blue-500'}`} />}
                      </div>
                      <span className="text-slate-900 dark:text-white">{option}</span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Button onClick={handleCheckAnswer} className="bg-blue-500 hover:bg-blue-600 text-white rounded-full">{t('quiz.cta')}</Button>
                <span className="text-sm text-slate-500 dark:text-slate-400">{t('quiz.helper')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Experiments Section
function ExperimentsSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const [experimentOpen, setExperimentOpen] = useState(false);
  const [selectedExperiment, setSelectedExperiment] = useState<string | null>(null);

  const experiments = useMemo(() => [
    { id: 'circuit', title: t('experiments.circuit.title'), description: t('experiments.circuit.description'), image: '/experiment_circuit.jpg', icon: Zap as React.ComponentType<{ className?: string }> },
    { id: 'rocket', title: t('experiments.rocket.title'), description: t('experiments.rocket.description'), image: '/experiment_rocket.jpg', icon: Rocket as React.ComponentType<{ className?: string }> },
  ], [t]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (card) gsap.fromTo(card, { x: index === 0 ? -60 : 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none reverse' } });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experiments" className="py-20 lg:py-32 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-900 dark:text-white mb-4">{t('experiments.title')}</h2>
        <p className="text-base lg:text-lg text-slate-500 dark:text-slate-400 mb-10 lg:mb-14 max-w-2xl">{t('experiments.subtitle')}</p>
        <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
          {experiments.map((experiment, index) => (
            <div key={experiment.title} ref={(el) => { if (el) cardsRef.current[index] = el; }} onClick={() => { setSelectedExperiment(experiment.id); setExperimentOpen(true); }} className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-slate-100 dark:border-slate-700">
              <div className="aspect-video overflow-hidden">
                <img src={experiment.image} alt={experiment.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl lg:text-2xl font-semibold text-slate-900 dark:text-white mb-2">{experiment.title}</h3>
                    <p className="text-sm lg:text-base text-slate-500 dark:text-slate-400 leading-relaxed">{experiment.description}</p>
                  </div>
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <experiment.icon className="w-5 h-5 lg:w-6 lg:h-6 text-blue-500" />
                  </div>
                </div>
                <div className="mt-6 flex items-center text-blue-500 font-medium text-sm">
                  {t('experiments.start')}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Suspense fallback={null}>
        <ExperimentDialog open={experimentOpen} onOpenChange={setExperimentOpen} experimentId={selectedExperiment} />
      </Suspense>
    </section>
  );
}

// Simulation Section
function SimulationSection() {
  const { t } = useTranslation();
  const cardRef = useRef<HTMLDivElement>(null);
  const [simulationOpen, setSimulationOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(cardRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: cardRef.current, start: 'top 85%', toggleActions: 'play none none reverse' } });
  }, []);

  return (
    <section id="simulations" className="py-14 lg:py-20 relative overflow-hidden bg-slate-50 dark:bg-gray-900/50">
      <div className="blob-bg absolute w-[600px] h-[600px] bg-blue-900" style={{ top: '10%', right: '-20%', opacity: 0.14 }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div ref={cardRef} className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden card-shadow border border-slate-100 dark:border-slate-700">
          <div className="grid lg:grid-cols-5">
            <div className="lg:col-span-3 aspect-video lg:aspect-auto">
              <img src="/simulation_solar_system.jpg" alt="Solar system simulation" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="lg:col-span-2 p-6 lg:p-10 xl:p-12 flex flex-col justify-center">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-blue-500 mb-4">{t('simulation.eyebrow')}</span>
              <h3 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">{t('simulation.title')}</h3>
              <p className="text-base lg:text-lg text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">{t('simulation.description')}</p>
              <div className="flex flex-wrap gap-4">
                <Button onClick={() => setSimulationOpen(true)} className="bg-blue-500 hover:bg-blue-600 text-white rounded-full">
                  <Gamepad2 className="w-4 h-4 mr-2" />
                  {t('simulation.launch')}
                </Button>
                <Button variant="outline" className="border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl">{t('simulation.viewAll')}</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Suspense fallback={null}>
        <SimulationDialog open={simulationOpen} onOpenChange={setSimulationOpen} />
      </Suspense>
    </section>
  );
}

// NASA Section
function NASASection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const { apod, loading, getAstronomyPicture } = useNASA();

  useEffect(() => { getAstronomyPicture(); }, [getAstronomyPicture]);

  useEffect(() => {
    gsap.fromTo('.nasa-content', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none reverse' } });
  }, []);

  return (
    <section ref={sectionRef} className="py-16 lg:py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-900 rounded-xl flex items-center justify-center">
            <Star className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">{t('nasa.title')}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{t('nasa.poweredBy')}</p>
          </div>
        </div>

        {loading ? (
          <div className="bg-slate-900 dark:bg-slate-800 rounded-[28px] p-12 card-shadow text-center border border-slate-100 dark:border-slate-700">
            <Loader2 className="w-10 h-10 text-blue-500 animate-spin mx-auto mb-4" />
            <p className="text-white dark:text-slate-400">{t('nasa.loading')}</p>
          </div>
        ) : apod ? (
          <div className="nasa-content bg-slate-900 dark:bg-slate-800 rounded-[28px] overflow-hidden card-shadow border border-slate-100 dark:border-slate-700">
            <div className="grid lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto">
                {apod.media_type === 'image' ? (
                  <img src={apod.url} alt={apod.title} className="w-full h-full object-cover" loading="lazy" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-blue-900">
                    <p className="text-white">Video content</p>
                  </div>
                )}
              </div>
              <div className="p-6 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-400 dark:text-slate-400">{apod.date}</span>
                </div>
                <h3 className="text-xl lg:text-2xl font-bold text-white mb-4">{apod.title}</h3>
                <p className="text-base text-slate-300 dark:text-slate-400 mb-6 leading-relaxed line-clamp-4">{apod.explanation}</p>
                {apod.copyright && <p className="text-sm text-slate-400 dark:text-slate-400 mb-4">{t('nasa.credit')}: {apod.copyright}</p>}
                <a href={apod.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-blue-500 font-medium hover:underline">
                  {t('nasa.viewFull')}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

// Discovery Section
function DiscoverySection() {
  const { t } = useTranslation();
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(cardRef.current, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: cardRef.current, start: 'top 85%', toggleActions: 'play none none reverse' } });
  }, []);

  return (
    <section className="py-20 lg:py-28 bg-slate-50 dark:bg-gray-900/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div ref={cardRef} className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden card-shadow border border-slate-100 dark:border-slate-700">
          <div className="grid lg:grid-cols-2">
            <div className="aspect-[4/3] lg:aspect-auto">
              <img src="/discovery_octopus.jpg" alt="Octopus underwater" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="p-6 lg:p-10 xl:p-12 flex flex-col justify-center">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-blue-500 mb-4">{t('discovery.eyebrow')}</span>
              <h3 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">{t('discovery.title')}</h3>
              <p className="text-base lg:text-lg text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">{t('discovery.description')}</p>
              <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-full w-fit">
                {t('discovery.cta')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


// Footer Section
function FooterSection() {
  const { t } = useTranslation();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="py-16 lg:py-20 bg-slate-900 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-4">{t('footer.title')}</h2>
          <p className="text-base lg:text-lg text-slate-400 mb-8 max-w-xl mx-auto">{t('footer.subtitle')}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button onClick={scrollToTop} className="bg-white text-blue-900 hover:bg-slate-100 rounded-full px-8">
              {t('footer.ctaPrimary')}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button variant="outline" onClick={() => document.querySelector('#topics')?.scrollIntoView({ behavior: 'smooth' })} className="border-white/30 text-white hover:bg-white/10 rounded-xl px-8">
              {t('footer.ctaSecondary')}
            </Button>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Sainspedia" className="w-8 h-8 object-contain" />
            <span className="font-semibold text-white">Sainspedia</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer.terms')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer.contact')}</a>
          </div>
          <p className="text-sm text-slate-600">{t('footer.copyright', { year: new Date().getFullYear() })}</p>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navigation />
      <main>
        <HeroSection />
        <CategorySection />
        <FeaturedArticleSection />
        <QuizSection />
        <ExperimentsSection />
        <SimulationSection />
        <NASASection />
        <DiscoverySection />
      </main>
      <FooterSection />
      <Suspense fallback={null}>
        <SearchDialog />
      </Suspense>
    </div>
  );
}

export default App;
