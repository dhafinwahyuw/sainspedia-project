// Wikipedia API Service — Bilingual (EN + ID)

function getBaseUrl(lang: string = 'en'): string {
  return lang === 'id'
    ? 'https://id.wikipedia.org/w/api.php'
    : 'https://en.wikipedia.org/w/api.php';
}

function getWikiUrl(title: string, lang: string = 'en'): string {
  const base = lang === 'id' ? 'https://id.wikipedia.org/wiki/' : 'https://en.wikipedia.org/wiki/';
  return `${base}${encodeURIComponent(title.replace(/ /g, '_'))}`;
}

export interface WikipediaArticle {
  title: string;
  extract: string;
  thumbnail?: {
    source: string;
    width: number;
    height: number;
  };
  pageid: number;
  url: string;
}

export interface WikipediaSearchResult {
  title: string;
  snippet: string;
  pageid: number;
}

// Search Wikipedia articles
export async function searchWikipedia(query: string, limit: number = 10, lang: string = 'en'): Promise<WikipediaSearchResult[]> {
  const params = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: query,
    format: 'json',
    origin: '*',
    srlimit: limit.toString(),
  });

  try {
    const response = await fetch(`${getBaseUrl(lang)}?${params}`);
    const data = await response.json();
    return data.query?.search || [];
  } catch (error) {
    console.error('Wikipedia search error:', error);
    return [];
  }
}

// Get article summary
export async function getWikipediaSummary(title: string, lang: string = 'en'): Promise<WikipediaArticle | null> {
  const params = new URLSearchParams({
    action: 'query',
    titles: title,
    prop: 'extracts|pageimages',
    exintro: 'true',
    explaintext: 'true',
    piprop: 'thumbnail',
    pithumbsize: '400',
    format: 'json',
    origin: '*',
  });

  try {
    const response = await fetch(`${getBaseUrl(lang)}?${params}`);
    const data = await response.json();
    const pages = data.query?.pages;
    const pageId = Object.keys(pages)[0];
    const page = pages[pageId];
    
    if (pageId === '-1') return null;
    
    return {
      title: page.title,
      extract: page.extract,
      thumbnail: page.thumbnail,
      pageid: page.pageid,
      url: getWikiUrl(page.title, lang),
    };
  } catch (error) {
    console.error('Wikipedia summary error:', error);
    return null;
  }
}

// Get full article content
export async function getWikipediaContent(title: string, lang: string = 'en'): Promise<string | null> {
  const params = new URLSearchParams({
    action: 'parse',
    page: title,
    prop: 'text',
    format: 'json',
    origin: '*',
  });

  try {
    const response = await fetch(`${getBaseUrl(lang)}?${params}`);
    const data = await response.json();
    return data.parse?.text?.['*'] || null;
  } catch (error) {
    console.error('Wikipedia content error:', error);
    return null;
  }
}

// Get random article
export async function getRandomWikipediaArticle(lang: string = 'en'): Promise<WikipediaArticle | null> {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'random',
    grnnamespace: '0',
    grnlimit: '1',
    prop: 'extracts|pageimages',
    exintro: 'true',
    explaintext: 'true',
    piprop: 'thumbnail',
    pithumbsize: '400',
    format: 'json',
    origin: '*',
  });

  try {
    const response = await fetch(`${getBaseUrl(lang)}?${params}`);
    const data = await response.json();
    const pages = data.query?.pages;
    const pageId = Object.keys(pages)[0];
    const page = pages[pageId];
    
    return {
      title: page.title,
      extract: page.extract,
      thumbnail: page.thumbnail,
      pageid: page.pageid,
      url: getWikiUrl(page.title, lang),
    };
  } catch (error) {
    console.error('Random Wikipedia article error:', error);
    return null;
  }
}
