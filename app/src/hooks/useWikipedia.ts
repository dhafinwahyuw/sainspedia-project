import { useState, useCallback } from 'react';
import { 
  searchWikipedia, 
  getWikipediaSummary, 
  getWikipediaContent,
  getRandomWikipediaArticle,
  type WikipediaArticle,
  type WikipediaSearchResult 
} from '@/services/wikipedia';

interface UseWikipediaReturn {
  search: (query: string, limit?: number, lang?: string) => Promise<void>;
  getSummary: (title: string, lang?: string) => Promise<void>;
  getContent: (title: string, lang?: string) => Promise<void>;
  getRandom: (lang?: string) => Promise<void>;
  clearResults: () => void;
  searchResults: WikipediaSearchResult[];
  article: WikipediaArticle | null;
  content: string | null;
  loading: boolean;
  error: string | null;
}

export function useWikipedia(): UseWikipediaReturn {
  const [searchResults, setSearchResults] = useState<WikipediaSearchResult[]>([]);
  const [article, setArticle] = useState<WikipediaArticle | null>(null);
  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (query: string, limit: number = 10, lang: string = 'en') => {
    setLoading(true);
    setError(null);
    try {
      const results = await searchWikipedia(query, limit, lang);
      setSearchResults(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search Wikipedia');
    } finally {
      setLoading(false);
    }
  }, []);

  const getSummary = useCallback(async (title: string, lang: string = 'en') => {
    setLoading(true);
    setError(null);
    try {
      const result = await getWikipediaSummary(title, lang);
      setArticle(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get article summary');
    } finally {
      setLoading(false);
    }
  }, []);

  const getContent = useCallback(async (title: string, lang: string = 'en') => {
    setLoading(true);
    setError(null);
    try {
      const result = await getWikipediaContent(title, lang);
      setContent(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get article content');
    } finally {
      setLoading(false);
    }
  }, []);

  const getRandom = useCallback(async (lang: string = 'en') => {
    setLoading(true);
    setError(null);
    try {
      const result = await getRandomWikipediaArticle(lang);
      setArticle(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get random article');
    } finally {
      setLoading(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setSearchResults([]);
  }, []);

  return {
    search,
    getSummary,
    getContent,
    getRandom,
    clearResults,
    searchResults,
    article,
    content,
    loading,
    error,
  };
}
