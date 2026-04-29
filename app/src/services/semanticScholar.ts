// Semantic Scholar API Service
const SEMANTIC_SCHOLAR_API_URL = 'https://api.semanticscholar.org/graph/v1';

export interface Paper {
  paperId: string;
  title: string;
  abstract?: string;
  year?: number;
  citationCount?: number;
  referenceCount?: number;
  authors?: Author[];
  fieldsOfStudy?: string[];
  publicationDate?: string;
  venue?: string;
  url?: string;
}

export interface Author {
  authorId: string;
  name: string;
}

// Search papers
export async function searchPapers(
  query: string, 
  fields: string[] = ['title', 'abstract', 'year', 'citationCount', 'authors', 'fieldsOfStudy'],
  limit: number = 10
): Promise<Paper[]> {
  const params = new URLSearchParams({
    query: query,
    fields: fields.join(','),
    limit: limit.toString(),
  });

  try {
    const response = await fetch(`${SEMANTIC_SCHOLAR_API_URL}/paper/search?${params}`);
    if (!response.ok) throw new Error('Failed to search papers');
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Semantic Scholar search error:', error);
    return [];
  }
}

// Get paper details
export async function getPaperDetails(
  paperId: string,
  fields: string[] = ['title', 'abstract', 'year', 'citationCount', 'referenceCount', 'authors', 'fieldsOfStudy', 'venue']
): Promise<Paper | null> {
  try {
    const response = await fetch(
      `${SEMANTIC_SCHOLAR_API_URL}/paper/${paperId}?fields=${fields.join(',')}`
    );
    if (!response.ok) throw new Error('Failed to get paper details');
    return await response.json();
  } catch (error) {
    console.error('Semantic Scholar paper details error:', error);
    return null;
  }
}

// Get paper citations
export async function getPaperCitations(paperId: string, limit: number = 10): Promise<any[]> {
  try {
    const response = await fetch(
      `${SEMANTIC_SCHOLAR_API_URL}/paper/${paperId}/citations?fields=title,authors,year&limit=${limit}`
    );
    if (!response.ok) throw new Error('Failed to get citations');
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Semantic Scholar citations error:', error);
    return [];
  }
}

// Get author papers
export async function getAuthorPapers(authorId: string, limit: number = 10): Promise<Paper[]> {
  try {
    const response = await fetch(
      `${SEMANTIC_SCHOLAR_API_URL}/author/${authorId}/papers?fields=title,abstract,year,citationCount&limit=${limit}`
    );
    if (!response.ok) throw new Error('Failed to get author papers');
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Semantic Scholar author papers error:', error);
    return [];
  }
}

// Get recommended papers
export async function getRecommendedPapers(paperId: string, limit: number = 10): Promise<Paper[]> {
  try {
    const response = await fetch(
      `${SEMANTIC_SCHOLAR_API_URL}/paper/${paperId}/related?fields=title,abstract,year,citationCount,authors&limit=${limit}`
    );
    if (!response.ok) throw new Error('Failed to get recommended papers');
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Semantic Scholar recommendations error:', error);
    return [];
  }
}
