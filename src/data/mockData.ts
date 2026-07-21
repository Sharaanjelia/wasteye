import { TPS, NewsArticle, FAQItem, NotificationItem } from '../types';

export const initialTPSList: TPS[] = [
  {
    id: 'tps-1',
    name: 'TPS Babakan Siliwangi',
    district: 'Coblong',
    volume: 34,
    status: 'Normal',
    lastUpdate: 'Baru saja',
    address: 'Jl. Babakan Siliwangi No. 4, Kecamatan Coblong, Kota Bandung',
    cctvOnline: true,
    cctvStatus: 'Streaming HD Active',
    cctvFps: 30,
    latitude: -6.8893,
    longitude: 107.6105,
    capacityKg: 5000,
    currentWeightKg: 1700,
    historicalVolume: [
      { time: '08:00', volume: 15 },
      { time: '10:00', volume: 22 },
      { time: '12:00', volume: 25 },
      { time: '14:00', volume: 30 },
      { time: '16:00', volume: 32 },
      { time: '18:00', volume: 34 }
    ],
    activeAlerts: []
  },
  {
    id: 'tps-2',
    name: 'TPS Gedebage Central',
    district: 'Gedebage',
    volume: 88,
    status: 'Penuh',
    lastUpdate: '2 menit yang lalu',
    address: 'Kawasan Pasar Induk Gedebage, Kecamatan Gedebage, Kota Bandung',
    cctvOnline: true,
    cctvStatus: 'Streaming HD Active',
    cctvFps: 28,
    latitude: -6.9458,
    longitude: 107.6894,
    capacityKg: 12000,
    currentWeightKg: 10560,
    historicalVolume: [
      { time: '08:00', volume: 45 },
      { time: '10:00', volume: 55 },
      { time: '12:00', volume: 70 },
      { time: '14:00', volume: 82 },
      { time: '16:00', volume: 85 },
      { time: '18:00', volume: 88 }
    ],
    activeAlerts: ['Volume melebihi 85%', 'Kapasitas kritis, butuh pengangkutan segera']
  },
  {
    id: 'tps-3',
    name: 'TPS Cicadas Mandiri',
    district: 'Cibeunying Kidul',
    volume: 72,
    status: 'Hampir Penuh',
    lastUpdate: '5 menit yang lalu',
    address: 'Jl. Ahmad Yani No. 120, Cibeunying Kidul, Kota Bandung',
    cctvOnline: true,
    cctvStatus: 'Streaming HD Active',
    cctvFps: 29,
    latitude: -6.9075,
    longitude: 107.6412,
    capacityKg: 8000,
    currentWeightKg: 5760,
    historicalVolume: [
      { time: '08:00', volume: 30 },
      { time: '10:00', volume: 42 },
      { time: '12:00', volume: 55 },
      { time: '14:00', volume: 62 },
      { time: '16:00', volume: 68 },
      { time: '18:00', volume: 72 }
    ],
    activeAlerts: ['Volume melebihi 70%']
  },
  {
    id: 'tps-4',
    name: 'TPS Pasir Kaliki',
    district: 'Cicendo',
    volume: 18,
    status: 'Normal',
    lastUpdate: '10 menit yang lalu',
    address: 'Jl. Pasir Kaliki No. 88, Kecamatan Cicendo, Kota Bandung',
    cctvOnline: true,
    cctvStatus: 'Streaming HD Active',
    cctvFps: 30,
    latitude: -6.9110,
    longitude: 107.5995,
    capacityKg: 4000,
    currentWeightKg: 720,
    historicalVolume: [
      { time: '08:00', volume: 5 },
      { time: '10:00', volume: 8 },
      { time: '12:00', volume: 10 },
      { time: '14:00', volume: 12 },
      { time: '16:00', volume: 15 },
      { time: '18:00', volume: 18 }
    ],
    activeAlerts: []
  },
  {
    id: 'tps-5',
    name: 'TPS Tamansari Hijau',
    district: 'Bandung Wetan',
    volume: 52,
    status: 'Normal',
    lastUpdate: '12 menit yang lalu',
    address: 'Kawasan Tamansari, Bandung Wetan, Kota Bandung',
    cctvOnline: false,
    cctvStatus: 'Offline - Signal Loss',
    cctvFps: 0,
    latitude: -6.8998,
    longitude: 107.6110,
    capacityKg: 6000,
    currentWeightKg: 3120,
    historicalVolume: [
      { time: '08:00', volume: 20 },
      { time: '10:00', volume: 28 },
      { time: '12:00', volume: 35 },
      { time: '14:00', volume: 42 },
      { time: '16:00', volume: 48 },
      { time: '18:00', volume: 52 }
    ],
    activeAlerts: ['Kamera CCTV Offline']
  },
  {
    id: 'tps-6',
    name: 'TPS Kopo Asri',
    district: 'Babakan Ciparay',
    volume: 91,
    status: 'Penuh',
    lastUpdate: '1 menit yang lalu',
    address: 'Jl. Kopo No. 250, Babakan Ciparay, Kota Bandung',
    cctvOnline: true,
    cctvStatus: 'Streaming HD Active',
    cctvFps: 27,
    latitude: -6.9389,
    longitude: 107.5856,
    capacityKg: 9000,
    currentWeightKg: 8190,
    historicalVolume: [
      { time: '08:00', volume: 50 },
      { time: '10:00', volume: 62 },
      { time: '12:00', volume: 75 },
      { time: '14:00', volume: 82 },
      { time: '16:00', volume: 88 },
      { time: '18:00', volume: 91 }
    ],
    activeAlerts: ['Volume melebihi 90%', 'Antrean truk pengangkut penuh']
  },
  {
    id: 'tps-7',
    name: 'TPS Sarijadi Indah',
    district: 'Sukasari',
    volume: 78,
    status: 'Hampir Penuh',
    lastUpdate: '15 menit yang lalu',
    address: 'Jl. Sarijadi Raya No. 45, Kecamatan Sukasari, Kota Bandung',
    cctvOnline: true,
    cctvStatus: 'Streaming HD Active',
    cctvFps: 30,
    latitude: -6.8790,
    longitude: 107.5790,
    capacityKg: 7000,
    currentWeightKg: 5460,
    historicalVolume: [
      { time: '08:00', volume: 35 },
      { time: '10:00', volume: 48 },
      { time: '12:00', volume: 58 },
      { time: '14:00', volume: 65 },
      { time: '16:00', volume: 72 },
      { time: '18:00', volume: 78 }
    ],
    activeAlerts: ['Volume melebihi 75%']
  },
  {
    id: 'tps-8',
    name: 'TPS Antapani Resik',
    district: 'Antapani',
    volume: 24,
    status: 'Normal',
    lastUpdate: '20 menit yang lalu',
    address: 'Jl. Terusan Jakarta No. 15, Kecamatan Antapani, Kota Bandung',
    cctvOnline: true,
    cctvStatus: 'Streaming HD Active',
    cctvFps: 29,
    latitude: -6.9150,
    longitude: 107.6580,
    capacityKg: 10000,
    currentWeightKg: 2400,
    historicalVolume: [
      { time: '08:00', volume: 10 },
      { time: '10:00', volume: 15 },
      { time: '12:00', volume: 18 },
      { time: '14:00', volume: 20 },
      { time: '16:00', volume: 22 },
      { time: '18:00', volume: 24 }
    ],
    activeAlerts: []
  }
];

