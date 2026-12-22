export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=net.gettlife.app';

export const SITE_SUBDOMAIN = 'classicmassage.gettlife.my.id';

export const IMAGE_ASSETS = {
  hero: '/src/assets/images/hero_classic_spa_1797978814089.jpg',
  javaneseMassage: '/src/assets/images/service_javanese_massage_1797978809369.jpg',
  aromatherapy: '/src/assets/images/service_aromatherapy_1797978814535.jpg',
  lulurReflexology: '/src/assets/images/service_lulur_reflexology_1797978813354.jpg',
  wellnessJournal: '/src/assets/images/news_wellness_journal_1797978815839.jpg',
} as const;

export type TreatmentCategory =
  | 'Semua'
  | 'Pijat Klasik'
  | 'Perawatan Tubuh'
  | 'Refleksi & Wajah';

export interface TreatmentItem {
  id: string;
  code: string;
  name: string;
  category: Exclude<TreatmentCategory, 'Semua'>;
  durationMinutes: number;
  priceIdr: number;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  backlinkUrl: string;
}

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  'Semua',
  'Pijat Klasik',
  'Perawatan Tubuh',
  'Refleksi & Wajah',
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'pijat-tradisional-jawa',
    code: '01',
    name: 'Pijat Tradisional Jawa',
    category: 'Pijat Klasik',
    durationMinutes: 90,
    priceIdr: 185000,
    summary:
      'Tekanan telapak tangan dan ibu jari yang terukur mengikuti jalur otot punggung, bahu, serta betis untuk mengurai ketegangan akibat aktivitas harian dan kemacetan Jakarta.',
    highlights: ['Minyak sereh & jahe hangat', 'Kompres handuk bahu', 'Pilihan tekanan lembut hingga kuat'],
    image: IMAGE_ASSETS.javaneseMassage,
    imageAlt: 'Botol minyak pijat Jawa tradisional, serai segar, daun pandan, dan lumpang batu di atas baki batu gelap',
    featured: true,
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'aromatherapy-deep-relax',
    code: '02',
    name: 'Aromatherapy Deep Relax',
    category: 'Pijat Klasik',
    durationMinutes: 90,
    priceIdr: 215000,
    summary:
      'Ritme pijatan panjang dan mengalir dengan paduan minyak esensial cendana, lavender, serta eucalyptus yang membantu menenangkan sistem saraf dan memperbaiki kualitas tidur malam.',
    highlights: ['Racikan minyak cendana & lavender', 'Fokus leher, pelipis, dan punggung atas', 'Suasana ruangan tenang'],
    image: IMAGE_ASSETS.aromatherapy,
    imageAlt: 'Lilin aromaterapi hangat, botol pipet minyak cendana dan lavender, batu pijat halus, serta handuk putih gulung',
    featured: true,
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'lulur-rempah-keraton',
    code: '03',
    name: 'Lulur Rempah Keraton',
    category: 'Perawatan Tubuh',
    durationMinutes: 120,
    priceIdr: 275000,
    summary:
      'Sesi menyeluruh yang memadukan pijat tubuh klasik 75 menit dengan eksfoliasi lulur kunyit, beras ketan, dan melati untuk mengangkat sel kulit mati serta menghaluskan tekstur kulit.',
    highlights: ['Pijat seluruh tubuh 75 menit', 'Scrub rempah & melati 30 menit', 'Rendam kaki jeruk purut'],
    image: IMAGE_ASSETS.lulurReflexology,
    imageAlt: 'Mangkuk keramik lulur rempah tradisional dengan bunga melati putih dan baskom kuningan rendam kaki jeruk purut',
    featured: true,
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'boreh-bali-hangat',
    code: '04',
    name: 'Boreh Rempah Hangat',
    category: 'Perawatan Tubuh',
    durationMinutes: 90,
    priceIdr: 235000,
    summary:
      'Baluran herbal hangat berbahan cengkeh, kayu manis, dan kencur setelah pijatan tubuh ringan. Cocok ketika tubuh terasa pegal, kurang fit, atau terlalu lama berada di ruangan ber-AC.',
    highlights: ['Masker tubuh rempah hangat', 'Meredakan pegal sendi & kedinginan', 'Pembersihan handuk hangat'],
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'refleksi-telapak-kaki',
    code: '05',
    name: 'Refleksi Kaki & Punggung',
    category: 'Refleksi & Wajah',
    durationMinutes: 60,
    priceIdr: 135000,
    summary:
      'Penekanan titik refleksi pada telapak kaki, pergelangan, dan betis yang dilengkapi sesi pelepasan ketegangan bahu serta punggung bagian atas selama 15 menit.',
    highlights: ['Rendam kaki air hangat', 'Tekanan titik saraf terarah', 'Praktis di ruang keluarga atau kamar'],
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'totok-wajah-kepala',
    code: '06',
    name: 'Totok Wajah & Pijat Kepala',
    category: 'Refleksi & Wajah',
    durationMinutes: 60,
    priceIdr: 145000,
    summary:
      'Stimulasi lembut pada titik akupresur wajah, rahang, dan kulit kepala untuk mengurangi rasa berat akibat menatap layar terlalu lama serta menyegarkan tampilan wajah.',
    highlights: ['Minyak botani non-komedogenik', 'Pelepasan tegang rahang & dahi', 'Tanpa peralatan berat'],
    backlinkUrl: PLAY_STORE_URL,
  },
];

