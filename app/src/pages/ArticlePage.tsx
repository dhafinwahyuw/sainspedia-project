import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowLeft, 
  ExternalLink, 
  BookOpen, 
  Clock, 
  Tag,
  Share2,
  Bookmark,
  Loader2,
  Atom
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useWikipedia } from '@/hooks/useWikipedia';
import { useSemanticScholar } from '@/hooks/useSemanticScholar';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeToggle from '@/components/ThemeToggle';
import { useBookmarks } from '@/context/BookmarkContext';

gsap.registerPlugin(ScrollTrigger);

export default function ArticlePage() {
  const { t, i18n } = useTranslation();
  const { title: paramTitle } = useParams<{ title: string }>();
  const navigate = useNavigate();
  const title = paramTitle || '';
  
  const { article, content, loading: wikiLoading, getSummary, getContent } = useWikipedia();
  const { papers, loading: scholarLoading, search: searchPapers } = useSemanticScholar();
  const { isBookmarked: checkBookmarked, toggleBookmark } = useBookmarks();

  useEffect(() => {
    if (title) {
      const lang = i18n.language;
      getSummary(title, lang);
      getContent(title, lang);
      searchPapers(title, ['title', 'abstract', 'year', 'citationCount', 'authors'], 5);
    }
  }, [title, i18n.language, getSummary, getContent, searchPapers]);

  useEffect(() => {
    gsap.fromTo(
      '.article-content',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.2 }
    );
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article?.title || title,
        text: article?.extract?.substring(0, 100) + '...',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success(t('article.linkCopied'));
    }
  };

  const handleBookmark = () => {
    const wasBookmarked = checkBookmarked(title);
    toggleBookmark(title);
    toast.success(!wasBookmarked ? t('article.bookmarkAdded') : t('article.bookmarkRemoved'));
  };

  const loading = wikiLoading || scholarLoading;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-gray-900">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400">{t('article.loading') || 'Loading article...'}</p>
        </div>
      </div>
    );
  }

  if (!article && !loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-gray-900">
        <div className="text-center max-w-md px-4">
          <BookOpen className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{t('article.notFound.title')}</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">{t('article.notFound.description')}</p>
          <Button 
            onClick={() => navigate('/')}
            className="bg-blue-500 hover:bg-blue-600 text-white rounded-full"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('article.notFound.cta')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/85 dark:bg-gray-900/85 backdrop-blur-md border-b border-slate-100 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/')}
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                {t('article.back')}
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
              <Button 
                variant="ghost" 
                size="icon"
                onClick={handleShare}
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              >
                <Share2 className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={handleBookmark}
                className={checkBookmarked(title) ? 'text-blue-500' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}
              >
                <Bookmark className="w-5 h-5" fill={checkBookmarked(title) ? 'currentColor' : 'none'} />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <article className="article-content max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Article Header */}
        <header className="mb-8 lg:mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge variant="secondary" className="text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30">
              Science
            </Badge>
            <span className="flex items-center text-sm text-slate-500 dark:text-slate-400">
              <Clock className="w-4 h-4 mr-1" />
              {Math.ceil((article?.extract?.length || 0) / 1000)} min read
            </span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            {article?.title || title}
          </h1>

          {article?.thumbnail && (
            <div className="rounded-2xl overflow-hidden mb-6">
              <img 
                src={article.thumbnail.source}
                alt={article.title}
                className="w-full h-auto max-h-[400px] object-cover"
              />
            </div>
          )}
        </header>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Article Body */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 lg:p-8 card-shadow border border-slate-100 dark:border-gray-700 mb-8">
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {article?.extract}
                </p>
                
                {content && (
                  <div 
                    className="text-slate-800 dark:text-slate-200 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: content }}
                  />
                )}
              </div>
            </div>

            {/* External Link */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800">
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                This article is sourced from Wikipedia
              </p>
              <a 
                href={article?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-blue-500 font-medium hover:underline"
              >
                {t('article.readFull')}
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            {/* Related Research Papers */}
            {papers.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 card-shadow border border-slate-100 dark:border-gray-700 mb-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center">
                  <Tag className="w-5 h-5 mr-2 text-blue-500" />
                  {t('article.relatedResearch')}
                </h3>
                <div className="space-y-4">
                  {papers.slice(0, 3).map((paper) => (
                    <div key={paper.paperId} className="border-b border-slate-100 dark:border-gray-700 last:border-0 pb-4 last:pb-0">
                      <h4 className="font-medium text-slate-900 dark:text-white text-sm mb-1 line-clamp-2">
                        {paper.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                        {paper.authors?.slice(0, 2).map(a => a.name).join(', ')}
                        {paper.authors && paper.authors.length > 2 && ' et al.'}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                        {paper.year && <span>{paper.year}</span>}
                        {paper.citationCount !== undefined && (
                          <span>{paper.citationCount} citations</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Facts */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 card-shadow border border-slate-100 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">{t('article.quickFacts')}</h3>
              <dl className="space-y-3">
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">{t('article.source')}</dt>
                  <dd className="text-sm text-slate-900 dark:text-white">Wikipedia</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">{t('article.lastUpdated')}</dt>
                  <dd className="text-sm text-slate-900 dark:text-white">{new Date().toLocaleDateString()}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">{t('article.readingLevel')}</dt>
                  <dd className="text-sm text-slate-900 dark:text-white">{t('article.intermediate')}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-800 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Atom className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-white">Sainspedia</span>
            </div>
            <p className="text-sm text-slate-400">
              {t('footer.copyright', { year: new Date().getFullYear() })}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