export const mockNews: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Kota Bandung Optimalkan Monitoring Real-Time Sampah Berbasis IoT',
    category: 'Program DLH',
    summary: 'Dinas Lingkungan Hidup (DLH) Kota Bandung resmi memperluas pemasangan sensor volume dan CCTV di berbagai TPS guna mengatasi keterlambatan pengangkutan sampah.',
    content: 'Pemerintah Kota Bandung melalui Dinas Lingkungan Hidup (DLH) gencar mengimplementasikan smart waste management system berbasis Internet of Things (IoT). Melalui program WastEye, petugas DLH dapat memantau volume penumpukan sampah di tiap Tempat Penampungan Sementara (TPS) secara langsung melalui komputer maupun smartphone. Teknologi sensor ultrasonik dipasang di bak penampungan utama, sedangkan kamera pemantau CCTV menyajikan visual terkini untuk menganalisis kepadatan armada pengangkutan.',
    date: '20 Juli 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'news-2',
    title: '5 Cara Sederhana Memilah Sampah dari Rumah Rumah Tangga',
    category: 'Tips',
    summary: 'Memilah sampah sejak dari sumbernya sangat membantu meringankan beban TPS di sekitar Kota Bandung. Berikut beberapa langkah mudahnya.',
    content: 'Masalah sampah perkotaan dapat diredam secara signifikan jika setiap keluarga mau memilah sampah. Langkah dasar memilah meliputi pemisahan sampah organik (sisa makanan, dedaunan), sampah anorganik yang dapat didaur ulang (botol plastik, kertas, kaleng), serta sampah B3 (baterai, lampu rusak). Dengan memisahkan sampah organik, kita juga dapat mengolahnya secara mandiri menjadi kompos organik menggunakan komposter mini di halaman rumah.',
    date: '18 Juli 2026',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1503596476-1c12a8ba09a9?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'news-3',
    title: 'Kampanye Edukasi Pengurangan Plastik Sekali Pakai di Coblong',
    category: 'Edukasi',
    summary: 'Komunitas lokal bersama DLH menyelenggarakan workshop pemanfaatan ecobrick dan tas belanja ramah lingkungan bagi warga Bandung.',
    content: 'Kecamatan Coblong menjadi pelopor dalam pengurangan kantong plastik sekali pakai di Kota Bandung. Dalam acara festival peduli lingkungan minggu kemarin, ratusan warga mendapatkan pembekalan tentang bahaya mikroplastik bagi kualitas tanah dan air. Selain itu, warga diajarkan membuat ecobrick dari sisa sampah plastik non-recyclable serta beralih menggunakan tas belanja lipat rajut.',
    date: '15 Juli 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=400'
  }
];

