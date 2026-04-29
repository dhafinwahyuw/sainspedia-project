import { useState, useRef, useCallback } from 'react';
import { searchTopics, type ScienceTopic } from '@/data/scienceTopics';
import {
  searchWikipediaUnified,
  searchNASAImages,
  searchPubChem,
  searchINaturalist,
  type UnifiedSearchResult,
} from '@/services/scienceApis';

export interface ApiResults {
  wikipedia: UnifiedSearchResult[];
  nasa: UnifiedSearchResult[];
  pubchem: UnifiedSearchResult[];
  inaturalist: UnifiedSearchResult[];
}

const EMPTY_API: ApiResults = { wikipedia: [], nasa: [], pubchem: [], inaturalist: [] };

export function useUnifiedSearch() {
  const [apiResults, setApiResults] = useState<ApiResults>(EMPTY_API);
  const [apiLoading, setApiLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const searchLocal = useCallback(
    (query: string, lang: string, category: string | null, limit: number = 10): ScienceTopic[] => {
      if (!query && !category) return [];
      let items = searchTopics(query || '', lang);
      if (category) items = items.filter(t => t.category === category);
      return items.slice(0, limit);
    },
    []
  );

  const searchApis = useCallback((query: string, lang: string) => {
    // Cancel previous
    if (timerRef.current) clearTimeout(timerRef.current);
    if (abortRef.current) abortRef.current.abort();

    if (!query || query.length < 2) {
      setApiResults(EMPTY_API);
      setApiLoading(false);
      return;
    }

    setApiLoading(true);

    timerRef.current = setTimeout(async () => {
      const controller = new AbortController();
      abortRef.current = controller;
      const { signal } = controller;

      try {
        const [wiki, nasa, pubchem, inat] = await Promise.allSettled([
          searchWikipediaUnified(query, lang, 5, signal),
          searchNASAImages(query, 5, signal),
          searchPubChem(query, signal),
          searchINaturalist(query, 5, signal),
        ]);

        if (signal.aborted) return;

        setApiResults({
          wikipedia: wiki.status === 'fulfilled' ? wiki.value : [],
          nasa: nasa.status === 'fulfilled' ? nasa.value : [],
          pubchem: pubchem.status === 'fulfilled' ? pubchem.value : [],
          inaturalist: inat.status === 'fulfilled' ? inat.value : [],
        });
      } catch {
        // aborted or network error — ignore
      } finally {
        if (!signal.aborted) setApiLoading(false);
      }
    }, 400);
  }, []);

  const clearApis = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (abortRef.current) abortRef.current.abort();
    setApiResults(EMPTY_API);
    setApiLoading(false);
  }, []);

  return { searchLocal, searchApis, clearApis, apiResults, apiLoading };
}
