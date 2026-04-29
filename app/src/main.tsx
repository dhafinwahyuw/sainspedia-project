import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from '@/context/ThemeContext';
import { BookmarkProvider } from '@/context/BookmarkContext';
import App from './App';
import './index.css';
import './i18n';

// Lazy load heavy pages
const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const TopicsPage = lazy(() => import('./pages/TopicsPage'));
const BookmarksPage = lazy(() => import('./pages/BookmarksPage'));

// Loading fallback
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
    <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent" />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <BookmarkProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/article/:title" element={
              <Suspense fallback={<PageLoader />}>
                <ArticlePage />
              </Suspense>
            } />
            <Route path="/topics" element={
              <Suspense fallback={<PageLoader />}>
                <TopicsPage />
              </Suspense>
            } />
            <Route path="/bookmarks" element={
              <Suspense fallback={<PageLoader />}>
                <BookmarksPage />
              </Suspense>
            } />
          </Routes>
          <Toaster 
            position="bottom-right"
            toastOptions={{
              style: {
                background: 'var(--toast-bg)',
                color: 'var(--toast-color)',
                border: '1px solid var(--toast-border)',
                borderRadius: '16px',
              },
            }}
          />
        </BrowserRouter>
      </BookmarkProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
