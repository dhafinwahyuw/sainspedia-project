import { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';

import { 
  ArrowLeft, 
  Search, 
  Grid3x3, 
  ArrowRight,
  Atom,
  BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeToggle from '@/components/ThemeToggle';
import { scienceCategories, scienceTopics } from '@/data/scienceTopics';

export default function TopicsPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const containerRef = useRef<HTMLDivElement>(null);

  const isIndonesian = i18n.language === 'id';

  // Filter topics based on search and category
  const filteredTopics = useMemo(() => {
    return scienceTopics.filter(topic => {
      const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory;
      const searchLower = searchQuery.toLowerCase();
      
      const name = topic.name.toLowerCase();
      const nameId = topic.nameId.toLowerCase();
      const desc = topic.description.toLowerCase();
      const descId = topic.descriptionId.toLowerCase();
      const keywords = topic.keywords.some(k => k.toLowerCase().includes(searchLower));

      const matchesSearch = 
        searchQuery === '' || 
        name.includes(searchLower) || 
        nameId.includes(searchLower) || 
        desc.includes(searchLower) || 
        descId.includes(searchLower) || 
        keywords;

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Animation for cards
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.topic-card',
        { y: 30, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.5, 
          stagger: 0.05, 
          ease: 'power2.out',
          clearProps: 'all' // Clear props to ensure hover effects work properly after animation
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, [filteredTopics]);

  const getCategoryColor = (categoryId: string) => {
    const category = scienceCategories.find(c => c.id === categoryId);
    return category?.color || '#3B6CFF';
  };

  const getCategoryName = (categoryId: string) => {
    const category = scienceCategories.find(c => c.id === categoryId);
    return isIndonesian ? category?.nameId : category?.name;
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/85 dark:bg-gray-900/85 backdrop-blur-md border-b border-slate-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/')}
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                {t('article.back') || 'Back'}
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full" ref={containerRef}>
        
        {/* Page Header */}
        <div className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            {t('topics.title') || (isIndonesian ? 'Jelajahi Berdasarkan Topik' : 'Browse by Topic')}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl">
            {t('topics.subtitle') || (isIndonesian ? 'Temukan pengetahuan dari berbagai disiplin ilmu sains' : 'Discover knowledge across various scientific disciplines')}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="sticky top-16 z-40 bg-slate-50/95 dark:bg-gray-900/95 backdrop-blur-sm py-4 -mx-4 px-4 sm:mx-0 sm:px-0 mb-6 transition-all">
          <div className="flex flex-col gap-4">
            
            {/* Search Input */}
            <div className="relative max-w-xl">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-gray-700 rounded-2xl leading-5 bg-white dark:bg-gray-800 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm shadow-sm transition-colors"
                placeholder={isIndonesian ? "Cari topik, deskripsi, atau kata kunci..." : "Search topics, descriptions, or keywords..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Category Filter Bar */}
            <div 
              className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <style>{`
                .scrollbar-none::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              <button
                onClick={() => setSelectedCategory('all')}
                className={`
                  flex-shrink-0 inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                  ${selectedCategory === 'all' 
                    ? 'bg-blue-600 text-white shadow-md transform scale-105' 
                    : 'bg-white dark:bg-gray-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-gray-700 hover:bg-slate-50 dark:hover:bg-gray-700'}
                `}
              >
                <Grid3x3 className="w-4 h-4 mr-2" />
                {isIndonesian ? 'Semua' : 'All'}
              </button>
              
              {scienceCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`
                    flex-shrink-0 inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                    ${selectedCategory === cat.id 
                      ? 'text-white shadow-md transform scale-105' 
                      : 'bg-white dark:bg-gray-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-gray-700 hover:bg-slate-50 dark:hover:bg-gray-700'}
                  `}
                  style={{
                    backgroundColor: selectedCategory === cat.id ? cat.color : undefined,
                    borderColor: selectedCategory === cat.id ? cat.color : undefined
                  }}
                >
                  <span 
                    className={`w-2 h-2 rounded-full mr-2 ${selectedCategory === cat.id ? 'bg-white' : ''}`}
                    style={{ backgroundColor: selectedCategory === cat.id ? undefined : cat.color }}
                  />
                  {isIndonesian ? cat.nameId : cat.name}
                </button>
              ))}
            </div>
            
            {/* Results Count */}
            <div className="text-sm text-slate-500 dark:text-slate-400 px-1">
              {filteredTopics.length} {isIndonesian ? 'topik ditemukan' : 'topics found'}
            </div>
          </div>
        </div>

        {/* Topics Grid */}
        {filteredTopics.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTopics.map((topic) => (
              <div
                key={topic.id}
                onClick={() => navigate(`/article/${encodeURIComponent(topic.name)}`)}
                className="topic-card group relative bg-white dark:bg-gray-800 rounded-2xl p-6 card-shadow border border-slate-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg flex flex-col h-full"
              >
                {/* Category Color Indicator */}
                <div 
                  className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full"
                  style={{ backgroundColor: getCategoryColor(topic.category) }}
                />

                <div className="pl-3 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-3">
                    <Badge 
                      variant="secondary" 
                      className="bg-opacity-10 dark:bg-opacity-20 hover:bg-opacity-20 transition-colors"
                      style={{ 
                        backgroundColor: `${getCategoryColor(topic.category)}20`, 
                        color: getCategoryColor(topic.category) 
                      }}
                    >
                      {getCategoryName(topic.category)}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {isIndonesian ? topic.nameId : topic.name}
                  </h3>
                  
                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-3 flex-grow">
                    {isIndonesian ? topic.descriptionId : topic.description}
                  </p>
                  
                  <div className="flex items-center text-blue-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity -ml-1">
                    <span>{isIndonesian ? 'Baca artikel' : 'Read article'}</span>
                    <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-slate-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
              <BookOpen className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-medium text-slate-900 dark:text-white mb-2">
              {isIndonesian ? 'Tidak ada topik ditemukan' : 'No topics found'}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {isIndonesian 
                ? 'Coba sesuaikan pencarian atau filter Anda untuk menemukan apa yang Anda cari.' 
                : 'Try adjusting your search or filters to find what you looking for.'}
            </p>
            <Button 
              variant="outline" 
              className="mt-6"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
            >
              {isIndonesian ? 'Hapus semua filter' : 'Clear all filters'}
            </Button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-800 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Atom className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-white">Sainspedia</span>
            </div>
            <p className="text-sm text-slate-400">
              {t('footer.copyright', { year: new Date().getFullYear() }) || `© ${new Date().getFullYear()} Sainspedia. All rights reserved.`}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
