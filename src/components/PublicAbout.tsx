import React from 'react';
import { 
  Award, 
  ShieldCheck, 
  Leaf, 
  Cpu, 
  Layers, 
  Users, 
  Trash2 
} from 'lucide-react';

interface PublicAboutProps {
  setCurrentTab?: (tab: string) => void;
}

export default function PublicAbout({ setCurrentTab }: PublicAboutProps) {
  return (
    <div className="w-full bg-slate-50 min-h-screen py-12 flex flex-col gap-12 font-sans text-slate-700">
      
      {/* Hero Header Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <span className="text-[10px] font-bold tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase font-mono">
          Tentang Platform Kami
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mt-3 font-display">
          Mewujudkan Bandung Bebas Luberan Sampah
        </h1>
        <p className="text-sm md:text-base text-slate-500 max-w-2xl mx-auto mt-4 leading-relaxed">
          WastEye dikembangkan secara sinergis oleh Dinas Lingkungan Hidup untuk mendigitalisasi pengelolaan sampah perkotaan melalui teknologi nirkabel demi mewujudkan kota pintar yang bersih dan berkelanjutan.
        </p>
      </section>

      {/* Visual Block & Core Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 relative">
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80"
            alt="Waste management team"
            className="rounded-2xl shadow-xl border border-slate-100 object-cover w-full h-[350px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl border border-slate-100 shadow-xl hidden sm:flex items-center gap-3 max-w-xs">
            <Award className="w-10 h-10 text-emerald-600 shrink-0" />
            <div>
              <h4 className="font-sans font-bold text-slate-800 text-xs">Penghargaan Smart City 2026</h4>
              <p className="text-[10px] text-slate-500 mt-0.5">Inovasi Layanan Publik Berkelanjutan Terbaik kategori Hijau.</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 flex flex-col gap-5">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight font-display">
            Inisiatif Digitalisasi Pengelolaan Lingkungan Perkotaan
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Hingga tahun lalu, pengangkutan sampah dari ribuan Tempat Pembuangan Sementara (TPS) di kota masih mengandalkan jadwal statis berkala. Akibatnya, beberapa TPS di area padat sering meluber sebelum jadwal truk tiba, menimbulkan bau tak sedap dan mengganggu estetika lingkungan, sementara TPS di area sepi sering dikunjungi truk dalam keadaan masih kosong.
          </p>
          <p className="text-sm text-slate-500 leading-relaxed">
            <strong>WastEye mengubah semuanya.</strong> Dengan memasang sensor jarak ultrasonik bertenaga baterai di setiap kontainer TPS, status kepenuhan sampah terpantau secara real-time setiap menit. Data ini memungkinkan petugas melakukan manajemen rute dinamis dan memprioritaskan TPS yang kritis.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-2">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-bold text-slate-800 text-xs">Akurat & Terbuka</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Seluruh data sensor dapat dipantau oleh dinas maupun publik secara transparan.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Leaf className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-bold text-slate-800 text-xs">Ramah Lingkungan</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Mengurangi emisi gas rumah kaca di TPS dan menghemat karbon armada truk.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars of Tech */}
      <section className="bg-gradient-to-br from-slate-900 to-emerald-950 text-white py-16 rounded-3xl max-w-7xl mx-auto my-6 px-4 sm:px-6 lg:px-8 relative overflow-hidden shadow-lg">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest font-mono">Pilar Teknologi Kami</span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white mt-1 font-display">4 Teknologi Utama WastEye</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-4 hover:border-emerald-500/30 transition-colors">
              <Cpu className="w-8 h-8 text-emerald-400" />
              <h3 className="font-display font-bold text-white text-base">Sensor IoT Ultrasonik</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Sensor jarak ultrasonik presisi tinggi yang tahan cuaca, debu, dan korosi kimia gas sampah. Dilengkapi baterai lithium hemat energi tahan hingga 3 tahun penggunaan.
              </p>
            </div>
            <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-4 hover:border-emerald-500/30 transition-colors">
              <Layers className="w-8 h-8 text-emerald-400" />
              <h3 className="font-display font-bold text-white text-base">Dashboard Central</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Dasbor Command Center bagi Dinas Lingkungan Hidup untuk mengawasi seluruh TPS kota dalam satu layar, lengkap dengan peringatan suhu dan gas gas berbahaya.
              </p>
            </div>
            <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-4 hover:border-emerald-500/30 transition-colors">
              <Users className="w-8 h-8 text-emerald-400" />
              <h3 className="font-display font-bold text-white text-base">Pelaporan Warga</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Form aduan publik yang terbuka lebar. Mengizinkan warga kota berpartisipasi langsung menjadi "mata" tambahan bagi petugas apabila menemukan penumpukan di luar TPS.
              </p>
            </div>
            <div className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 flex flex-col gap-4 hover:border-emerald-500/30 transition-colors">
              <Trash2 className="w-8 h-8 text-emerald-400" />
              <h3 className="font-display font-bold text-white text-base">Logistik Dinamis</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Algoritma penjadwalan armada truk sampah cerdas yang hanya menjemput kontainer berstatus kritis, mereduksi waktu perjalanan dan kemacetan lalu lintas kota.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Impact and Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm">
          <div className="flex flex-col gap-2">
            <h3 className="font-display font-bold text-slate-900 text-xl">Ingin Lingkungan Anda Memiliki TPS Pintar?</h3>
            <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
              Dinas Lingkungan Hidup membuka kesempatan bagi pengurus RT/RW di wilayah Kota Bandung untuk mendaftarkan TPS lokalnya agar dikonversi menjadi TPS Pintar terintegrasi sensor IoT WastEye.
            </p>
          </div>
          <button
            onClick={() => setCurrentTab && setCurrentTab('kontak')}
            className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs uppercase tracking-wider whitespace-nowrap cursor-pointer shadow-md transition-colors"
          >
            Hubungi Layanan Pendaftaran
          </button>
        </div>
      </section>

    </div>
  );
}
