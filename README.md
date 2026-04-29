# Sainspedia 🌌

![Sainspedia Logo](sainspedia_logo.png)

### Platform Pembelajaran Sains Interaktif

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Website-6366f1?style=for-the-badge&logo=vercel)](https://sainspedia-three.vercel.app)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-38b2ac?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)

---

## ✨ Fitur Utama

### 🔬 Topik Sains Komprehensif
Eksplorasi berbagai cabang sains termasuk Fisika, Kimia, Biologi, Astronomi, dan banyak lagi dengan penjelasan yang mudah dipahami.

### 🪐 Simulasi Sistem Tata Surya
Visualisasi interaktif sistem tata surya dengan kontrol penuh untuk:
- Mempercepat atau memperlambat waktu
- Memperbesar/memperkecil tampilan
- Mengamati planet-planet secara detail

### 🔍 Pencarian Cerdas
- **Wikipedia Integration**: Akses informasi dari Wikipedia
- **NASA API**: Data dan gambar langsung dari NASA
- **Semantic Scholar**: Pencarian paper ilmiah akademik

### 🌙 Dark/Light Mode
Pilihan tema yang nyaman untuk mata, beralih dengan mudah sesuai preferensi.

### 🌐 Dukungan multibahasa
Tersedia dalam Bahasa Indonesia dan English.

### ⭐ Bookmark
Simpan artikel dan topik favorit untuk dibaca nanti.

---

## 🚀 Tech Stack

| Teknologi | Penggunaan |
|-----------|------------|
| **React 18** | Framework UI |
| **TypeScript** | Type safety |
| **Vite** | Build tool |
| **Tailwind CSS** | Styling |
| **Radix UI** | Komponen UI |
| **Framer Motion** | Animasi |
| **React Three Fiber** | 3D rendering |
| **i18next** | Internasionalisasi |

---

## 📁 Struktur Project

```
sainspedia/
├── app/
│   ├── src/
│   │   ├── components/       # Komponen UI
│   │   │   ├── simulations/ # Simulasi 3D
│   │   │   └── ui/          # Komponen dasar
│   │   ├── context/         # React Context
│   │   ├── data/            # Data statis
│   │   ├── hooks/           # Custom hooks
│   │   ├── i18n/            # Konfigurasi i18n
│   │   ├── locales/         # File terjemahan
│   │   ├── pages/           # Halaman aplikasi
│   │   └── services/        # API services
│   └── package.json
├── sainspedia_logo.png       # Logo aplikasi
└── README.md
```

---

## 🛠️ Instalasi

### Prerequisites
- Node.js 18+
- npm atau yarn

### Langkah Instalasi

```bash
# Clone repository
git clone https://github.com/dhafinwahyuw/sainspedia-project.git
cd sainspedia-project/app

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

### Build untuk Production

```bash
npm run build
npm run preview
```

---

## 🌐 Deployment

Project ini di-deploy menggunakan **Vercel** dan dapat diakses di:

🔗 **https://sainspedia-three.vercel.app**

---

## 📸 Screenshots

| Light Mode | Dark Mode |
|------------|-----------|
| ![Light](test-light-theme.png) | ![Dark](solar_system_simulation_fullscreen.png) |

---

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan:

1. Fork repository ini
2. Buat branch baru (`git checkout -b fitur-baru`)
3. Commit perubahan (`git commit -m 'Menambah fitur baru'`)
4. Push ke branch (`git push origin fitur-baru`)
5. Buat Pull Request

---

## 📄 Lisensi

Project ini dilisensikan di bawah MIT License - lihat file [LICENSE](LICENSE) untuk detail.

---

## 👨‍💻 Author

**Dhafin Wahyu W**

- GitHub: [@dhafinwahyuw](https://github.com/dhafinwahyuw)

---

## 🙏 Acknowledgments

- Data sains dari [Wikipedia API](https://www.wikipedia.org/)
- Gambar dan data dari [NASA Open APIs](https://api.nasa.gov/)
- Paper akademik dari [Semantic Scholar](https://www.semanticscholar.org/)

---

⭐️ Jika project ini bermanfaat, jangan lupa give star!
