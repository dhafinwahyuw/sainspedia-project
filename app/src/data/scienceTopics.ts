// Comprehensive Science Topics Database - Optimized
export interface ScienceTopic {
  id: string;
  name: string;
  nameId: string;
  category: string;
  description: string;
  descriptionId: string;
  keywords: string[];
}

export const scienceCategories = [
  { id: 'physics', name: 'Physics', nameId: 'Fisika', color: '#3B6CFF' },
  { id: 'chemistry', name: 'Chemistry', nameId: 'Kimia', color: '#F59E0B' },
  { id: 'biology', name: 'Biology', nameId: 'Biologi', color: '#10B981' },
  { id: 'astronomy', name: 'Astronomy', nameId: 'Astronomi', color: '#8B5CF6' },
  { id: 'earthScience', name: 'Earth Science', nameId: 'Ilmu Bumi', color: '#06B6D4' },
  { id: 'geology', name: 'Geology & Seismology', nameId: 'Geologi & Seismologi', color: '#78716C' },
  { id: 'oceanography', name: 'Oceanography', nameId: 'Oseanografi', color: '#0EA5E9' },
  { id: 'environment', name: 'Environment', nameId: 'Lingkungan', color: '#22C55E' },
  { id: 'climate', name: 'Climate', nameId: 'Iklim', color: '#14B8A6' },
  { id: 'technology', name: 'Technology', nameId: 'Teknologi', color: '#EC4899' },
  { id: 'mathematics', name: 'Mathematics', nameId: 'Matematika', color: '#6366F1' },
  { id: 'medicine', name: 'Medicine', nameId: 'Kedokteran', color: '#EF4444' },
  { id: 'energy', name: 'Energy', nameId: 'Energi', color: '#F97316' },
  { id: 'health', name: 'Health & Pharma', nameId: 'Kesehatan & Farmasi', color: '#F43F5E' },
  { id: 'biodiversity', name: 'Biodiversity', nameId: 'Keanekaragaman Hayati', color: '#84CC16' },
];

