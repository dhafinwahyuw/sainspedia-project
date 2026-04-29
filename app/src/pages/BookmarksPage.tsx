import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { 
  ArrowLeft, 
  BookOpen, 
  Trash2, 
  Clock,
  Bookmark,
  Atom
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useBookmarks } from '@/context/BookmarkContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeToggle from '@/components/ThemeToggle';
import { toast } from 'sonner';

export default function BookmarksPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { bookmarks, removeBookmark } = useBookmarks();

  useEffect(() => {
    gsap.fromTo(
      '.bookmarks-content',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.2 }
    );
  }, []);

  const handleRemove = (e: React.MouseEvent, title: string) => {
    e.stopPropagation();
    removeBookmark(title);
    toast.success(t('bookmarks.removed', 'Bookmark removed'));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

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
                {t('bookmarks.back', 'Back')}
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
      <main className="bookmarks-content max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex items-center gap-3 mb-8">
          <Bookmark className="w-8 h-8 text-blue-500" />
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            {t('bookmarks.title', 'My Bookmarks')}
          </h1>
          <Badge variant="secondary" className="ml-2 text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30">
            {bookmarks.length}
          </Badge>
        </div>

        {bookmarks.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-white dark:bg-gray-800 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 card-shadow border border-slate-100 dark:border-gray-700">
              <BookOpen className="w-10 h-10 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              {t('bookmarks.empty.title', 'No bookmarks yet')}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
              {t('bookmarks.empty.description', 'Save interesting articles to read them later. They will appear here.')}
            </p>
            <Button 
              onClick={() => navigate('/')}
              className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-8"
            >
              {t('bookmarks.empty.cta', 'Explore Articles')}
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {bookmarks.map((bookmark) => (
              <div 
                key={bookmark.title}
                onClick={() => navigate(`/article/${encodeURIComponent(bookmark.title)}`)}
                className="group bg-white dark:bg-gray-800 rounded-2xl p-6 card-shadow border border-slate-100 dark:border-gray-700 cursor-pointer hover:border-blue-200 dark:hover:border-blue-800 transition-all hover:-translate-y-0.5 hover:shadow-lg relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => handleRemove(e, bookmark.title)}
                    className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex items-start justify-between mb-4">
                  <Badge variant="secondary" className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100">
                    Article
                  </Badge>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 line-clamp-2 group-hover:text-blue-500 transition-colors">
                  {bookmark.title}
                </h3>
                
                <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                  <Clock className="w-4 h-4 mr-1.5" />
                  <span>
                    {t('bookmarks.savedAt', 'Saved on')} {formatDate(bookmark.savedAt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-800 py-8 mt-auto">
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
