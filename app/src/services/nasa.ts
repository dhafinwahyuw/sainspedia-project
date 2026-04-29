// NASA API Service
const NASA_API_URL = 'https://api.nasa.gov';
// Demo key - in production, use environment variable
const NASA_API_KEY = 'DEMO_KEY';

export interface APODData {
  date: string;
  explanation: string;
  hdurl?: string;
  url: string;
  media_type: 'image' | 'video';
  service_version: string;
  title: string;
  copyright?: string;
}

export interface MarsPhoto {
  id: number;
  sol: number;
  camera: {
    id: number;
    name: string;
    rover_id: number;
    full_name: string;
  };
  img_src: string;
  earth_date: string;
  rover: {
    id: number;
    name: string;
    landing_date: string;
    launch_date: string;
    status: string;
  };
}

// Get Astronomy Picture of the Day
export async function getAPOD(date?: string): Promise<APODData | null> {
  const params = new URLSearchParams({
    api_key: NASA_API_KEY,
  });
  
  if (date) {
    params.append('date', date);
  }

  try {
    const response = await fetch(`${NASA_API_URL}/planetary/apod?${params}`);
    if (!response.ok) throw new Error('Failed to fetch APOD');
    return await response.json();
  } catch (error) {
    console.error('NASA APOD error:', error);
    return null;
  }
}

// Get Mars Rover Photos
export async function getMarsPhotos(rover: string = 'curiosity', sol: number = 1000, camera?: string): Promise<MarsPhoto[]> {
  const params = new URLSearchParams({
    api_key: NASA_API_KEY,
    sol: sol.toString(),
  });
  
  if (camera) {
    params.append('camera', camera);
  }

  try {
    const response = await fetch(`${NASA_API_URL}/mars-photos/api/v1/rovers/${rover}/photos?${params}`);
    if (!response.ok) throw new Error('Failed to fetch Mars photos');
    const data = await response.json();
    return data.photos || [];
  } catch (error) {
    console.error('NASA Mars photos error:', error);
    return [];
  }
}

// Get EPIC Earth Images
export async function getEPICImages(): Promise<any[]> {
  try {
    const response = await fetch(`${NASA_API_URL}/EPIC/api/natural/images?api_key=${NASA_API_KEY}`);
    if (!response.ok) throw new Error('Failed to fetch EPIC images');
    return await response.json();
  } catch (error) {
    console.error('NASA EPIC error:', error);
    return [];
  }
}

// Get Near Earth Objects
export async function getNEO(startDate: string, endDate: string): Promise<any> {
  const params = new URLSearchParams({
    api_key: NASA_API_KEY,
    start_date: startDate,
    end_date: endDate,
  });

  try {
    const response = await fetch(`${NASA_API_URL}/neo/rest/v1/feed?${params}`);
    if (!response.ok) throw new Error('Failed to fetch NEO data');
    return await response.json();
  } catch (error) {
    console.error('NASA NEO error:', error);
    return null;
  }
}