// Optimized topics data - reduced for better performance
export const scienceTopics: ScienceTopic[] = [
  // Physics (15 topics)
  { id: 'mechanics', name: 'Mechanics', nameId: 'Mekanika', category: 'physics', description: 'Study of motion, forces, and energy', descriptionId: 'Studi tentang gerak, gaya, dan energi', keywords: ['motion', 'force', 'energy', 'newton', 'velocity'] },
  { id: 'thermodynamics', name: 'Thermodynamics', nameId: 'Termodinamika', category: 'physics', description: 'Study of heat and temperature', descriptionId: 'Studi tentang panas dan suhu', keywords: ['heat', 'temperature', 'entropy', 'energy'] },
  { id: 'electromagnetism', name: 'Electromagnetism', nameId: 'Elektromagnetisme', category: 'physics', description: 'Study of electric and magnetic fields', descriptionId: 'Studi tentang medan listrik dan magnet', keywords: ['electric', 'magnetic', 'field', 'current'] },
  { id: 'quantum-mechanics', name: 'Quantum Mechanics', nameId: 'Mekanika Kuantum', category: 'physics', description: 'Study of matter at atomic scale', descriptionId: 'Studi tentang materi pada skala atom', keywords: ['quantum', 'atom', 'particle', 'wave'] },
  { id: 'relativity', name: 'Theory of Relativity', nameId: 'Teori Relativitas', category: 'physics', description: 'Einstein\'s theories of space and time', descriptionId: 'Teori Einstein tentang ruang dan waktu', keywords: ['einstein', 'space', 'time', 'gravity'] },
  { id: 'optics', name: 'Optics', nameId: 'Optik', category: 'physics', description: 'Study of light and its behavior', descriptionId: 'Studi tentang cahaya dan perilakunya', keywords: ['light', 'lens', 'reflection', 'refraction'] },
  { id: 'nuclear-physics', name: 'Nuclear Physics', nameId: 'Fisika Nuklir', category: 'physics', description: 'Study of atomic nuclei', descriptionId: 'Studi tentang inti atom', keywords: ['nuclear', 'atom', 'fusion', 'fission'] },
  { id: 'particle-physics', name: 'Particle Physics', nameId: 'Fisika Partikel', category: 'physics', description: 'Study of fundamental particles', descriptionId: 'Studi tentang partikel fundamental', keywords: ['particle', 'quark', 'boson', 'hadron'] },
  { id: 'fluid-dynamics', name: 'Fluid Dynamics', nameId: 'Dinamika Fluida', category: 'physics', description: 'Study of fluids in motion', descriptionId: 'Studi tentang fluida dalam gerak', keywords: ['fluid', 'flow', 'viscosity', 'aerodynamics'] },
  { id: 'astrophysics', name: 'Astrophysics', nameId: 'Astrofisika', category: 'physics', description: 'Physics of celestial objects', descriptionId: 'Fisika objek langit', keywords: ['star', 'galaxy', 'black hole', 'cosmos'] },
  { id: 'gravity', name: 'Gravity', nameId: 'Gravitasi', category: 'physics', description: 'The force that attracts objects', descriptionId: 'Gaya yang menarik objek', keywords: ['gravity', 'mass', 'weight', 'orbit'] },
  { id: 'waves', name: 'Wave Physics', nameId: 'Fisika Gelombang', category: 'physics', description: 'Study of wave phenomena', descriptionId: 'Studi tentang fenomena gelombang', keywords: ['wave', 'frequency', 'wavelength', 'amplitude'] },
  { id: 'energy', name: 'Energy', nameId: 'Energi', category: 'physics', description: 'Capacity to do work', descriptionId: 'Kapasitas untuk melakukan kerja', keywords: ['energy', 'kinetic', 'potential', 'power'] },
  { id: 'electricity', name: 'Electricity', nameId: 'Listrik', category: 'physics', description: 'Flow of electric charge', descriptionId: 'Aliran muatan listrik', keywords: ['electric', 'current', 'voltage', 'circuit'] },
  { id: 'magnetism', name: 'Magnetism', nameId: 'Magnetisme', category: 'physics', description: 'Properties of magnets', descriptionId: 'Sifat magnet', keywords: ['magnet', 'field', 'pole', 'electromagnet'] },

  // Chemistry (15 topics)
  { id: 'organic-chemistry', name: 'Organic Chemistry', nameId: 'Kimia Organik', category: 'chemistry', description: 'Study of carbon compounds', descriptionId: 'Studi tentang senyawa karbon', keywords: ['carbon', 'organic', 'hydrocarbon', 'polymer'] },
  { id: 'inorganic-chemistry', name: 'Inorganic Chemistry', nameId: 'Kimia Anorganik', category: 'chemistry', description: 'Study of non-carbon compounds', descriptionId: 'Studi tentang senyawa non-karbon', keywords: ['metal', 'mineral', 'salt', 'acid'] },
  { id: 'physical-chemistry', name: 'Physical Chemistry', nameId: 'Kimia Fisika', category: 'chemistry', description: 'Applying physics to chemical systems', descriptionId: 'Menerapkan fisika pada sistem kimia', keywords: ['thermodynamics', 'kinetics', 'quantum'] },
  { id: 'analytical-chemistry', name: 'Analytical Chemistry', nameId: 'Kimia Analitik', category: 'chemistry', description: 'Study of matter composition', descriptionId: 'Studi tentang komposisi materi', keywords: ['analysis', 'spectroscopy', 'titration'] },
  { id: 'biochemistry', name: 'Biochemistry', nameId: 'Biokimia', category: 'chemistry', description: 'Chemistry of living organisms', descriptionId: 'Kimia organisme hidup', keywords: ['protein', 'enzyme', 'DNA', 'metabolism'] },
  { id: 'periodic-table', name: 'Periodic Table', nameId: 'Tabel Periodik', category: 'chemistry', description: 'Organization of chemical elements', descriptionId: 'Organisasi unsur-unsur kimia', keywords: ['element', 'atom', 'period', 'metal'] },
  { id: 'chemical-bonding', name: 'Chemical Bonding', nameId: 'Ikatan Kimia', category: 'chemistry', description: 'Forces holding atoms together', descriptionId: 'Gaya yang menyatukan atom', keywords: ['bond', 'covalent', 'ionic', 'molecule'] },
  { id: 'chemical-reactions', name: 'Chemical Reactions', nameId: 'Reaksi Kimia', category: 'chemistry', description: 'Processes where substances change', descriptionId: 'Proses di mana zat berubah', keywords: ['reaction', 'catalyst', 'oxidation', 'reduction'] },
  { id: 'acids-bases', name: 'Acids and Bases', nameId: 'Asam dan Basa', category: 'chemistry', description: 'Proton donors and acceptors', descriptionId: 'Donor dan akseptor proton', keywords: ['pH', 'acid', 'base', 'neutralization'] },
  { id: 'electrochemistry', name: 'Electrochemistry', nameId: 'Elektrokimia', category: 'chemistry', description: 'Relationship between electricity and chemistry', descriptionId: 'Hubungan antara listrik dan kimia', keywords: ['battery', 'electrode', 'redox', 'cell'] },
  { id: 'polymers', name: 'Polymers', nameId: 'Polimer', category: 'chemistry', description: 'Large molecules made of repeating units', descriptionId: 'Molekul besar dari unit berulang', keywords: ['plastic', 'rubber', 'fiber', 'monomer'] },
  { id: 'nanochemistry', name: 'Nanochemistry', nameId: 'Nanokimia', category: 'chemistry', description: 'Chemistry at nanoscale', descriptionId: 'Kimia pada skala nano', keywords: ['nano', 'nanoparticle', 'nanotube'] },
  { id: 'environmental-chemistry', name: 'Environmental Chemistry', nameId: 'Kimia Lingkungan', category: 'chemistry', description: 'Chemical processes in the environment', descriptionId: 'Proses kimia di lingkungan', keywords: ['pollution', 'green', 'sustainability'] },
  { id: 'nuclear-chemistry', name: 'Nuclear Chemistry', nameId: 'Kimia Nuklir', category: 'chemistry', description: 'Chemistry of radioactive substances', descriptionId: 'Kimia zat radioaktif', keywords: ['radioactive', 'isotope', 'decay'] },
  { id: 'catalysis', name: 'Catalysis', nameId: 'Katalisis', category: 'chemistry', description: 'Substances that speed up reactions', descriptionId: 'Zat yang mempercepat reaksi', keywords: ['catalyst', 'enzyme', 'reaction'] },

  // Biology (15 topics)
  { id: 'cell-biology', name: 'Cell Biology', nameId: 'Biologi Sel', category: 'biology', description: 'Study of cells and their functions', descriptionId: 'Studi tentang sel dan fungsinya', keywords: ['cell', 'organelle', 'membrane', 'nucleus'] },
  { id: 'genetics', name: 'Genetics', nameId: 'Genetika', category: 'biology', description: 'Study of heredity and genes', descriptionId: 'Studi tentang pewarisan dan gen', keywords: ['DNA', 'gene', 'chromosome', 'inheritance'] },
  { id: 'evolution', name: 'Evolution', nameId: 'Evolusi', category: 'biology', description: 'Change in species over time', descriptionId: 'Perubahan spesies dari waktu ke waktu', keywords: ['natural selection', 'adaptation', 'speciation'] },
  { id: 'ecology', name: 'Ecology', nameId: 'Ekologi', category: 'biology', description: 'Study of organisms and environment', descriptionId: 'Studi tentang organisme dan lingkungan', keywords: ['ecosystem', 'habitat', 'biodiversity'] },
  { id: 'microbiology', name: 'Microbiology', nameId: 'Mikrobiologi', category: 'biology', description: 'Study of microorganisms', descriptionId: 'Studi tentang mikroorganisme', keywords: ['bacteria', 'virus', 'fungi', 'pathogen'] },
  { id: 'botany', name: 'Botany', nameId: 'Botani', category: 'biology', description: 'Study of plants', descriptionId: 'Studi tentang tumbuhan', keywords: ['plant', 'photosynthesis', 'flower', 'root'] },
  { id: 'zoology', name: 'Zoology', nameId: 'Zoologi', category: 'biology', description: 'Study of animals', descriptionId: 'Studi tentang hewan', keywords: ['animal', 'vertebrate', 'invertebrate'] },
  { id: 'human-anatomy', name: 'Human Anatomy', nameId: 'Anatomi Manusia', category: 'biology', description: 'Structure of the human body', descriptionId: 'Struktur tubuh manusia', keywords: ['organ', 'tissue', 'muscle', 'bone'] },
  { id: 'physiology', name: 'Physiology', nameId: 'Fisiologi', category: 'biology', description: 'Function of body systems', descriptionId: 'Fungsi sistem tubuh', keywords: ['function', 'organ', 'system', 'homeostasis'] },
  { id: 'molecular-biology', name: 'Molecular Biology', nameId: 'Biologi Molekuler', category: 'biology', description: 'Biology at molecular level', descriptionId: 'Biologi pada tingkat molekul', keywords: ['DNA', 'RNA', 'protein', 'replication'] },
  { id: 'biotechnology', name: 'Biotechnology', nameId: 'Bioteknologi', category: 'biology', description: 'Using biology for technology', descriptionId: 'Menggunakan biologi untuk teknologi', keywords: ['genetic engineering', 'GMO', 'cloning'] },
  { id: 'immunology', name: 'Immunology', nameId: 'Imunologi', category: 'biology', description: 'Study of immune system', descriptionId: 'Studi tentang sistem kekebalan', keywords: ['antibody', 'vaccine', 'immune', 'pathogen'] },
  { id: 'neuroscience', name: 'Neuroscience', nameId: 'Neurosains', category: 'biology', description: 'Study of nervous system', descriptionId: 'Studi tentang sistem saraf', keywords: ['brain', 'neuron', 'nerve', 'cognition'] },
  { id: 'marine-biology', name: 'Marine Biology', nameId: 'Biologi Laut', category: 'biology', description: 'Study of ocean life', descriptionId: 'Studi tentang kehidupan laut', keywords: ['ocean', 'fish', 'coral', 'marine'] },
  { id: 'photosynthesis', name: 'Photosynthesis', nameId: 'Fotosintesis', category: 'biology', description: 'How plants make food from sunlight', descriptionId: 'Cara tumbuhan membuat makanan dari sinar matahari', keywords: ['chlorophyll', 'light', 'glucose', 'oxygen'] },

  // Astronomy (15 topics)
  { id: 'solar-system', name: 'Solar System', nameId: 'Tata Surya', category: 'astronomy', description: 'Our planetary neighborhood', descriptionId: 'Lingkungan planet kita', keywords: ['planet', 'sun', 'earth', 'mars'] },
  { id: 'stars', name: 'Stars', nameId: 'Bintang', category: 'astronomy', description: 'Giant balls of burning gas', descriptionId: 'Bola raksasa gas yang terbakar', keywords: ['fusion', 'sun', 'brightness', 'color'] },
  { id: 'galaxies', name: 'Galaxies', nameId: 'Galaksi', category: 'astronomy', description: 'Collections of billions of stars', descriptionId: 'Koleksi miliaran bintang', keywords: ['milky way', 'andromeda', 'spiral'] },
  { id: 'black-holes', name: 'Black Holes', nameId: 'Lubang Hitam', category: 'astronomy', description: 'Regions with extreme gravity', descriptionId: 'Wilayah dengan gravitasi ekstrem', keywords: ['singularity', 'event horizon', 'gravity'] },
  { id: 'big-bang', name: 'Big Bang', nameId: 'Big Bang', category: 'astronomy', description: 'Origin of the universe', descriptionId: 'Asal mula alam semesta', keywords: ['origin', 'expansion', 'cosmic'] },
  { id: 'exoplanets', name: 'Exoplanets', nameId: 'Eksoplanet', category: 'astronomy', description: 'Planets outside our solar system', descriptionId: 'Planet di luar tata surya kita', keywords: ['alien', 'habitable', 'discovery'] },
  { id: 'dark-matter', name: 'Dark Matter', nameId: 'Materi Gelap', category: 'astronomy', description: 'Invisible matter in the universe', descriptionId: 'Materi tak terlihat di alam semesta', keywords: ['invisible', 'gravity', 'galaxy'] },
  { id: 'dark-energy', name: 'Dark Energy', nameId: 'Energi Gelap', category: 'astronomy', description: 'Force accelerating universe expansion', descriptionId: 'Gaya yang mempercepat ekspansi alam semesta', keywords: ['expansion', 'acceleration', 'cosmos'] },
  { id: 'nebulae', name: 'Nebulae', nameId: 'Nebula', category: 'astronomy', description: 'Clouds of gas and dust in space', descriptionId: 'Awan gas dan debu di angkasa', keywords: ['cloud', 'gas', 'dust', 'star formation'] },
  { id: 'supernovae', name: 'Supernovae', nameId: 'Supernova', category: 'astronomy', description: 'Explosive death of massive stars', descriptionId: 'Kematian eksplosif bintang masif', keywords: ['explosion', 'star death', 'heavy elements'] },
  { id: 'comets', name: 'Comets', nameId: 'Komet', category: 'astronomy', description: 'Icy bodies orbiting the sun', descriptionId: 'Benda es yang mengorbit matahari', keywords: ['ice', 'tail', 'orbit', 'oort cloud'] },
  { id: 'asteroids', name: 'Asteroids', nameId: 'Asteroid', category: 'astronomy', description: 'Rocky objects in space', descriptionId: 'Objek berbatu di angkasa', keywords: ['rock', 'belt', 'impact', 'meteor'] },
  { id: 'constellations', name: 'Constellations', nameId: 'Konstelasi', category: 'astronomy', description: 'Patterns of stars in the sky', descriptionId: 'Pola bintang di langit', keywords: ['pattern', 'star', 'mythology', 'zodiac'] },
  { id: 'telescopes', name: 'Telescopes', nameId: 'Teleskop', category: 'astronomy', description: 'Tools for observing space', descriptionId: 'Alat untuk mengamati angkasa', keywords: ['observation', 'lens', 'mirror', 'hubble'] },
  { id: 'space-exploration', name: 'Space Exploration', nameId: 'Eksplorasi Angkasa', category: 'astronomy', description: 'Human journey beyond Earth', descriptionId: 'Perjalanan manusia melampaui Bumi', keywords: ['rocket', 'satellite', 'astronaut', 'mars'] },

  // Earth Science (10 topics)
  { id: 'plate-tectonics', name: 'Plate Tectonics', nameId: 'Tektonik Lempeng', category: 'earthScience', description: 'Movement of Earth\'s crust', descriptionId: 'Gerakan kerak Bumi', keywords: ['continental drift', 'earthquake', 'volcano'] },
  { id: 'volcanoes', name: 'Volcanoes', nameId: 'Gunung Berapi', category: 'earthScience', description: 'Openings in Earth\'s crust', descriptionId: 'Bukaan di kerak Bumi', keywords: ['magma', 'lava', 'eruption', 'crater'] },
  { id: 'earthquakes', name: 'Earthquakes', nameId: 'Gempa Bumi', category: 'earthScience', description: 'Sudden ground shaking', descriptionId: 'Guncangan tanah tiba-tiba', keywords: ['seismic', 'fault', 'magnitude', 'tsunami'] },
  { id: 'weather', name: 'Weather', nameId: 'Cuaca', category: 'earthScience', description: 'Atmospheric conditions', descriptionId: 'Kondisi atmosfer', keywords: ['temperature', 'precipitation', 'wind', 'cloud'] },
  { id: 'climate', name: 'Climate', nameId: 'Iklim', category: 'earthScience', description: 'Long-term weather patterns', descriptionId: 'Pola cuaca jangka panjang', keywords: ['temperature', 'rainfall', 'pattern'] },
  { id: 'oceanography', name: 'Oceanography', nameId: 'Oseanografi', category: 'earthScience', description: 'Study of oceans', descriptionId: 'Studi tentang lautan', keywords: ['ocean', 'current', 'wave', 'tide'] },
  { id: 'geology', name: 'Geology', nameId: 'Geologi', category: 'earthScience', description: 'Study of Earth\'s materials', descriptionId: 'Studi tentang material Bumi', keywords: ['rock', 'mineral', 'fossil', 'formation'] },
  { id: 'minerals', name: 'Minerals', nameId: 'Mineral', category: 'earthScience', description: 'Naturally occurring inorganic solids', descriptionId: 'Padatan anorganik yang terjadi alami', keywords: ['crystal', 'hardness', 'composition'] },
  { id: 'rocks', name: 'Rocks', nameId: 'Batu', category: 'earthScience', description: 'Solid aggregates of minerals', descriptionId: 'Agregat padat mineral', keywords: ['igneous', 'sedimentary', 'metamorphic'] },
  { id: 'fossils', name: 'Fossils', nameId: 'Fosil', category: 'earthScience', description: 'Preserved remains of organisms', descriptionId: 'Sisa organisme yang terawetkan', keywords: ['paleontology', 'extinction', 'evolution'] },

  // Geology & Seismology (10 topics)
  { id: 'seismology', name: 'Seismology', nameId: 'Seismologi', category: 'geology', description: 'Study of earthquakes and seismic waves', descriptionId: 'Studi tentang gempa bumi dan gelombang seismik', keywords: ['earthquake', 'seismic', 'wave', 'fault'] },
  { id: 'earth-structure', name: 'Earth Structure', nameId: 'Struktur Bumi', category: 'geology', description: 'Internal layers of the Earth', descriptionId: 'Lapisan internal Bumi', keywords: ['crust', 'mantle', 'core', 'lithosphere'] },
  { id: 'mountain-formation', name: 'Mountain Formation', nameId: 'Pembentukan Gunung', category: 'geology', description: 'How mountains are formed', descriptionId: 'Cara gunung terbentuk', keywords: ['orogeny', 'folding', 'faulting', 'volcanic'] },
  { id: 'sedimentary-rocks', name: 'Sedimentary Rocks', nameId: 'Batu Sedimen', category: 'geology', description: 'Rocks formed by accumulation', descriptionId: 'Batu yang terbentuk dari akumulasi', keywords: ['sediment', 'layer', 'fossil', 'erosion'] },
  { id: 'igneous-rocks', name: 'Igneous Rocks', nameId: 'Batu Beku', category: 'geology', description: 'Rocks formed from cooled magma', descriptionId: 'Batu yang terbentuk dari magma yang mendingin', keywords: ['magma', 'lava', 'crystal', 'intrusion'] },
  { id: 'metamorphic-rocks', name: 'Metamorphic Rocks', nameId: 'Batu Metamorf', category: 'geology', description: 'Rocks changed by heat and pressure', descriptionId: 'Batu yang berubah karena panas dan tekanan', keywords: ['heat', 'pressure', 'recrystallization', 'foliation'] },
  { id: 'earthquake-waves', name: 'Seismic Waves', nameId: 'Gelombang Seismik', category: 'geology', description: 'Waves that travel through Earth', descriptionId: 'Gelombang yang merambat melalui Bumi', keywords: ['P-wave', 'S-wave', 'surface wave', 'epicenter'] },
  { id: 'richter-scale', name: 'Richter Scale', nameId: 'Skala Richter', category: 'geology', description: 'Scale for measuring earthquake magnitude', descriptionId: 'Skala untuk mengukur magnitudo gempa', keywords: ['magnitude', 'intensity', 'measurement', 'seismograph'] },
  { id: 'tsunami', name: 'Tsunami', nameId: 'Tsunami', category: 'geology', description: 'Giant ocean waves caused by earthquakes', descriptionId: 'Gelombang laut raksasa akibat gempa', keywords: ['earthquake', 'ocean', 'wave', 'disaster'] },
  { id: 'volcanic-eruption', name: 'Volcanic Eruptions', nameId: 'Letusan Gunung Berapi', category: 'geology', description: 'Eruption of molten rock from Earth', descriptionId: 'Letusan batuan cair dari Bumi', keywords: ['magma', 'lava', 'ash', 'pyroclastic'] },

  // Oceanography (10 topics)
  { id: 'ocean-currents', name: 'Ocean Currents', nameId: 'Arus Laut', category: 'oceanography', description: 'Large-scale water movements in oceans', descriptionId: 'Gerakan air berskala besar di lautan', keywords: ['current', 'gyre', 'thermohaline', 'circulation'] },
  { id: 'tides', name: 'Tides', nameId: 'Pasang Surut', category: 'oceanography', description: 'Rise and fall of sea levels', descriptionId: 'Naik turunnya permukaan laut', keywords: ['moon', 'gravity', 'high', 'low'] },
  { id: 'waves', name: 'Ocean Waves', nameId: 'Gelombang Laut', category: 'oceanography', description: 'Waves on the ocean surface', descriptionId: 'Gelombang di permukaan laut', keywords: ['wave', 'swell', 'breaker', 'tsunami'] },
  { id: 'marine-ecosystem', name: 'Marine Ecosystems', nameId: 'Ekosistem Laut', category: 'oceanography', description: 'Ecosystems in ocean environments', descriptionId: 'Ekosistem di lingkungan laut', keywords: ['coral reef', 'kelp forest', 'deep sea', 'estuary'] },
  { id: 'ocean-zones', name: 'Ocean Zones', nameId: 'Zona Lautan', category: 'oceanography', description: 'Different depth zones in the ocean', descriptionId: 'Zona kedalaman berbeda di lautan', keywords: ['photic', 'aphotic', 'abyssal', 'hadal'] },
  { id: 'salinity', name: 'Ocean Salinity', nameId: 'Salinitas Laut', category: 'oceanography', description: 'Salt content in seawater', descriptionId: 'Kandungan garam di air laut', keywords: ['salt', 'evaporation', 'freshwater', 'brine'] },
  { id: 'coral-reefs', name: 'Coral Reefs', nameId: 'Terumbu Karang', category: 'oceanography', description: 'Underwater ecosystems built by corals', descriptionId: 'Ekosistem bawah air yang dibangun karang', keywords: ['coral', 'polyps', 'bleaching', 'biodiversity'] },
  { id: 'deep-sea', name: 'Deep Sea', nameId: 'Laut Dalam', category: 'oceanography', description: 'The deepest parts of the ocean', descriptionId: 'Bagian terdalam dari lautan', keywords: ['abyss', 'pressure', 'bioluminescence', 'extremophile'] },
  { id: 'ocean-acidification', name: 'Ocean Acidification', nameId: 'Asidifikasi Laut', category: 'oceanography', description: 'Decrease in ocean pH due to CO2', descriptionId: 'Penurunan pH laut akibat CO2', keywords: ['pH', 'carbon dioxide', 'shellfish', 'coral'] },
  { id: 'el-nino', name: 'El Niño', nameId: 'El Niño', category: 'oceanography', description: 'Climate pattern affecting Pacific Ocean', descriptionId: 'Pola iklim yang mempengaruhi Samudra Pasifik', keywords: ['ENSO', 'temperature', 'weather', 'climate'] },

  // Environment (10 topics)
  { id: 'pollution', name: 'Pollution', nameId: 'Polusi', category: 'environment', description: 'Contamination of the environment', descriptionId: 'Kontaminasi lingkungan', keywords: ['air', 'water', 'soil', 'waste'] },
  { id: 'air-quality', name: 'Air Quality', nameId: 'Kualitas Udara', category: 'environment', description: 'Condition of the air we breathe', descriptionId: 'Kondisi udara yang kita hirup', keywords: ['AQI', 'pollutant', 'PM2.5', 'ozone'] },
  { id: 'water-pollution', name: 'Water Pollution', nameId: 'Pencemaran Air', category: 'environment', description: 'Contamination of water bodies', descriptionId: 'Kontaminasi badan air', keywords: ['sewage', 'chemical', 'oil spill', 'eutrophication'] },
  { id: 'deforestation', name: 'Deforestation', nameId: 'Deforestasi', category: 'environment', description: 'Clearing of forests', descriptionId: 'Pembersihan hutan', keywords: ['forest', 'logging', 'habitat loss', 'carbon'] },
  { id: 'biodiversity-loss', name: 'Biodiversity Loss', nameId: 'Kehilangan Keanekaragaman Hayati', category: 'environment', description: 'Decline in biological diversity', descriptionId: 'Penurunan keragaman hayati', keywords: ['extinction', 'species', 'habitat', 'conservation'] },
  { id: 'renewable-resources', name: 'Renewable Resources', nameId: 'Sumber Daya Terbarukan', category: 'environment', description: 'Natural resources that can be replenished', descriptionId: 'Sumber daya alam yang dapat diperbarui', keywords: ['solar', 'wind', 'water', 'biomass'] },
  { id: 'waste-management', name: 'Waste Management', nameId: 'Pengelolaan Limbah', category: 'environment', description: 'Handling and disposal of waste', descriptionId: 'Penanganan dan pembuangan limbah', keywords: ['recycling', 'composting', 'landfill', 'reduction'] },
  { id: 'ecosystem-services', name: 'Ecosystem Services', nameId: 'Jasa Ekosistem', category: 'environment', description: 'Benefits humans get from ecosystems', descriptionId: 'Manfaat yang didapat manusia dari ekosistem', keywords: ['pollination', 'water purification', 'carbon storage'] },
  { id: 'invasive-species', name: 'Invasive Species', nameId: 'Spesies Invasif', category: 'environment', description: 'Non-native species that cause harm', descriptionId: 'Spesies non-native yang menyebabkan kerugian', keywords: ['alien', 'native', 'competition', 'ecosystem'] },
  { id: 'sustainable-development', name: 'Sustainable Development', nameId: 'Pembangunan Berkelanjutan', category: 'environment', description: 'Development meeting present needs', descriptionId: 'Pembangunan yang memenuhi kebutuhan sekarang', keywords: ['sustainability', 'future', 'balance', 'green'] },

  // Climate (10 topics)
  { id: 'climate-change', name: 'Climate Change', nameId: 'Perubahan Iklim', category: 'climate', description: 'Long-term shifts in temperatures', descriptionId: 'Perubahan suhu jangka panjang', keywords: ['global warming', 'greenhouse', 'emission', 'carbon'] },
  { id: 'global-warming', name: 'Global Warming', nameId: 'Pemanasan Global', category: 'climate', description: 'Rising average global temperatures', descriptionId: 'Kenaikan suhu rata-rata global', keywords: ['temperature', 'greenhouse gas', 'CO2', 'ice melt'] },
  { id: 'greenhouse-effect', name: 'Greenhouse Effect', nameId: 'Efek Rumah Kaca', category: 'climate', description: 'Trapping of heat by atmosphere', descriptionId: 'Perangkapan panas oleh atmosfer', keywords: ['greenhouse gas', 'infrared', 'warming', 'atmosphere'] },
  { id: 'carbon-cycle', name: 'Carbon Cycle', nameId: 'Siklus Karbon', category: 'climate', description: 'Movement of carbon through Earth systems', descriptionId: 'Pergerakan karbon melalui sistem Bumi', keywords: ['carbon', 'dioxide', 'photosynthesis', 'respiration'] },
  { id: 'ozone-layer', name: 'Ozone Layer', nameId: 'Lapisan Ozon', category: 'climate', description: 'Protective layer in the atmosphere', descriptionId: 'Lapisan pelindung di atmosfer', keywords: ['ozone', 'UV', 'CFC', 'protection'] },
  { id: 'sea-level-rise', name: 'Sea Level Rise', nameId: 'Kenaikan Permukaan Laut', category: 'climate', description: 'Increasing global sea levels', descriptionId: 'Peningkatan permukaan laut global', keywords: ['melting ice', 'thermal expansion', 'coastal', 'flooding'] },
  { id: 'extreme-weather', name: 'Extreme Weather', nameId: 'Cuaca Ekstrem', category: 'climate', description: 'Severe and unusual weather events', descriptionId: 'Peristiwa cuaca yang parah dan tidak biasa', keywords: ['hurricane', 'drought', 'flood', 'heatwave'] },
  { id: 'climate-models', name: 'Climate Models', nameId: 'Model Iklim', category: 'climate', description: 'Computer simulations of climate', descriptionId: 'Simulasi komputer iklim', keywords: ['simulation', 'prediction', 'projection', 'data'] },
  { id: 'carbon-footprint', name: 'Carbon Footprint', nameId: 'Jejak Karbon', category: 'climate', description: 'Total greenhouse gas emissions', descriptionId: 'Total emisi gas rumah kaca', keywords: ['emission', 'CO2', 'lifestyle', 'reduction'] },
  { id: 'ipcc', name: 'IPCC', nameId: 'IPCC', category: 'climate', description: 'Intergovernmental Panel on Climate Change', descriptionId: 'Panel Antarpemerintah tentang Perubahan Iklim', keywords: ['UN', 'report', 'science', 'policy'] },

  // Technology (15 topics)
  { id: 'artificial-intelligence', name: 'Artificial Intelligence', nameId: 'Kecerdasan Buatan', category: 'technology', description: 'Machines that mimic human intelligence', descriptionId: 'Mesin yang meniru kecerdasan manusia', keywords: ['machine learning', 'neural network', 'deep learning'] },
  { id: 'quantum-computing', name: 'Quantum Computing', nameId: 'Komputasi Kuantum', category: 'technology', description: 'Computing using quantum mechanics', descriptionId: 'Komputasi menggunakan mekanika kuantum', keywords: ['qubit', 'superposition', 'entanglement'] },
  { id: 'robotics', name: 'Robotics', nameId: 'Robotika', category: 'technology', description: 'Design and operation of robots', descriptionId: 'Desain dan operasi robot', keywords: ['automation', 'mechanical', 'sensor', 'AI'] },
  { id: 'nanotechnology', name: 'Nanotechnology', nameId: 'Nanoteknologi', category: 'technology', description: 'Technology at nanoscale', descriptionId: 'Teknologi pada skala nano', keywords: ['nano', 'molecular', 'material', 'medicine'] },
  { id: 'biotechnology', name: 'Biotechnology', nameId: 'Bioteknologi', category: 'technology', description: 'Technology using biological systems', descriptionId: 'Teknologi menggunakan sistem biologis', keywords: ['genetic', 'engineering', 'medicine', 'agriculture'] },
  { id: 'renewable-energy', name: 'Renewable Energy', nameId: 'Energi Terbarukan', category: 'technology', description: 'Energy from natural sources', descriptionId: 'Energi dari sumber alami', keywords: ['solar', 'wind', 'hydro', 'geothermal'] },
  { id: 'nuclear-energy', name: 'Nuclear Energy', nameId: 'Energi Nuklir', category: 'technology', description: 'Energy from nuclear reactions', descriptionId: 'Energi dari reaksi nuklir', keywords: ['fission', 'fusion', 'reactor', 'radiation'] },
  { id: 'space-technology', name: 'Space Technology', nameId: 'Teknologi Angkasa', category: 'technology', description: 'Technology for space exploration', descriptionId: 'Teknologi untuk eksplorasi angkasa', keywords: ['satellite', 'rocket', 'spacecraft', 'telescope'] },
  { id: 'internet', name: 'Internet', nameId: 'Internet', category: 'technology', description: 'Global network of computers', descriptionId: 'Jaringan global komputer', keywords: ['web', 'network', 'protocol', 'communication'] },
  { id: 'cybersecurity', name: 'Cybersecurity', nameId: 'Keamanan Siber', category: 'technology', description: 'Protection of computer systems', descriptionId: 'Perlindungan sistem komputer', keywords: ['hacking', 'encryption', 'firewall', 'privacy'] },
  { id: 'blockchain', name: 'Blockchain', nameId: 'Blockchain', category: 'technology', description: 'Distributed digital ledger', descriptionId: 'Buku besar digital terdistribusi', keywords: ['cryptocurrency', 'bitcoin', 'decentralized'] },
  { id: 'virtual-reality', name: 'Virtual Reality', nameId: 'Realitas Virtual', category: 'technology', description: 'Immersive simulated environments', descriptionId: 'Lingkungan simulasi yang imersif', keywords: ['VR', 'headset', 'immersion', 'simulation'] },
  { id: '3d-printing', name: '3D Printing', nameId: 'Pencetakan 3D', category: 'technology', description: 'Creating three-dimensional objects', descriptionId: 'Membuat objek tiga dimensi', keywords: ['additive', 'manufacturing', 'prototype', 'layer'] },
  { id: 'drones', name: 'Drones', nameId: 'Drone', category: 'technology', description: 'Unmanned aerial vehicles', descriptionId: 'Kendaraan udara tanpa awak', keywords: ['UAV', 'quadcopter', 'aerial', 'remote'] },
  { id: 'electric-vehicles', name: 'Electric Vehicles', nameId: 'Kendaraan Listrik', category: 'technology', description: 'Vehicles powered by electricity', descriptionId: 'Kendaraan yang ditenagai listrik', keywords: ['battery', 'motor', 'charging', 'green'] },

  // Mathematics (10 topics)
  { id: 'algebra', name: 'Algebra', nameId: 'Aljabar', category: 'mathematics', description: 'Study of mathematical symbols', descriptionId: 'Studi tentang simbol matematika', keywords: ['equation', 'variable', 'expression', 'function'] },
  { id: 'geometry', name: 'Geometry', nameId: 'Geometri', category: 'mathematics', description: 'Study of shapes and spaces', descriptionId: 'Studi tentang bentuk dan ruang', keywords: ['shape', 'angle', 'triangle', 'circle'] },
  { id: 'calculus', name: 'Calculus', nameId: 'Kalkulus', category: 'mathematics', description: 'Study of continuous change', descriptionId: 'Studi tentang perubahan kontinu', keywords: ['derivative', 'integral', 'limit', 'rate'] },
  { id: 'statistics', name: 'Statistics', nameId: 'Statistika', category: 'mathematics', description: 'Study of data analysis', descriptionId: 'Studi tentang analisis data', keywords: ['probability', 'data', 'distribution', 'inference'] },
  { id: 'trigonometry', name: 'Trigonometry', nameId: 'Trigonometri', category: 'mathematics', description: 'Study of triangles and angles', descriptionId: 'Studi tentang segitiga dan sudut', keywords: ['sine', 'cosine', 'tangent', 'angle'] },
  { id: 'number-theory', name: 'Number Theory', nameId: 'Teori Bilangan', category: 'mathematics', description: 'Study of integers', descriptionId: 'Studi tentang bilangan bulat', keywords: ['prime', 'integer', 'divisibility', 'modular'] },
  { id: 'linear-algebra', name: 'Linear Algebra', nameId: 'Aljabar Linear', category: 'mathematics', description: 'Study of vectors and matrices', descriptionId: 'Studi tentang vektor dan matriks', keywords: ['vector', 'matrix', 'equation', 'space'] },
  { id: 'probability', name: 'Probability', nameId: 'Peluang', category: 'mathematics', description: 'Study of chance', descriptionId: 'Studi tentang peluang', keywords: ['chance', 'event', 'random', 'odds'] },
  { id: 'pi', name: 'Pi (π)', nameId: 'Pi (π)', category: 'mathematics', description: 'Ratio of circle circumference to diameter', descriptionId: 'Rasio keliling lingkaran dengan diameter', keywords: ['circle', 'irrational', 'constant', '3.14'] },
  { id: 'pythagorean-theorem', name: 'Pythagorean Theorem', nameId: 'Teorema Pythagoras', category: 'mathematics', description: 'a² + b² = c² for right triangles', descriptionId: 'a² + b² = c² untuk segitiga siku-siku', keywords: ['triangle', 'hypotenuse', 'right angle'] },

  // Medicine (15 topics)
  { id: 'human-body', name: 'Human Body', nameId: 'Tubuh Manusia', category: 'medicine', description: 'Structure and function of the body', descriptionId: 'Struktur dan fungsi tubuh', keywords: ['organ', 'system', 'tissue', 'cell'] },
  { id: 'circulatory-system', name: 'Circulatory System', nameId: 'Sistem Peredaran Darah', category: 'medicine', description: 'System transporting blood', descriptionId: 'Sistem yang mengangkut darah', keywords: ['heart', 'blood', 'vessel', 'artery'] },
  { id: 'respiratory-system', name: 'Respiratory System', nameId: 'Sistem Pernapasan', category: 'medicine', description: 'System for breathing', descriptionId: 'Sistem untuk bernapas', keywords: ['lung', 'oxygen', 'breathing', 'airway'] },
  { id: 'digestive-system', name: 'Digestive System', nameId: 'Sistem Pencernaan', category: 'medicine', description: 'System breaking down food', descriptionId: 'Sistem yang mencerna makanan', keywords: ['stomach', 'intestine', 'enzyme', 'absorption'] },
  { id: 'nervous-system', name: 'Nervous System', nameId: 'Sistem Saraf', category: 'medicine', description: 'System controlling body functions', descriptionId: 'Sistem yang mengontrol fungsi tubuh', keywords: ['brain', 'nerve', 'spinal cord', 'signal'] },
  { id: 'immune-system', name: 'Immune System', nameId: 'Sistem Kekebalan', category: 'medicine', description: 'System defending against disease', descriptionId: 'Sistem yang bertahan melawan penyakit', keywords: ['antibody', 'white blood cell', 'defense'] },
  { id: 'skeletal-system', name: 'Skeletal System', nameId: 'Sistem Rangka', category: 'medicine', description: 'Bones supporting the body', descriptionId: 'Tulang yang menopang tubuh', keywords: ['bone', 'joint', 'skull', 'spine'] },
  { id: 'muscular-system', name: 'Muscular System', nameId: 'Sistem Otot', category: 'medicine', description: 'Muscles enabling movement', descriptionId: 'Otot yang memungkinkan gerakan', keywords: ['muscle', 'contraction', 'skeletal'] },
  { id: 'endocrine-system', name: 'Endocrine System', nameId: 'Sistem Endokrin', category: 'medicine', description: 'Hormone-producing glands', descriptionId: 'Kelenjar yang memproduksi hormon', keywords: ['hormone', 'gland', 'thyroid', 'adrenal'] },
  { id: 'dna', name: 'DNA', nameId: 'DNA', category: 'medicine', description: 'Genetic blueprint of life', descriptionId: 'Cetak biru genetika kehidupan', keywords: ['gene', 'helix', 'nucleotide', 'chromosome'] },
  { id: 'cells', name: 'Cells', nameId: 'Sel', category: 'medicine', description: 'Basic unit of life', descriptionId: 'Unit dasar kehidupan', keywords: ['membrane', 'nucleus', 'cytoplasm', 'organelle'] },
  { id: 'viruses', name: 'Viruses', nameId: 'Virus', category: 'medicine', description: 'Infectious agents', descriptionId: 'Agen infeksius', keywords: ['infection', 'host', 'replication', 'disease'] },
  { id: 'cancer', name: 'Cancer', nameId: 'Kanker', category: 'medicine', description: 'Uncontrolled cell growth', descriptionId: 'Pertumbuhan sel yang tidak terkontrol', keywords: ['tumor', 'metastasis', 'chemotherapy'] },
  { id: 'vaccines', name: 'Vaccines', nameId: 'Vaksin', category: 'medicine', description: 'Preventive medical treatments', descriptionId: 'Pengobatan pencegahan', keywords: ['immunity', 'prevention', 'antibody', 'protection'] },
  { id: 'antibiotics', name: 'Antibiotics', nameId: 'Antibiotik', category: 'medicine', description: 'Medicines fighting bacterial infections', descriptionId: 'Obat yang melawan infeksi bakteri', keywords: ['bacteria', 'infection', 'resistance', 'penicillin'] },

  // Energy (10 topics)
  { id: 'solar-energy', name: 'Solar Energy', nameId: 'Energi Surya', category: 'energy', description: 'Energy from the sun', descriptionId: 'Energi dari matahari', keywords: ['sun', 'photovoltaic', 'panel', 'renewable'] },
  { id: 'wind-energy', name: 'Wind Energy', nameId: 'Energi Angin', category: 'energy', description: 'Energy from wind', descriptionId: 'Energi dari angin', keywords: ['wind', 'turbine', 'blade', 'generator'] },
  { id: 'hydroelectric', name: 'Hydroelectric Power', nameId: 'Tenaga Hidroelektrik', category: 'energy', description: 'Electricity from flowing water', descriptionId: 'Listrik dari air yang mengalir', keywords: ['dam', 'turbine', 'water', 'renewable'] },
  { id: 'geothermal', name: 'Geothermal Energy', nameId: 'Energi Panas Bumi', category: 'energy', description: 'Heat energy from Earth', descriptionId: 'Energi panas dari Bumi', keywords: ['heat', 'underground', 'steam', 'volcano'] },
  { id: 'biomass', name: 'Biomass Energy', nameId: 'Energi Biomassa', category: 'energy', description: 'Energy from organic matter', descriptionId: 'Energi dari materi organik', keywords: ['organic', 'plant', 'waste', 'biofuel'] },
  { id: 'nuclear-power', name: 'Nuclear Power', nameId: 'Tenaga Nuklir', category: 'energy', description: 'Energy from nuclear reactions', descriptionId: 'Energi dari reaksi nuklir', keywords: ['fission', 'fusion', 'reactor', 'uranium'] },
  { id: 'fossil-fuels', name: 'Fossil Fuels', nameId: 'Bahan Bakar Fosil', category: 'energy', description: 'Energy from ancient organic matter', descriptionId: 'Energi dari materi organik kuno', keywords: ['coal', 'oil', 'natural gas', 'petroleum'] },
  { id: 'energy-storage', name: 'Energy Storage', nameId: 'Penyimpanan Energi', category: 'energy', description: 'Storing energy for later use', descriptionId: 'Menyimpan energi untuk digunakan nanti', keywords: ['battery', 'grid', 'pumped hydro', 'flywheel'] },
  { id: 'smart-grid', name: 'Smart Grid', nameId: 'Jaringan Cerdas', category: 'energy', description: 'Modernized electrical grid', descriptionId: 'Jaringan listrik yang modern', keywords: ['grid', 'digital', 'efficiency', 'monitoring'] },
  { id: 'energy-efficiency', name: 'Energy Efficiency', nameId: 'Efisiensi Energi', category: 'energy', description: 'Using less energy for same output', descriptionId: 'Menggunakan lebih sedikit energi untuk output yang sama', keywords: ['conservation', 'saving', 'LED', 'insulation'] },

  // New Chemistry Topics
  { id: 'molecular-structure', name: 'Molecular Structure', nameId: 'Struktur Molekul', category: 'chemistry', description: '3D arrangement of atoms in molecules', descriptionId: 'Susunan atom 3D dalam molekul', keywords: ['atom', 'bond', 'geometry', 'isomer'] },
  { id: 'chemical-thermodynamics', name: 'Chemical Thermodynamics', nameId: 'Termodinamika Kimia', category: 'chemistry', description: 'Energy changes in chemical processes', descriptionId: 'Perubahan energi dalam proses kimia', keywords: ['energy', 'entropy', 'enthalpy', 'heat'] },
  { id: 'spectroscopy', name: 'Spectroscopy', nameId: 'Spektroskopi', category: 'chemistry', description: 'Study of matter interaction with light', descriptionId: 'Studi interaksi materi dengan cahaya', keywords: ['light', 'spectrum', 'absorption', 'emission'] },
  { id: 'chromatography', name: 'Chromatography', nameId: 'Kromatografi', category: 'chemistry', description: 'Technique for separating mixtures', descriptionId: 'Teknik untuk memisahkan campuran', keywords: ['separation', 'mixture', 'mobile phase', 'stationary phase'] },
  { id: 'photochemistry', name: 'Photochemistry', nameId: 'Fotokimia', category: 'chemistry', description: 'Chemical reactions caused by light', descriptionId: 'Reaksi kimia yang disebabkan oleh cahaya', keywords: ['light', 'reaction', 'photon', 'energy'] },

  // Biodiversity Topics
  { id: 'species-classification', name: 'Species Classification', nameId: 'Klasifikasi Spesies', category: 'biodiversity', description: 'Organizing organisms into groups', descriptionId: 'Mengorganisir organisme ke dalam kelompok', keywords: ['taxonomy', 'genus', 'species', 'kingdom'] },
  { id: 'endangered-species', name: 'Endangered Species', nameId: 'Spesies Terancam', category: 'biodiversity', description: 'Species at risk of extinction', descriptionId: 'Spesies yang berisiko punah', keywords: ['extinction', 'conservation', 'red list', 'threatened'] },
  { id: 'tropical-rainforests', name: 'Tropical Rainforests', nameId: 'Hutan Hujan Tropis', category: 'biodiversity', description: 'Dense forests near the equator', descriptionId: 'Hutan lebat di dekat khatulistiwa', keywords: ['forest', 'canopy', 'biodiversity', 'tropics'] },
  { id: 'migration-patterns', name: 'Migration Patterns', nameId: 'Pola Migrasi', category: 'biodiversity', description: 'Seasonal animal movements', descriptionId: 'Pergerakan hewan musiman', keywords: ['migration', 'animal', 'route', 'season'] },
  { id: 'pollination', name: 'Pollination', nameId: 'Penyerbukan', category: 'biodiversity', description: 'Transfer of pollen for plant reproduction', descriptionId: 'Transfer serbuk sari untuk reproduksi tumbuhan', keywords: ['pollen', 'flower', 'bee', 'reproduction'] },
  { id: 'mangrove-ecosystems', name: 'Mangrove Ecosystems', nameId: 'Ekosistem Mangrove', category: 'biodiversity', description: 'Coastal forests in tropical regions', descriptionId: 'Hutan pesisir di daerah tropis', keywords: ['mangrove', 'coast', 'wetland', 'salt'] },
  { id: 'conservation-biology', name: 'Conservation Biology', nameId: 'Biologi Konservasi', category: 'biodiversity', description: 'Protecting biological diversity', descriptionId: 'Melindungi keanekaragaman hayati', keywords: ['conservation', 'protection', 'habitat', 'species'] },
  { id: 'wildlife-monitoring', name: 'Wildlife Monitoring', nameId: 'Pemantauan Satwa Liar', category: 'biodiversity', description: 'Tracking animal populations', descriptionId: 'Melacak populasi hewan', keywords: ['tracking', 'population', 'survey', 'camera'] },
  { id: 'biomes', name: 'Biomes', nameId: 'Bioma', category: 'biodiversity', description: 'Large ecological areas on Earth', descriptionId: 'Area ekologis besar di Bumi', keywords: ['ecosystem', 'climate', 'habitat', 'geography'] },
  { id: 'symbiosis', name: 'Symbiosis', nameId: 'Simbiosis', category: 'biodiversity', description: 'Close relationships between organisms', descriptionId: 'Hubungan erat antar organisme', keywords: ['mutualism', 'parasitism', 'commensalism', 'interaction'] },

  // Geology Topics
  { id: 'geothermal-activity', name: 'Geothermal Activity', nameId: 'Aktivitas Geotermal', category: 'geology', description: 'Heat from Earth\'s interior', descriptionId: 'Panas dari dalam Bumi', keywords: ['heat', 'energy', 'volcano', 'hot spring'] },
  { id: 'mineral-resources', name: 'Mineral Resources', nameId: 'Sumber Daya Mineral', category: 'geology', description: 'Useful minerals from Earth', descriptionId: 'Mineral berguna dari Bumi', keywords: ['mineral', 'mining', 'resource', 'ore'] },
  { id: 'soil-science', name: 'Soil Science', nameId: 'Ilmu Tanah', category: 'geology', description: 'Study of soil formation and classification', descriptionId: 'Studi tentang pembentukan dan klasifikasi tanah', keywords: ['soil', 'pedology', 'agriculture', 'earth'] },
  { id: 'geological-mapping', name: 'Geological Mapping', nameId: 'Pemetaan Geologi', category: 'geology', description: 'Creating maps of rock formations', descriptionId: 'Membuat peta formasi batuan', keywords: ['map', 'rock', 'formation', 'survey'] },
  { id: 'landslides', name: 'Landslides', nameId: 'Tanah Longsor', category: 'geology', description: 'Downhill movement of rock and soil', descriptionId: 'Pergerakan batuan dan tanah menuruni bukit', keywords: ['slope', 'disaster', 'erosion', 'gravity'] },

  // Oceanography Topics
  { id: 'sea-surface-temperature', name: 'Sea Surface Temperature', nameId: 'Suhu Permukaan Laut', category: 'oceanography', description: 'Temperature of ocean surfaces', descriptionId: 'Suhu permukaan laut', keywords: ['temperature', 'ocean', 'climate', 'heat'] },
  { id: 'ocean-chemistry', name: 'Ocean Chemistry', nameId: 'Kimia Laut', category: 'oceanography', description: 'Chemical composition of seawater', descriptionId: 'Komposisi kimia air laut', keywords: ['chemical', 'salt', 'composition', 'water'] },
  { id: 'hydrothermal-vents', name: 'Hydrothermal Vents', nameId: 'Ventilasi Hidrotermal', category: 'oceanography', description: 'Hot water outlets on ocean floor', descriptionId: 'Saluran air panas di dasar laut', keywords: ['vent', 'deep sea', 'geothermal', 'ecosystem'] },
  { id: 'mangrove-coasts', name: 'Mangrove Coasts', nameId: 'Pesisir Mangrove', category: 'oceanography', description: 'Coastal ecosystems with mangroves', descriptionId: 'Ekosistem pesisir dengan mangrove', keywords: ['coast', 'mangrove', 'protection', 'habitat'] },
  { id: 'phytoplankton', name: 'Phytoplankton', nameId: 'Fitoplankton', category: 'oceanography', description: 'Microscopic ocean plants', descriptionId: 'Tumbuhan laut mikroskopis', keywords: ['plankton', 'ocean', 'photosynthesis', 'food web'] },

  // Environment Topics
  { id: 'particulate-matter', name: 'Particulate Matter', nameId: 'Partikel Udara', category: 'environment', description: 'Tiny particles in the air', descriptionId: 'Partikel kecil di udara', keywords: ['pollution', 'air', 'dust', 'health'] },
  { id: 'indoor-air-pollution', name: 'Indoor Air Pollution', nameId: 'Polusi Udara Dalam Ruangan', category: 'environment', description: 'Air contamination indoors', descriptionId: 'Kontaminasi udara di dalam ruangan', keywords: ['indoor', 'air', 'pollutant', 'ventilation'] },
  { id: 'environmental-monitoring', name: 'Environmental Monitoring', nameId: 'Pemantauan Lingkungan', category: 'environment', description: 'Tracking environmental conditions', descriptionId: 'Melacak kondisi lingkungan', keywords: ['monitor', 'data', 'sensor', 'quality'] },
  { id: 'green-infrastructure', name: 'Green Infrastructure', nameId: 'Infrastruktur Hijau', category: 'environment', description: 'Nature-based solutions for cities', descriptionId: 'Solusi berbasis alam untuk kota', keywords: ['green', 'city', 'urban', 'sustainability'] },
  { id: 'environmental-impact-assessment', name: 'Environmental Impact Assessment', nameId: 'AMDAL', category: 'environment', description: 'Evaluating environmental effects of projects', descriptionId: 'Mengevaluasi dampak lingkungan dari proyek', keywords: ['impact', 'assessment', 'project', 'regulation'] },

  // Climate Topics
  { id: 'climate-adaptation', name: 'Climate Adaptation', nameId: 'Adaptasi Iklim', category: 'climate', description: 'Adjusting to climate change effects', descriptionId: 'Menyesuaikan diri dengan dampak perubahan iklim', keywords: ['adaptation', 'resilience', 'change', 'strategy'] },
  { id: 'climate-mitigation', name: 'Climate Mitigation', nameId: 'Mitigasi Iklim', category: 'climate', description: 'Reducing greenhouse gas emissions', descriptionId: 'Mengurangi emisi gas rumah kaca', keywords: ['mitigation', 'reduction', 'emission', 'carbon'] },
  { id: 'paris-agreement', name: 'Paris Agreement', nameId: 'Perjanjian Paris', category: 'climate', description: 'International climate treaty', descriptionId: 'Perjanjian iklim internasional', keywords: ['treaty', 'agreement', 'global', 'policy'] },
  { id: 'climate-refugees', name: 'Climate Refugees', nameId: 'Pengungsi Iklim', category: 'climate', description: 'People displaced by climate change', descriptionId: 'Orang yang terusir akibat perubahan iklim', keywords: ['migration', 'displacement', 'climate', 'human'] },
  { id: 'renewable-energy-transition', name: 'Renewable Energy Transition', nameId: 'Transisi Energi Terbarukan', category: 'climate', description: 'Shifting from fossil fuels', descriptionId: 'Beralih dari bahan bakar fosil', keywords: ['transition', 'renewable', 'energy', 'future'] },

  // Health Topics
  { id: 'drug-safety', name: 'Drug Safety', nameId: 'Keamanan Obat', category: 'health', description: 'Ensuring medications are safe', descriptionId: 'Memastikan obat aman', keywords: ['safety', 'medication', 'regulation', 'health'] },
  { id: 'clinical-trials', name: 'Clinical Trials', nameId: 'Uji Klinis', category: 'health', description: 'Testing new medical treatments', descriptionId: 'Menguji pengobatan medis baru', keywords: ['trial', 'research', 'medicine', 'test'] },
  { id: 'pharmacology', name: 'Pharmacology', nameId: 'Farmakologi', category: 'health', description: 'Study of drug actions', descriptionId: 'Studi tentang kerja obat', keywords: ['drug', 'medicine', 'effect', 'science'] },
  { id: 'medical-devices', name: 'Medical Devices', nameId: 'Perangkat Medis', category: 'health', description: 'Equipment used in healthcare', descriptionId: 'Peralatan yang digunakan dalam perawatan kesehatan', keywords: ['device', 'equipment', 'technology', 'medical'] },
  { id: 'food-safety', name: 'Food Safety', nameId: 'Keamanan Pangan', category: 'health', description: 'Ensuring food is safe to eat', descriptionId: 'Memastikan makanan aman untuk dimakan', keywords: ['food', 'safety', 'hygiene', 'health'] },
  { id: 'epidemiology', name: 'Epidemiology', nameId: 'Epidemiologi', category: 'health', description: 'Study of disease distribution', descriptionId: 'Studi tentang distribusi penyakit', keywords: ['disease', 'population', 'health', 'study'] },
  { id: 'public-health', name: 'Public Health', nameId: 'Kesehatan Masyarakat', category: 'health', description: 'Health of populations', descriptionId: 'Kesehatan populasi', keywords: ['community', 'health', 'prevention', 'policy'] },
  { id: 'nutrition-science', name: 'Nutrition Science', nameId: 'Ilmu Gizi', category: 'health', description: 'Study of nutrients and diet', descriptionId: 'Studi tentang nutrisi dan diet', keywords: ['nutrition', 'diet', 'food', 'health'] },
  { id: 'mental-health', name: 'Mental Health', nameId: 'Kesehatan Mental', category: 'health', description: 'Psychological well-being', descriptionId: 'Kesejahteraan psikologis', keywords: ['mental', 'psychology', 'mind', 'wellness'] },
  { id: 'telemedicine', name: 'Telemedicine', nameId: 'Telemedisin', category: 'health', description: 'Remote healthcare delivery', descriptionId: 'Penyampaian layanan kesehatan jarak jauh', keywords: ['remote', 'digital', 'health', 'doctor'] },

  // Energy Topics
  { id: 'hydrogen-energy', name: 'Hydrogen Energy', nameId: 'Energi Hidrogen', category: 'energy', description: 'Using hydrogen as fuel', descriptionId: 'Menggunakan hidrogen sebagai bahan bakar', keywords: ['hydrogen', 'fuel', 'energy', 'clean'] },
  { id: 'carbon-capture', name: 'Carbon Capture', nameId: 'Penangkapan Karbon', category: 'energy', description: 'Capturing CO2 emissions', descriptionId: 'Menangkap emisi CO2', keywords: ['carbon', 'capture', 'storage', 'emission'] },
  { id: 'energy-policy', name: 'Energy Policy', nameId: 'Kebijakan Energi', category: 'energy', description: 'Government energy regulations', descriptionId: 'Regulasi energi pemerintah', keywords: ['policy', 'regulation', 'energy', 'government'] },
  { id: 'tidal-energy', name: 'Tidal Energy', nameId: 'Energi Pasang Surut', category: 'energy', description: 'Energy from ocean tides', descriptionId: 'Energi dari pasang surut laut', keywords: ['tide', 'ocean', 'energy', 'renewable'] },
  { id: 'energy-markets', name: 'Energy Markets', nameId: 'Pasar Energi', category: 'energy', description: 'Trading and pricing of energy', descriptionId: 'Perdagangan dan penetapan harga energi', keywords: ['market', 'price', 'trade', 'economy'] },

  // Physics Topics
  { id: 'acoustics', name: 'Acoustics', nameId: 'Akustik', category: 'physics', description: 'Study of sound waves', descriptionId: 'Studi tentang gelombang suara', keywords: ['sound', 'wave', 'hearing', 'frequency'] },
  { id: 'plasma-physics', name: 'Plasma Physics', nameId: 'Fisika Plasma', category: 'physics', description: 'Study of ionized gases', descriptionId: 'Studi tentang gas terionisasi', keywords: ['plasma', 'gas', 'ion', 'energy'] },
  { id: 'superconductivity', name: 'Superconductivity', nameId: 'Superkonduktivitas', category: 'physics', description: 'Zero electrical resistance', descriptionId: 'Hambatan listrik nol', keywords: ['conductor', 'resistance', 'electric', 'cold'] },

  // Technology Topics
  { id: 'machine-learning', name: 'Machine Learning', nameId: 'Pembelajaran Mesin', category: 'technology', description: 'Computers learning from data', descriptionId: 'Komputer belajar dari data', keywords: ['AI', 'data', 'algorithm', 'computer'] },
  { id: 'internet-of-things', name: 'Internet of Things', nameId: 'Internet of Things', category: 'technology', description: 'Connected smart devices', descriptionId: 'Perangkat pintar yang terhubung', keywords: ['IoT', 'smart', 'device', 'network'] },
  { id: 'augmented-reality', name: 'Augmented Reality', nameId: 'Realitas Tertambah', category: 'technology', description: 'Overlaying digital on real world', descriptionId: 'Menghamparkan digital di dunia nyata', keywords: ['AR', 'digital', 'reality', 'visual'] },
  { id: 'cloud-computing', name: 'Cloud Computing', nameId: 'Komputasi Awan', category: 'technology', description: 'Computing services over the internet', descriptionId: 'Layanan komputasi melalui internet', keywords: ['cloud', 'server', 'internet', 'data'] },
  { id: 'bioinformatics', name: 'Bioinformatics', nameId: 'Bioinformatika', category: 'technology', description: 'Using computers for biological data', descriptionId: 'Menggunakan komputer untuk data biologis', keywords: ['biology', 'data', 'computer', 'DNA'] },
  { id: 'volcanology', name: 'Volcanology', nameId: 'Vulkanologi', category: 'earthScience', description: 'Scientific study of volcanoes and volcanic phenomena', descriptionId: 'Studi ilmiah tentang gunung berapi dan fenomena vulkanik', keywords: ['volcano', 'magma', 'eruption', 'lava', 'pyroclastic'] },
  { id: 'molecular-genetics', name: 'Molecular Genetics', nameId: 'Genetika Molekuler', category: 'biology', description: 'Study of gene structure and function at molecular level', descriptionId: 'Studi tentang struktur dan fungsi gen pada tingkat molekuler', keywords: ['gene', 'DNA', 'CRISPR', 'mutation', 'genome'] },
  { id: 'meteorology', name: 'Meteorology', nameId: 'Meteorologi', category: 'earthScience', description: 'Study of weather systems and atmospheric science', descriptionId: 'Studi tentang sistem cuaca dan ilmu atmosfer', keywords: ['weather', 'atmosphere', 'climate', 'forecast', 'storm'] },
  { id: 'materials-science', name: 'Materials Science', nameId: 'Ilmu Material', category: 'physics', description: 'Study of materials properties and applications at atomic level', descriptionId: 'Studi tentang sifat dan aplikasi material pada tingkat atom', keywords: ['material', 'crystal', 'polymer', 'composite', 'alloy'] },
];