export interface JakartaZone {
  id: string;
  name: string;
  etaRange: string;
  coverageHours: string;
  neighborhoods: string[];
  note: string;
  backlinkUrl: string;
}

export const JAKARTA_ZONES: JakartaZone[] = [
  {
    id: 'jaksel',
    name: 'Jakarta Selatan',
    etaRange: '30–45 menit',
    coverageHours: 'Buka 24 Jam',
    neighborhoods: ['Kemang', 'Senopati', 'Pondok Indah', 'Kebayoran Baru', 'Cilandak', 'Tebet', 'Kuningan', 'Gandaria'],
    note: 'Armada terapis terbanyak disiagakan 24 jam di koridor Selatan untuk layanan residensial, townhouse, dan apartemen.',
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'jakpus',
    name: 'Jakarta Pusat',
    etaRange: '30–50 menit',
    coverageHours: 'Buka 24 Jam',
    neighborhoods: ['Menteng', 'Sudirman', 'Thamrin', 'Tanah Abang', 'Senayan', 'Cikini', 'Cempaka Putih', 'Kemayoran'],
    note: 'Melayani kunjungan langsung 24 jam ke hotel berbintang, serviced apartment, dan hunian pribadi di pusat kota.',
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'jakbar',
    name: 'Jakarta Barat',
    etaRange: '40–55 menit',
    coverageHours: 'Buka 24 Jam',
    neighborhoods: ['Puri Indah', 'Kembangan', 'Kebon Jeruk', 'Tanjung Duren', 'Slipi', 'Grogol', 'Green Ville', 'Meruya'],
    note: 'Ideal untuk jadwal relaksasi kapan saja—pagi, sore, maupun tengah malam tanpa perlu menempuh perjalanan macet.',
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'jakut',
    name: 'Jakarta Utara',
    etaRange: '40–60 menit',
    coverageHours: 'Buka 24 Jam',
    neighborhoods: ['Kelapa Gading', 'Pantai Indah Kapuk', 'Pluit', 'Sunter', 'Ancol', 'Muara Karang'],
    note: 'Tersedia pemesanan 24 jam terjadwal maupun sesi relaksasi akhir pekan bersama keluarga di rumah.',
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'jaktim',
    name: 'Jakarta Timur',
    etaRange: '40–60 menit',
    coverageHours: 'Buka 24 Jam',
    neighborhoods: ['Rawamangun', 'Duren Sawit', 'Cibubur', 'Pondok Bambu', 'Matraman', 'Jatinegara', 'Cawang'],
    note: 'Seluruh terapis siaga 24 jam membawa perlengkapan linen bersih, minyak esensial tersegel, dan alas pijat higienis.',
    backlinkUrl: PLAY_STORE_URL,
  },
];

