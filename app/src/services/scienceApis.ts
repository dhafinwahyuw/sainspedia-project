// Unified Science API Service
// All APIs are CORS-safe, free, and require no API key

export interface UnifiedSearchResult {
  id: string;
  title: string;
  description: string;
  source: 'wikipedia' | 'nasa' | 'pubchem' | 'inaturalist';
  sourceUrl?: string;
  imageUrl?: string;
  metadata?: Record<string, string>;
}

// --- Wikipedia Search ---
export async function searchWikipediaUnified(
  query: string,
  lang: string = 'en',
  limit: number = 5,
  signal?: AbortSignal
): Promise<UnifiedSearchResult[]> {
  const baseUrl = lang === 'id'
    ? 'https://id.wikipedia.org/w/api.php'
    : 'https://en.wikipedia.org/w/api.php';

  const params = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: query,
    format: 'json',
    origin: '*',
    srlimit: limit.toString(),
  });

  try {
    const res = await fetch(`${baseUrl}?${params}`, { signal });
    const data = await res.json();
    const results = data.query?.search || [];
    const wikiBase = lang === 'id' ? 'https://id.wikipedia.org/wiki/' : 'https://en.wikipedia.org/wiki/';

    return results.map((r: { pageid: number; title: string; snippet: string }) => ({
      id: `wiki-${r.pageid}`,
      title: r.title,
      description: r.snippet.replace(/<[^>]*>/g, ''),
      source: 'wikipedia' as const,
      sourceUrl: `${wikiBase}${encodeURIComponent(r.title.replace(/ /g, '_'))}`,
    }));
  } catch {
    return [];
  }
}

// --- NASA Images API (no key required) ---
export async function searchNASAImages(
  query: string,
  limit: number = 5,
  signal?: AbortSignal
): Promise<UnifiedSearchResult[]> {
  try {
    const res = await fetch(
      `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image`,
      { signal }
    );
    const data = await res.json();
    const items = (data.collection?.items || []).slice(0, limit);

    return items.map((item: { data: Array<{ nasa_id: string; title: string; description: string }>; links?: Array<{ href: string }> }) => ({
      id: `nasa-${item.data[0]?.nasa_id}`,
      title: item.data[0]?.title || '',
      description: (item.data[0]?.description || '').slice(0, 200),
      source: 'nasa' as const,
      sourceUrl: `https://images.nasa.gov/details/${item.data[0]?.nasa_id}`,
      imageUrl: item.links?.[0]?.href,
    }));
  } catch {
    return [];
  }
}

// --- PubChem compound search ---
export async function searchPubChem(
  query: string,
  signal?: AbortSignal
): Promise<UnifiedSearchResult[]> {
  try {
    const res = await fetch(
      `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(query)}/property/MolecularFormula,MolecularWeight,IUPACName/JSON`,
      { signal }
    );
    if (!res.ok) return [];
    const data = await res.json();
    const props = data.PropertyTable?.Properties || [];

    return props.slice(0, 3).map((p: { CID: number; IUPACName: string; MolecularFormula: string; MolecularWeight: string }) => ({
      id: `pubchem-${p.CID}`,
      title: p.IUPACName || query,
      description: `Formula: ${p.MolecularFormula} • Weight: ${p.MolecularWeight}`,
      source: 'pubchem' as const,
      sourceUrl: `https://pubchem.ncbi.nlm.nih.gov/compound/${p.CID}`,
      metadata: {
        formula: p.MolecularFormula,
        weight: p.MolecularWeight,
      },
    }));
  } catch {
    return [];
  }
}

// --- iNaturalist species search ---
export async function searchINaturalist(
  query: string,
  limit: number = 5,
  signal?: AbortSignal
): Promise<UnifiedSearchResult[]> {
  try {
    const res = await fetch(
      `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(query)}&per_page=${limit}`,
      { signal }
    );
    const data = await res.json();
    const results = data.results || [];

    return results.map((r: {
      id: number;
      name: string;
      preferred_common_name?: string;
      observations_count?: number;
      default_photo?: { medium_url?: string };
      rank?: string;
      wikipedia_url?: string;
    }) => ({
      id: `inat-${r.id}`,
      title: r.preferred_common_name || r.name,
      description: `${r.name}${r.rank ? ` (${r.rank})` : ''}${r.observations_count ? ` • ${r.observations_count.toLocaleString()} observations` : ''}`,
      source: 'inaturalist' as const,
      sourceUrl: r.wikipedia_url || `https://www.inaturalist.org/taxa/${r.id}`,
      imageUrl: r.default_photo?.medium_url,
    }));
  } catch {
    return [];
  }
}
