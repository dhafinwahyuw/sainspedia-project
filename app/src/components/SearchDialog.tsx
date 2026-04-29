import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, X, Loader2, ExternalLink, Globe, Rocket, FlaskConical, Leaf } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  scienceCategories,
  getTotalTopicsCount,
} from '@/data/scienceTopics';
import { useUnifiedSearch } from '@/hooks/useUnifiedSearch';
import type { UnifiedSearchResult } from '@/services/scienceApis';

const MAX_LOCAL_RESULTS = 12;
const POPULAR_SEARCHES = ['Photosynthesis', 'Black holes', 'Periodic table', 'DNA', 'Climate change', 'Quantum physics'];

const SOURCE_CONFIG: Record<string, { icon: typeof Globe; colorClass: string }> = {
  wikipedia: { icon: Globe, colorClass: 'text-blue-500' },
  nasa: { icon: Rocket, colorClass: 'text-orange-500' },
  pubchem: { icon: FlaskConical, colorClass: 'text-emerald-500' },
  inaturalist: { icon: Leaf, colorClass: 'text-green-600' },
};

export default function SearchDialog() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { searchLocal, searchApis, clearApis, apiResults, apiLoading } = useUnifiedSearch();

  // Instant local results
  const localResults = useMemo(() => {
    return searchLocal(query, i18n.language, selectedCategory, MAX_LOCAL_RESULTS);
  }, [query, selectedCategory, i18n.language, searchLocal]);

  // Debounced API search
  useEffect(() => {
    if (isOpen && query.length >= 2) {
      searchApis(query, i18n.language);
    } else {
      clearApis();
    }
  }, [query, i18n.language, isOpen, searchApis, clearApis]);

  // Keyboard shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(true);
        setTimeout(() => inputRef.current?.focus(), 50);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const open = useCallback(() => {
    setIsOpen(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setSelectedCategory(null);
    clearApis();
  }, [clearApis]);

  const goToTopic = useCallback((name: string) => {
    close();
    navigate(`/article/${encodeURIComponent(name)}`);
  }, [close, navigate]);

  const handleLocalClick = useCallback((topicId: string) => {
    const topic = localResults.find(t => t.id === topicId);
    if (topic) {
      goToTopic(i18n.language === 'id' ? topic.nameId : topic.name);
    }
  }, [localResults, goToTopic, i18n.language]);

  const handleApiClick = useCallback((result: UnifiedSearchResult) => {
    if (result.source === 'wikipedia') {
      close();
      navigate(`/article/${encodeURIComponent(result.title)}`);
    } else if (result.sourceUrl) {
      window.open(result.sourceUrl, '_blank', 'noopener,noreferrer');
    }
  }, [close, navigate]);

  const toggleCategory = useCallback((id: string) => {
    setSelectedCategory(prev => prev === id ? null : id);
    inputRef.current?.focus();
  }, []);

  const handlePopularClick = useCallback((term: string) => {
    setQuery(term);
  }, []);

  const getCategoryLabel = (catId: string) => {
    const cat = scienceCategories.find(c => c.id === catId);
    return cat ? (i18n.language === 'id' ? cat.nameId : cat.name) : catId;
  };

  const getSourceLabel = (source: string) => {
    const key = `search.${source === 'wikipedia' ? 'fromWikipedia' : source === 'nasa' ? 'nasaImages' : source === 'pubchem' ? 'chemicalCompounds' : 'speciesBiology'}`;
    return t(key);
  };

  const showCategories = query.length === 0 || !!selectedCategory;
  const showPopular = query.length === 0 && !selectedCategory && localResults.length === 0;
  const hasApiResults = apiResults.wikipedia.length > 0 || apiResults.nasa.length > 0 || apiResults.pubchem.length > 0 || apiResults.inaturalist.length > 0;
  const showEmpty = query.length > 1 && localResults.length === 0 && !hasApiResults && !apiLoading;

  return (
    <>
      {/* FAB trigger */}
      <button
        onClick={open}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg shadow-blue-500/30 flex items-center justify-center transition-all hover:scale-105 z-40"
        aria-label="Search"
      >
        <Search className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start sm:items-start justify-center sm:pt-20 px-0 sm:px-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={close} />

          {/* Dialog — full screen on mobile, centered modal on desktop */}
          <div className="relative w-full h-full sm:h-auto sm:max-h-[80vh] sm:max-w-2xl bg-white dark:bg-gray-800 sm:rounded-2xl shadow-2xl border-0 sm:border sm:border-gray-100 dark:sm:border-gray-700 overflow-hidden flex flex-col">

            {/* Header / Search input */}
            <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center gap-3 flex-shrink-0">
              <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder={t('search.placeholder')}
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 outline-none text-lg min-w-0"
              />
              {apiLoading && <Loader2 className="w-5 h-5 text-blue-500 animate-spin flex-shrink-0" />}
              <button
                onClick={close}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors flex-shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto flex-1 p-2 overscroll-contain">

              {/* Category chips */}
              {showCategories && (
                <div className="pt-2 pb-2">
                  <div className="px-3 mb-2 flex items-center justify-between">
                    <p className="text-xs font-medium text-gray-400 uppercase">
                      {t('search.filterByCategory')}
                    </p>
                    {selectedCategory && (
                      <button
                        onClick={() => setSelectedCategory(null)}
                        className="text-xs text-blue-500 hover:text-blue-600 hover:underline min-h-[44px] flex items-center"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <div className="flex gap-2 overflow-x-auto px-3 pb-2 scrollbar-hide">
                    {scienceCategories.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => toggleCategory(cat.id)}
                        className={`flex-shrink-0 px-3 py-2 rounded-full text-xs font-medium transition-all min-h-[44px] ${
                          selectedCategory === cat.id
                            ? 'text-white shadow-md'
                            : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                        }`}
                        style={selectedCategory === cat.id ? { backgroundColor: cat.color, borderColor: cat.color } : undefined}
                      >
                        {i18n.language === 'id' ? cat.nameId : cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Local results */}
              {localResults.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs font-medium text-gray-400 uppercase px-3 py-2">
                    {query.length === 0 && selectedCategory
                      ? getCategoryLabel(selectedCategory)
                      : `${t('search.localTopics')} — ${t('search.results', { count: localResults.length })}`}
                  </p>
                  {localResults.map(topic => (
                    <button
                      key={topic.id}
                      onClick={() => handleLocalClick(topic.id)}
                      className="w-full px-3 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors text-left min-h-[44px]"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="secondary" className="text-xs">
                          {getCategoryLabel(topic.category)}
                        </Badge>
                      </div>
                      <h4 className="font-medium text-gray-900 dark:text-white">
                        {i18n.language === 'id' ? topic.nameId : topic.name}
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                        {i18n.language === 'id' ? topic.descriptionId : topic.description}
                      </p>
                    </button>
                  ))}
                </div>
              )}

              {/* API loading indicator */}
              {apiLoading && query.length >= 2 && (
                <div className="flex items-center gap-2 px-3 py-3 text-sm text-gray-500 dark:text-gray-400">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  {t('search.apiLoading')}
                </div>
              )}

              {/* API results grouped by source */}
              {hasApiResults && (
                <div className="mb-4">
                  {(['wikipedia', 'nasa', 'pubchem', 'inaturalist'] as const).map(source => {
                    const items = apiResults[source];
                    if (items.length === 0) return null;
                    const config = SOURCE_CONFIG[source];
                    const SourceIcon = config.icon;

                    return (
                      <div key={source} className="mb-3">
                        <div className="flex items-center gap-2 px-3 py-2">
                          <SourceIcon className={`w-4 h-4 ${config.colorClass}`} />
                          <p className="text-xs font-medium text-gray-400 uppercase">
                            {getSourceLabel(source)}
                          </p>
                        </div>
                        {items.map((result: UnifiedSearchResult) => (
                          <button
                            key={result.id}
                            onClick={() => handleApiClick(result)}
                            className="w-full px-3 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors text-left min-h-[44px] flex items-start gap-3"
                          >
                            {/* Thumbnail for NASA / iNaturalist */}
                            {result.imageUrl && (
                              <img
                                src={result.imageUrl}
                                alt=""
                                className="w-12 h-12 rounded-lg object-cover flex-shrink-0 bg-gray-100 dark:bg-gray-700"
                                loading="lazy"
                              />
                            )}
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-gray-900 dark:text-white line-clamp-1">
                                {result.title}
                              </h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                                {result.description}
                              </p>
                            </div>
                            {result.source !== 'wikipedia' && (
                              <ExternalLink className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
                            )}
                          </button>
                        ))}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Empty state */}
              {showEmpty && (
                <div className="text-center py-8">
                  <p className="text-gray-500 dark:text-gray-400">{t('search.noResults')}</p>
                </div>
              )}

              {/* Popular searches */}
              {showPopular && (
                <div className="pt-4">
                  <p className="text-xs font-medium text-gray-400 uppercase px-3 py-2">{t('search.popular')}</p>
                  <div className="flex flex-wrap gap-2 px-3">
                    {POPULAR_SEARCHES.map(term => (
                      <button
                        key={term}
                        onClick={() => handlePopularClick(term)}
                        className="px-3 py-2 text-sm text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-600 dark:hover:text-blue-400 rounded-full transition-colors min-h-[44px]"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 text-xs text-gray-400 flex items-center justify-between flex-shrink-0">
              <span className="hidden sm:inline">{t('search.pressEsc')} <kbd className="px-1.5 py-0.5 bg-white dark:bg-gray-700 rounded border">ESC</kbd></span>
              <span className="sm:hidden">&nbsp;</span>
              <span>{t('search.topicsAvailable', { count: getTotalTopicsCount() })}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
