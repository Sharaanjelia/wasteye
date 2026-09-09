export interface TPS {
  id: string;
  name: string;
  district: string;
  volume: number; // 0 - 100%
  status: 'Normal' | 'Hampir Penuh' | 'Penuh';
  lastUpdate: string;
  address: string;
  cctvOnline: boolean;
  cctvStatus: string;
  cctvFps: number;
  latitude: number;
  longitude: number;
  capacityKg: number;
  currentWeightKg: number;
  historicalVolume: { time: string; volume: number }[];
  activeAlerts: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Edukasi' | 'Pengumuman' | 'Program DLH' | 'Tips';
  summary: string;
  content: string;
  date: string;
  readTime: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface NotificationItem {
  id: string;
  tpsId: string;
  tpsName: string;
  message: string;
  status: 'Normal' | 'Hampir Penuh' | 'Penuh';
  timestamp: string;
  read: boolean;
}

export interface FeedbackMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

// URL Gambar Background Utama MOPS (Adobe Stock / Shutterstock ID #1627073752)
// Menampilkan bumi hijau, lumut, orang kertas bergandengan tangan, merepresentasikan smart city green technology.
export const MOPS_BG_URL = "https://www.shutterstock.com/shutterstock/photos/1627073752/display_1500/stock-photo-group-of-paper-people-holding-hands-globe-1627073752.jpg";
export const MOST_BG_URL = MOPS_BG_URL;