export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  backlinkUrl: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'standar-baru-spa-rumah-jakarta',
    title: 'Standar Baru Spa Klasik Panggilan di Jakarta: Privasi Rumah dengan Sentuhan Terapis Terverifikasi',
    category: 'Liputan Utama',
    date: '18 Desember 2026',
    readTime: '4 menit baca',
    excerpt:
      'Ritme mobilitas Jakarta membuat semakin banyak keluarga dan profesional beralih ke layanan pijat serta spa panggilan. Melalui aplikasi Gettlife, pemesanan sesi 60 hingga 120 menit kini menyertakan verifikasi identitas terapis, pilihan minyak esensial tersegel, dan kepastian waktu kedatangan.',
    image: IMAGE_ASSETS.wellnessJournal,
    imageAlt: 'Seorang perempuan menikmati ritual teh jahe hangat sore hari di ruang tamu minimalis Jakarta',
    featured: true,
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'beda-pijat-jawa-dan-aromatherapy',
    title: 'Memilih Pijat Tradisional Jawa atau Aromatherapy Setelah Pekan Kerja Padat',
    category: 'Panduan Terapi',
    date: '12 Desember 2026',
    readTime: '3 menit baca',
    excerpt:
      'Pelajari perbedaan teknik tekanan otot dalam, racikan minyak sereh versus cendana-lavender, serta durasi ideal sebelum Anda memesan lewat aplikasi Gettlife.',
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'persiapan-ruang-home-service',
    title: 'Tiga Hal Sederhana Menyiapkan Kamar Sebelum Terapis Classic Spa Tiba',
    category: 'Tips Relaksasi',
    date: '05 Desember 2026',
    readTime: '2 menit baca',
    excerpt:
      'Mulai dari pencahayaan redup, suhu ruangan nyaman, hingga pilihan teh jahe hangat setelah terapi agar efek relaksasi bertahan lebih lama.',
    backlinkUrl: PLAY_STORE_URL,
  },
  {
    id: 'ekspansi-jangkauan-jabodetabek',
    title: 'Gettlife Hadirkan Layanan Classic Spa 24 Jam di Lima Wilayah Jakarta',
    category: 'Berita Layanan',
    date: '27 November 2026',
    readTime: '3 menit baca',
    excerpt:
      'Jadwal layanan kini beroperasi penuh 24 jam di seluruh wilayah Jakarta untuk mendukung pemulihan kebugaran kapan pun Anda membutuhkannya.',
    backlinkUrl: PLAY_STORE_URL,
  },
];

export interface ClientTestimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  area: string;
  treatment: string;
}

export const TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 't-ratna',
    quote:
      'Sebelumnya bahu selalu kaku setiap Jumat malam dan malas keluar rumah menembus macet Kemang. Pesan Pijat Tradisional Jawa lewat aplikasi Gettlife sangat rapi: terapis datang tepat 35 menit, membawa alas serta handuk sendiri, dan tidurnya langsung pulas.',
    name: 'Ratna Wijaya',
    role: 'Arsitek Interior',
    area: 'Kemang, Jakarta Selatan',
    treatment: 'Pijat Tradisional Jawa · 90 menit',
  },
  {
    id: 't-bima',
    quote:
      'Setelah perjalanan dinas luar kota dan jadwal rapat beruntun di Sudirman, saya rutin memesan Aromatherapy Deep Relax ke apartemen. Minyaknya tidak menyengat dan tidak meninggalkan rasa lengket berlebihan.',
    name: 'Bima Prakoso',
    role: 'Direktur Operasional',
    area: 'Menteng, Jakarta Pusat',
    treatment: 'Aromatherapy Deep Relax · 90 menit',
  },
  {
    id: 't-dina',
    quote:
      'Paket Lulur Rempah Keraton di rumah jauh lebih tenang dibanding harus menunggu antrean di tempat spa mal. Semua bahan dikemas higienis dan proses pemesanan di Google Play mudah diikuti seluruh anggota keluarga.',
    name: 'Dina Larasati',
    role: 'Ibu Rumah Tangga & Pengusaha',
    area: 'Kelapa Gading, Jakarta Utara',
    treatment: 'Lulur Rempah Keraton · 120 menit',
  },
];

export const TRUST_HIGHLIGHTS = [
  {
    value: '30–50 mnt',
    label: 'Estimasi tiba di area utama Jakarta',
  },
  {
    value: '24 Jam',
    label: 'Layanan siap setiap hari di Jakarta',
  },
  {
    value: '100% Tersegel',
    label: 'Minyak esensial & linen higienis',
  },
  {
    value: '5 Wilayah',
    label: 'Cakupan penuh DKI Jakarta',
  },
] as const;

export const SERVICE_STANDARDS = [
  {
    index: '01',
    title: 'Terapis Terlatih & Terverifikasi',
    description:
      'Setiap terapis melewati kurasi keterampilan pijat klasik, standar sopan santun kunjungan residensial, serta verifikasi identitas resmi di sistem Gettlife.',
  },
  {
    index: '02',
    title: 'Bahan Alami & Perlengkapan Bersih',
    description:
      'Minyak sereh, cendana, lavender, dan lulur rempah selalu dibawa dalam kemasan tertutup rapi bersama alas kerja bersih serta handuk siap pakai.',
  },
  {
    index: '03',
    title: 'Pemesanan Transparan via Aplikasi',
    description:
      'Harga sudah jelas sebelum konfirmasi tanpa biaya tersembunyi. Pilih durasi 60, 90, atau 120 menit dan pantau pembaruan layanan langsung di Google Play.',
  },
] as const;
