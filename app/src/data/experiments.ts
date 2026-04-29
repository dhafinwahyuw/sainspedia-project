export interface ExperimentStep {
  step: number;
  title: string;
  titleId: string;
  description: string;
  descriptionId: string;
  tip?: string;
  tipId?: string;
}

export interface Experiment {
  id: string;
  title: string;
  titleId: string;
  description: string;
  descriptionId: string;
  image: string;
  icon: string; // 'zap' | 'rocket'
  difficulty: 'easy' | 'medium' | 'hard';
  duration: string;
  durationId: string;
  materials: string[];
  materialsId: string[];
  safetyNote: string;
  safetyNoteId: string;
  steps: ExperimentStep[];
}

export const experiments: Experiment[] = [
  {
    id: 'circuit',
    title: 'Simple Circuit',
    titleId: 'Sirkuit Sederhana',
    description: 'Learn the basics of electricity by building a simple circuit with a battery and an LED.',
    descriptionId: 'Pelajari dasar-dasar listrik dengan membuat sirkuit sederhana menggunakan baterai dan LED.',
    image: '/experiment_circuit.jpg',
    icon: 'zap',
    difficulty: 'easy',
    duration: '15-20 minutes',
    durationId: '15-20 menit',
    materials: [
      '1 AA battery',
      'Aluminum foil strip',
      'Small LED bulb',
      'Tape',
      'Scissors'
    ],
    materialsId: [
      '1 baterai AA',
      'Strip aluminium foil',
      'Lampu LED kecil',
      'Selotip',
      'Gunting'
    ],
    safetyNote: 'Always use low-voltage batteries. Never use wall outlets.',
    safetyNoteId: 'Selalu gunakan baterai tegangan rendah. Jangan pernah gunakan stopkontak.',
    steps: [
      {
        step: 1,
        title: 'Gather Materials',
        titleId: 'Kumpulkan Bahan',
        description: 'Get your AA battery, LED bulb, and aluminum foil ready. Make sure you have scissors and tape nearby.',
        descriptionId: 'Siapkan baterai AA, lampu LED, dan aluminium foil. Pastikan Anda memiliki gunting dan selotip di dekat Anda.',
      },
      {
        step: 2,
        title: 'Prepare the Foil',
        titleId: 'Siapkan Foil',
        description: 'Cut a strip of aluminum foil about 15cm long and 1cm wide. This will act as your wire.',
        descriptionId: 'Potong strip aluminium foil sepanjang sekitar 15cm dan selebar 1cm. Ini akan berfungsi sebagai kabel Anda.',
        tip: 'Fold the foil lengthwise to make it stronger.',
        tipId: 'Lipat foil memanjang agar lebih kuat.',
      },
      {
        step: 3,
        title: 'Connect to Battery',
        titleId: 'Hubungkan ke Baterai',
        description: 'Tape one end of the foil strip to the negative (flat) end of the battery.',
        descriptionId: 'Rekatkan salah satu ujung strip foil ke ujung negatif (rata) baterai.',
      },
      {
        step: 4,
        title: 'Prepare the LED',
        titleId: 'Siapkan LED',
        description: 'Identify the legs of the LED. The longer leg is positive (+), and the shorter leg is negative (-).',
        descriptionId: 'Identifikasi kaki LED. Kaki yang lebih panjang adalah positif (+), dan kaki yang lebih pendek adalah negatif (-).',
      },
      {
        step: 5,
        title: 'Connect the Circuit',
        titleId: 'Hubungkan Sirkuit',
        description: 'Place the shorter leg of the LED on the other end of the foil strip. Then touch the longer leg to the positive (bump) end of the battery.',
        descriptionId: 'Tempatkan kaki LED yang lebih pendek di ujung strip foil lainnya. Kemudian sentuhkan kaki yang lebih panjang ke ujung positif (benjolan) baterai.',
      },
      {
        step: 6,
        title: 'Observe',
        titleId: 'Amati',
        description: 'If connected correctly, the LED should light up! You have created a complete electrical circuit.',
        descriptionId: 'Jika terhubung dengan benar, LED akan menyala! Anda telah membuat sirkuit listrik yang lengkap.',
      }
    ]
  },
  {
    id: 'rocket',
    title: 'Baking Soda Rocket',
    titleId: 'Roket Soda Kue',
    description: 'Create a chemical reaction that launches a mini rocket into the air.',
    descriptionId: 'Buat reaksi kimia yang meluncurkan roket mini ke udara.',
    image: '/experiment_rocket.jpg',
    icon: 'rocket',
    difficulty: 'medium',
    duration: '10-15 minutes',
    durationId: '10-15 menit',
    materials: [
      'Empty film canister (with snap lid)',
      'Baking soda',
      'Vinegar',
      'Tissue paper',
      'Safety goggles',
      'Outdoor space'
    ],
    materialsId: [
      'Wadah film kosong (dengan tutup jepret)',
      'Soda kue',
      'Cuka',
      'Tisu',
      'Kacamata pelindung',
      'Ruang terbuka'
    ],
    safetyNote: 'Do this outdoors only. Wear safety goggles. Stand back after sealing the canister.',
    safetyNoteId: 'Lakukan ini di luar ruangan saja. Kenakan kacamata pelindung. Mundur setelah menutup wadah.',
    steps: [
      {
        step: 1,
        title: 'Preparation',
        titleId: 'Persiapan',
        description: 'Put on your safety goggles and go to an open outdoor area. Ensure there is plenty of space above you.',
        descriptionId: 'Kenakan kacamata pelindung Anda dan pergi ke area terbuka di luar ruangan. Pastikan ada banyak ruang di atas Anda.',
      },
      {
        step: 2,
        title: 'Prepare Fuel Packet',
        titleId: 'Siapkan Paket Bahan Bakar',
        description: 'Place a teaspoon of baking soda in the center of a small square of tissue paper. Fold it into a small packet.',
        descriptionId: 'Taruh satu sendok teh soda kue di tengah kotak kecil tisu. Lipat menjadi paket kecil.',
      },
      {
        step: 3,
        title: 'Load the Rocket',
        titleId: 'Muat Roket',
        description: 'Fill the film canister about one-third full with vinegar.',
        descriptionId: 'Isi wadah film sekitar sepertiga penuh dengan cuka.',
      },
      {
        step: 4,
        title: 'Insert Fuel',
        titleId: 'Masukkan Bahan Bakar',
        description: 'Carefully drop the baking soda packet into the canister. Do not let it touch the vinegar yet if possible.',
        descriptionId: 'Jatuhkan paket soda kue dengan hati-hati ke dalam wadah. Jangan biarkan menyentuh cuka jika memungkinkan.',
      },
      {
        step: 5,
        title: 'Launch!',
        titleId: 'Luncurkan!',
        description: 'Quickly snap the lid on tight, flip the canister upside down, and place it on a flat surface.',
        descriptionId: 'Jepit tutupnya dengan cepat dan rapat, balikkan wadah, dan letakkan di permukaan rata.',
        tip: 'You must be very fast in this step!',
        tipId: 'Anda harus sangat cepat dalam langkah ini!',
      },
      {
        step: 6,
        title: 'Blast Off',
        titleId: 'Lepas Landas',
        description: 'Immediately step back at least 2 meters and watch. The pressure will build up until the canister launches into the air.',
        descriptionId: 'Segera mundur setidaknya 2 meter dan saksikan. Tekanan akan meningkat sampai wadah meluncur ke udara.',
      }
    ]
  }
];
