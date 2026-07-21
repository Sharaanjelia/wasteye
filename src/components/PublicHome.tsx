import React, { useState, useEffect } from 'react';
import { 
  Trash2, ShieldAlert, Video, Map, Bell, ArrowRight, CheckCircle2, 
  HelpCircle, ChevronDown, Award, Sparkles, TrendingUp, Cpu
} from 'lucide-react';
import { TPS, NewsArticle } from '../types';

interface PublicHomeProps {
  tpsList: TPS[];
  newsList: NewsArticle[];
  setCurrentTab: (tab: string) => void;
  setSelectedTpsId: (id: string | null) => void;
}

export default function PublicHome({ 
  tpsList, 
  newsList, 
  setCurrentTab, 
  setSelectedTpsId 
}: PublicHomeProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Derive stats dynamically from data
  const totalTps = tpsList.length;
  const activeTps = tpsList.filter(t => t.cctvOnline || t.volume > 0).length;
  const normalTps = tpsList.filter(t => t.status === 'Normal').length;
  const warningTps = tpsList.filter(t => t.status === 'Hampir Penuh').length;
  const criticalTps = tpsList.filter(t => t.status === 'Penuh').length;

  const handleTpsPreviewClick = (id: string) => {
    setSelectedTpsId(id);
    setCurrentTab('monitoring');
  };

  const localFaq = [
    {
      q: 'Bagaimana WastEye mendeteksi ketinggian tumpukan sampah?',
      a: 'Perangkat WastEye menggunakan sensor ultrasonik yang memancarkan sinyal gelombang ke permukaan tumpukan sampah untuk menghitung ruang sisa secara periodik dan akurat.'
    },
    {
      q: 'Apakah informasi ini terbuka untuk masyarakat Kota Bandung?',
      a: 'Ya, publik dapat mengakses peta sebaran, persentase kepenuhan TPS, dan status CCTV di seluruh kota secara bebas sebagai bentuk transparansi kota pintar (Smart City).'
    }
  ];

  return (
    <div className="bg-white min-h-screen font-sans" id="public-home-page">
      
      {/* 1. HERO SECTION - CLEAN WHITE THEME */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-32 border-b border-slate-100 bg-white flex items-center min-h-[85vh]">
        {/* Subtle decorative geometric gradients on pure white */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-50 rounded-full opacity-60 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-50/50 rounded-full opacity-60 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-full text-xs font-semibold text-emerald-800">
                <Sparkles size={12} className="text-emerald-600" />
                Bandung Smart Waste Management
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 leading-tight">
                Pantau Kondisi TPS <br />
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Real-Time & Presisi
                </span>
              </h1>
              
              <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Membantu Dinas Lingkungan Hidup (DLH) Kota Bandung mengoptimalkan rute pengangkutan sampah melalui integrasi sensor IoT volume ultrasonik dan visual CCTV langsung di Tempat Penampungan Sementara.
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <button
                  onClick={() => setCurrentTab('monitoring')}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-xl shadow-lg hover:shadow-emerald-600/20 hover:-translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer"
                  id="hero-cta-monitoring"
                >
                  Cek Volume TPS Real-Time
                  <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => setCurrentTab('monitoring')}
                  className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-medium px-6 py-3 rounded-xl hover:-translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer shadow-sm"
                  id="hero-cta-peta"
                >
                  <Map size={16} className="text-emerald-600" />
                  Lihat Peta Sebaran
                </button>
              </div>
            </div>

            {/* Hero Illustration Graphic */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md bg-gradient-to-tr from-emerald-600 to-teal-800 p-8 rounded-3xl shadow-2xl text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
                <div className="relative z-10 space-y-6">
                  
                  {/* Floating IoT Device Box */}
                  <div className="bg-emerald-900/30 rounded-2xl p-4 border border-emerald-500/20 flex items-center gap-3">
                    <div className="bg-emerald-400 text-slate-950 p-2 rounded-xl">
                      <Cpu size={24} className="animate-spin-slow" />
                    </div>
                    <div>
                      <div className="text-xs font-mono opacity-80">DEVICES CONNECTED</div>
                      <div className="font-display font-bold text-base">WastEye-Node v2.1</div>
                    </div>
                    <div className="ml-auto bg-emerald-400 w-2.5 h-2.5 rounded-full animate-ping"></div>
                  </div>

                  {/* Active TPS Widget */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono">
                      <span>TPS GEDEBAGE CENTRAL</span>
                      <span className="text-rose-300 font-bold">ALARM CRITICAL</span>
                    </div>
                    <div className="h-6 bg-slate-900/60 rounded-full overflow-hidden p-1 border border-white/10">
                      <div className="bg-rose-500 h-full rounded-full transition-all duration-1000 flex items-center justify-end pr-3" style={{ width: '88%' }}>
                        <span className="text-[10px] font-bold">88%</span>
                      </div>
                    </div>
                  </div>

                  {/* Camera Status */}
                  <div className="grid grid-cols-2 gap-3 text-xs bg-black/20 p-3 rounded-xl font-mono">
                    <div>
                      <span className="opacity-70 block text-[10px]">CCTV CAM STATUS</span>
                      <span className="text-emerald-300 font-bold">● HD ONLINE</span>
                    </div>
                    <div>
                      <span className="opacity-70 block text-[10px]">GPS COORDINATES</span>
                      <span className="text-slate-200">-6.9458, 107.6894</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-emerald-100 italic text-center">
                    "Data diperbarui otomatis setiap menit tanpa jeda."
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. STATISTIK SINGKAT SECTION */}
      <section className="bg-slate-50 py-10 relative z-20 -translate-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/60 p-6 md:p-8">
          <div className="text-center md:text-left mb-6">
            <h3 className="font-display font-bold text-lg text-slate-900">Rekapitulasi Kondisi TPS Kota Bandung</h3>
            <p className="text-xs text-slate-500">Data bersumber langsung dari sensor IoT ultrasonik DLH Bandung.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 text-center">
              <span className="text-slate-500 text-xs block mb-1">Total TPS</span>
              <span className="font-display font-extrabold text-3xl text-slate-900">{totalTps}</span>
            </div>
            <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 text-center">
              <span className="text-emerald-700 text-xs block mb-1">TPS Aktif (Sinyal)</span>
              <span className="font-display font-extrabold text-3xl text-emerald-600">{activeTps}</span>
            </div>
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100/60 text-center">
              <span className="text-emerald-800 text-xs block mb-1">Status: Normal</span>
              <span className="font-display font-extrabold text-3xl text-emerald-600">{normalTps}</span>
            </div>
            <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 text-center">
              <span className="text-amber-800 text-xs block mb-1">Status: Hampir Penuh</span>
              <span className="font-display font-extrabold text-3xl text-amber-500">{warningTps}</span>
            </div>
            <div className="bg-rose-50 p-4 rounded-xl border border-rose-100 text-center col-span-2 md:col-span-1">
              <span className="text-rose-800 text-xs block mb-1">Status: Penuh</span>
              <span className="font-display font-extrabold text-3xl text-rose-600">{criticalTps}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TENTANG SINGKAT SECTION */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-emerald-600 font-bold text-xs uppercase tracking-widest mb-2 font-mono">ABOUT THE INITIATIVE</div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 mb-4">
                Sinergi Teknologi IoT & Kamera CCTV untuk Kota Bandung Bebas Sampah Menumpuk
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
                Beban Tempat Penampungan Sementara (TPS) di Bandung kian hari kian meningkat seiring pertambahan populasi. Keterlambatan pengangkutan sering kali memicu penumpukan sampah liar di badan jalan.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                WastEye hadir dengan menanamkan teknologi sensor jarak ultrasonik di wadah penampungan serta menempatkan IP Cam CCTV langsung di lokasi TPS. Data status volume dan feed live visual ini diproyeksikan ke sistem pusat DLH, memudahkan petugas lapangan mengatur armada penarik sampah secara presisi sebelum TPS kelebihan muatan.
              </p>
              <button
                onClick={() => setCurrentTab('tentang')}
                className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-semibold text-sm cursor-pointer"
              >
                Selengkapnya tentang Visi & Misi kami
                <ArrowRight size={14} />
              </button>
            </div>
            <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-150 space-y-4">
              <h3 className="font-display font-bold text-slate-900 text-base">Keunggulan Utama Sistem Monitoring</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="bg-emerald-100 text-emerald-700 p-2 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center">
                    <TrendingUp size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-xs md:text-sm">Efisien & Teratur</h4>
                    <p className="text-xs text-slate-500">Mencegah penumpukan sampah berlebih dengan pemberitahuan otomatis.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-emerald-100 text-emerald-700 p-2 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center">
                    <Video size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-xs md:text-sm">Live Visual CCTV</h4>
                    <p className="text-xs text-slate-500">Menyaksikan visualisasi kepadatan TPS secara langsung 24 jam nonstop.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-emerald-100 text-emerald-700 p-2 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center">
                    <Bell size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-xs md:text-sm">Sistem Alert Cepat</h4>
                    <p className="text-xs text-slate-500">Notifikasi alarm otomatis saat volume menembus batas kritis keamanan.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CARA KERJA SISTEM */}
      <section className="py-16 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-emerald-600 font-bold text-xs uppercase tracking-widest font-mono">SYSTEM FLOW</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 mt-2">Bagaimana Sistem WastEye Beroperasi?</h2>
            <p className="text-slate-500 text-xs md:text-sm mt-2">Sinergi antara perangkat keras di lapangan dengan dashboard pemantau digital.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3 shadow-xs">
              <div className="bg-emerald-50 text-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto text-lg font-bold font-display">1</div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Mendeteksi Jarak</h4>
              <p className="text-slate-500 text-xs">Sensor ultrasonik dipasang pada bagian atas TPS mengukur jarak timbunan sampah.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3 shadow-xs">
              <div className="bg-emerald-50 text-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto text-lg font-bold font-display">2</div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Mengirim Data</h4>
              <p className="text-slate-500 text-xs">Modul mikrokontroler mengirimkan data volume & sinyal visual melalui koneksi internet.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3 shadow-xs">
              <div className="bg-emerald-50 text-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto text-lg font-bold font-display">3</div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Proyeksi Web</h4>
              <p className="text-slate-500 text-xs">Website WastEye memperbarui dashboard publik dan admin dalam hitungan detik.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3 shadow-xs">
              <div className="bg-emerald-50 text-emerald-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto text-lg font-bold font-display">4</div>
              <h4 className="font-bold text-slate-900 text-sm md:text-base">Penugasan Armada</h4>
              <p className="text-slate-500 text-xs">Petugas DLH mengarahkan truk sampah terdekat menuju TPS yang berstatus penuh.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ SINGKAT SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-emerald-600 font-bold text-xs uppercase tracking-widest font-mono">FAQ PREVIEW</span>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 mt-2">Sering Ditanyakan Warga</h2>
          </div>

          <div className="space-y-4">
            {localFaq.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center p-4 text-left font-semibold text-slate-900 text-xs md:text-sm bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={16} className={`transform transition-transform ${isOpen ? 'rotate-180 text-emerald-600' : 'text-slate-400'}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-white text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center mt-6">
            <button
              onClick={() => setCurrentTab('faq')}
              className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:underline cursor-pointer"
            >
              Buka Semua Daftar Pertanyaan & Bantuan FAQ
            </button>
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION SECTION */}
      <section className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl md:text-4xl font-display font-bold max-w-2xl mx-auto leading-tight">
            Mari Bersama-sama Jaga Kebersihan Kota Bandung
          </h2>
          <p className="text-emerald-100 max-w-xl mx-auto text-xs md:text-sm">
            Pantau sekeliling Anda. Laporkan penumpukan sampah liar ke sekretariat Dinas Lingkungan Hidup, dan pastikan TPS di wilayah Anda tetap normal.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setCurrentTab('monitoring')}
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs md:text-sm shadow-md transition-all cursor-pointer"
            >
              Cek TPS Sekarang
            </button>
            <button
              onClick={() => setCurrentTab('kontak')}
              className="bg-transparent hover:bg-white/10 text-white border border-white/20 font-medium px-6 py-2.5 rounded-xl text-xs md:text-sm transition-all cursor-pointer"
            >
              Hubungi DLH
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