export const mockFAQs: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Apa itu WastEye?',
    answer: 'WastEye adalah sistem monitoring Tempat Penampungan Sementara (TPS) berbasis web yang membantu Dinas Lingkungan Hidup (DLH) Kota Bandung serta masyarakat umum untuk memantau status kepenuhan volume sampah dan kondisi visual TPS melalui CCTV secara real-time.',
    category: 'Umum'
  },
  {
    id: 'faq-2',
    question: 'Bagaimana cara sistem mengetahui volume sampah di TPS?',
    answer: 'Setiap TPS dipasangi perangkat IoT berupa sensor ultrasonik yang diletakkan di bagian atas wadah sampah. Sensor ini mengukur jarak sisa ruang kosong dan mengonversinya menjadi persentase volume terisi. Data tersebut dikirim secara nirkabel setiap menit ke server WastEye.',
    category: 'Teknis'
  },
  {
    id: 'faq-3',
    question: 'Apakah CCTV dapat diakses 24 jam?',
    answer: 'Ya, kamera CCTV dirancang untuk menyiarkan feed visual secara real-time 24/7. Namun, status koneksi bisa beralih menjadi Offline apabila terjadi gangguan listrik lokal atau kendala jaringan internet di titik TPS tersebut.',
    category: 'Layanan'
  },
  {
    id: 'faq-4',
    question: 'Bagaimana arti dari indikator status TPS?',
    answer: 'Hijau (Normal) menunjukkan volume sampah di bawah 70%. Kuning (Hampir Penuh) menandakan volume berkisar 70% - 85% yang mengisyaratkan kesiapan pengangkutan. Merah (Penuh) berarti volume sampah di atas 85% dan sangat memerlukan pengosongan segera.',
    category: 'Umum'
  },
  {
    id: 'faq-5',
    question: 'Siapa saja yang memiliki hak akses login ke Dashboard?',
    answer: 'Dashboard User dikhususkan bagi staf Dinas Lingkungan Hidup (DLH) Kota Bandung, kepala dinas, pengelola TPS tingkat kecamatan, serta operator armada kebersihan guna mengelola pelaporan, mengunduh data monitoring, dan menerima alert penugasan.',
    category: 'Keamanan'
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    tpsId: 'tps-2',
    tpsName: 'TPS Gedebage Central',
    message: 'ALARM CRITICAL: Volume sampah telah mencapai 88%! Segera tugaskan truk penampung.',
    status: 'Penuh',
    timestamp: '2 menit yang lalu',
    read: false
  },
  {
    id: 'notif-2',
    tpsId: 'tps-6',
    tpsName: 'TPS Kopo Asri',
    message: 'ALARM CRITICAL: Volume sampah telah mencapai 91%! Arus pembuangan lokal melebihi kapasitas harian.',
    status: 'Penuh',
    timestamp: '5 menit yang lalu',
    read: false
  },
  {
    id: 'notif-3',
    tpsId: 'tps-3',
    tpsName: 'TPS Cicadas Mandiri',
    message: 'Peringatan: Volume sampah menyentuh 72%. Masuk dalam kategori Hampir Penuh.',
    status: 'Hampir Penuh',
    timestamp: '15 menit yang lalu',
    read: true
  },
  {
    id: 'notif-4',
    tpsId: 'tps-5',
    tpsName: 'TPS Tamansari Hijau',
    message: 'Peringatan Sistem: Koneksi kamera CCTV terputus (Offline). Hubungi tim teknis.',
    status: 'Hampir Penuh',
    timestamp: '1 jam yang lalu',
    read: true
  }
];
