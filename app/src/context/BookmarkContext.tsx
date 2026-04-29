import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export interface BookmarkItem {
  title: string;
  savedAt: string;
}

interface BookmarkContextType {
  bookmarks: BookmarkItem[];
  toggleBookmark: (title: string) => void;
  isBookmarked: (title: string) => boolean;
  removeBookmark: (title: string) => void;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarksState] = useState<BookmarkItem[]>(() => {
    // Check localStorage first
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('sainspedia-bookmarks');
      if (stored) {
        try {
          return JSON.parse(stored) as BookmarkItem[];
        } catch (e) {
          console.error('Failed to parse bookmarks', e);
          return [];
        }
      }
    }
    return [];
  });

  useEffect(() => {
    // Save to localStorage
    localStorage.setItem('sainspedia-bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const isBookmarked = (title: string) => {
    return bookmarks.some(b => b.title === title);
  };

  const toggleBookmark = (title: string) => {
    setBookmarksState(prev => {
      const exists = prev.some(b => b.title === title);
      if (exists) {
        return prev.filter(b => b.title !== title);
      } else {
        return [...prev, { title, savedAt: new Date().toISOString() }];
      }
    });
  };

  const removeBookmark = (title: string) => {
    setBookmarksState(prev => prev.filter(b => b.title !== title));
  };

  return (
    <BookmarkContext.Provider value={{ bookmarks, toggleBookmark, isBookmarked, removeBookmark }}>
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarkContext);
  if (context === undefined) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
}
