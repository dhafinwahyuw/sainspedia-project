import { useState, useCallback } from 'react';
import { 
  getAPOD, 
  getMarsPhotos, 
  getEPICImages, 
  getNEO,
  type APODData,
  type MarsPhoto 
} from '@/services/nasa';

interface UseNASAReturn {
  getAstronomyPicture: (date?: string) => Promise<void>;
  getMarsRoverPhotos: (rover?: string, sol?: number, camera?: string) => Promise<void>;
  getEarthImages: () => Promise<void>;
  getNearEarthObjects: (startDate: string, endDate: string) => Promise<void>;
  apod: APODData | null;
  marsPhotos: MarsPhoto[];
  epicImages: any[];
  neoData: any;
  loading: boolean;
  error: string | null;
}

export function useNASA(): UseNASAReturn {
  const [apod, setApod] = useState<APODData | null>(null);
  const [marsPhotos, setMarsPhotos] = useState<MarsPhoto[]>([]);
  const [epicImages, setEpicImages] = useState<any[]>([]);
  const [neoData, setNeoData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getAstronomyPicture = useCallback(async (date?: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getAPOD(date);
      setApod(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get astronomy picture');
    } finally {
      setLoading(false);
    }
  }, []);

  const getMarsRoverPhotos = useCallback(async (rover: string = 'curiosity', sol: number = 1000, camera?: string) => {
    setLoading(true);
    setError(null);
    try {
      const results = await getMarsPhotos(rover, sol, camera);
      setMarsPhotos(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get Mars photos');
    } finally {
      setLoading(false);
    }
  }, []);

  const getEarthImages = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const results = await getEPICImages();
      setEpicImages(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get Earth images');
    } finally {
      setLoading(false);
    }
  }, []);

  const getNearEarthObjects = useCallback(async (startDate: string, endDate: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getNEO(startDate, endDate);
      setNeoData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get NEO data');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    getAstronomyPicture,
    getMarsRoverPhotos,
    getEarthImages,
    getNearEarthObjects,
    apod,
    marsPhotos,
    epicImages,
    neoData,
    loading,
    error,
  };
}
