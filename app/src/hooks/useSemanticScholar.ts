import { useState, useCallback } from 'react';
import { 
  searchPapers, 
  getPaperDetails, 
  getPaperCitations,
  getRecommendedPapers,
  type Paper 
} from '@/services/semanticScholar';

interface UseSemanticScholarReturn {
  search: (query: string, fields?: string[], limit?: number) => Promise<void>;
  getDetails: (paperId: string) => Promise<void>;
  getCitations: (paperId: string, limit?: number) => Promise<void>;
  getRecommendations: (paperId: string, limit?: number) => Promise<void>;
  papers: Paper[];
  currentPaper: Paper | null;
  citations: any[];
  recommendations: Paper[];
  loading: boolean;
  error: string | null;
}

export function useSemanticScholar(): UseSemanticScholarReturn {
  const [papers, setPapers] = useState<Paper[]>([]);
  const [currentPaper, setCurrentPaper] = useState<Paper | null>(null);
  const [citations, setCitations] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<Paper[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (query: string, fields?: string[], limit: number = 10) => {
    setLoading(true);
    setError(null);
    try {
      const results = await searchPapers(query, fields, limit);
      setPapers(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search papers');
    } finally {
      setLoading(false);
    }
  }, []);

  const getDetails = useCallback(async (paperId: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getPaperDetails(paperId);
      setCurrentPaper(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get paper details');
    } finally {
      setLoading(false);
    }
  }, []);

  const getCitations = useCallback(async (paperId: string, limit: number = 10) => {
    setLoading(true);
    setError(null);
    try {
      const results = await getPaperCitations(paperId, limit);
      setCitations(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get citations');
    } finally {
      setLoading(false);
    }
  }, []);

  const getRecommendations = useCallback(async (paperId: string, limit: number = 10) => {
    setLoading(true);
    setError(null);
    try {
      const results = await getRecommendedPapers(paperId, limit);
      setRecommendations(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get recommendations');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    search,
    getDetails,
    getCitations,
    getRecommendations,
    papers,
    currentPaper,
    citations,
    recommendations,
    loading,
    error,
  };
}