// Optimized search function
export function searchTopics(query: string, language: string = 'en'): ScienceTopic[] {
  if (!query || query.length < 2) return [];
  
  const lowerQuery = query.toLowerCase().trim();
  const results: ScienceTopic[] = [];
  const seen = new Set<string>();
  
  for (const topic of scienceTopics) {
    // Skip if already added
    if (seen.has(topic.id)) continue;
    
    const name = language === 'id' ? topic.nameId : topic.name;
    const description = language === 'id' ? topic.descriptionId : topic.description;
    
    // Check name match (highest priority)
    if (name.toLowerCase().includes(lowerQuery)) {
      results.push(topic);
      seen.add(topic.id);
      continue;
    }
    
    // Check keywords match
    if (topic.keywords.some(k => k.toLowerCase().includes(lowerQuery))) {
      results.push(topic);
      seen.add(topic.id);
      continue;
    }
    
    // Check description match
    if (description.toLowerCase().includes(lowerQuery)) {
      results.push(topic);
      seen.add(topic.id);
    }
  }
  
  return results;
}

// Quick search for autocomplete
export function quickSearch(query: string, limit: number = 5): ScienceTopic[] {
  if (!query || query.length < 1) return [];
  
  const lowerQuery = query.toLowerCase().trim();
  const results: ScienceTopic[] = [];
  
  for (const topic of scienceTopics) {
    if (topic.name.toLowerCase().startsWith(lowerQuery) || 
        topic.nameId.toLowerCase().startsWith(lowerQuery)) {
      results.push(topic);
      if (results.length >= limit) break;
    }
  }
  
  return results;
}

// Get topics by category
export function getTopicsByCategory(category: string): ScienceTopic[] {
  return scienceTopics.filter(topic => topic.category === category);
}

// Get random topics
export function getRandomTopics(count: number = 5): ScienceTopic[] {
  const shuffled = [...scienceTopics].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// Get topic by ID
export function getTopicById(id: string): ScienceTopic | undefined {
  return scienceTopics.find(topic => topic.id === id);
}

// Get total count
export function getTotalTopicsCount(): number {
  return scienceTopics.length;
}

// Get all unique categories with counts
export function getCategoriesWithCounts(): { id: string; name: string; nameId: string; count: number }[] {
  const counts: Record<string, number> = {};
  
  for (const topic of scienceTopics) {
    counts[topic.category] = (counts[topic.category] || 0) + 1;
  }
  
  return scienceCategories.map(cat => ({
    ...cat,
    count: counts[cat.id] || 0
  })).filter(cat => cat.count > 0);
}
