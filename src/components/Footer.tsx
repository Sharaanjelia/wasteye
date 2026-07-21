import React, { useState } from 'react';
import { Eye, Mail, Phone, MapPin, Award, Shield, Facebook, Twitter, Instagram, Send } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Terima kasih! Email ${email} berhasil terdaftar dalam Newsletter WastEye.`);
      setEmail('');
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#1E4D2B] to-[#12301A] text-emerald-100 border-t border-emerald-800/40 mt-auto" id="app-footer">
      {/* Upper Footer Block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-14">
          
          {/* Section 1: Tentang WastEye */}
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="bg-white text-emerald-900 p-2 rounded-xl shadow-md">
                <Eye size={20} />
              </div>
              <span className="font-display font-extrabold text-lg text-white tracking-tight">
                Wast<span className="text-emerald-400">Eye</span>
              </span>
            </div>
            <p className="text-xs text-emerald-200/80 leading-relaxed">
              Sistem Pemantauan dan Pendeteksi Volume TPS Terintegrasi menggunakan sensor IoT ultrasonik, CCTV analitik, dan dispatching armada pintar Dinas Lingkungan Hidup Kota Bandung.
            </p>
            {/* Social Media icons */}
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white rounded-lg transition-colors" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#" className="p-2 bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white rounded-lg transition-colors" aria-label="Twitter">
                <Twitter size={16} />
              </a>
              <a href="#" className="p-2 bg-white/10 hover:bg-white/20 text-emerald-100 hover:text-white rounded-lg transition-colors" aria-label="Instagram">
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Section 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider border-b border-emerald-800/55 pb-2">
              Navigasi Cepat
            </h3>
            <ul className="space-y-2.5 text-xs font-medium text-emerald-200/80">
              <li>
                <button onClick={() => { setCurrentTab('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white hover:translate-x-1 transition-all cursor-pointer block text-left">
                  Beranda
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('tentang'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white hover:translate-x-1 transition-all cursor-pointer block text-left">
                  Tentang Program
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('monitoring'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white hover:translate-x-1 transition-all cursor-pointer block text-left">
                  Monitoring TPS Real-Time
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('berita'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white hover:translate-x-1 transition-all cursor-pointer block text-left">
                  Berita Lingkungan
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('faq'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white hover:translate-x-1 transition-all cursor-pointer block text-left">
                  Pusat FAQ & Bantuan
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('kontak'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white hover:translate-x-1 transition-all cursor-pointer block text-left">
                  Hubungi Kami
                </button>
              </li>
            </ul>
          </div>

          {/* Section 3: Kontak & Jam Operasional */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider border-b border-emerald-800/55 pb-2">
              Hubungi Kami
            </h3>
            <ul className="space-y-3 text-xs text-emerald-200/80">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>Jl. Cianjur No. 34, Batununggal, Kota Bandung, Jawa Barat 40272</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} className="text-emerald-400" />
                <span>info.dlh@bandung.go.id</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-emerald-400" />
                <span>(022) 7203781</span>
              </li>
              <li className="pt-2 border-t border-emerald-800/55">
                <span className="block font-bold text-emerald-100 text-[11px] mb-1">Jam Operasional DLH:</span>
                <span className="block text-[11px] text-emerald-200/70">Senin - Jumat: 07:30 - 16:00 WIB</span>
                <span className="block text-[11px] text-emerald-200/70">Sabtu - Minggu: Patroli Kebersihan Siaga</span>
              </li>
            </ul>
          </div>

          {/* Section 4: Newsletter & Legal Info */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider border-b border-emerald-800/55 pb-2">
              Langganan Berita
            </h3>
            <p className="text-xs text-emerald-200/80 leading-relaxed">
              Dapatkan edukasi pengelolaan sampah mandiri dan buletin operasional terbaru Kota Bandung.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Alamat Email Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-3 py-2 bg-emerald-900/40 border border-emerald-800 text-xs text-white placeholder-emerald-300 rounded-xl focus:ring-1 focus:ring-emerald-400 focus:outline-hidden"
              />
              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-400 text-white p-2 rounded-xl transition-all cursor-pointer flex items-center justify-center shadow-md shadow-emerald-500/10"
                aria-label="Subscribe"
              >
                <Send size={14} />
              </button>
            </form>
            <div className="inline-flex items-center gap-1.5 bg-emerald-900/50 border border-emerald-800/60 rounded-lg px-2.5 py-1 text-[10px] text-emerald-300 font-semibold">
              <Award size={12} />
              Partner Resmi DLH Kota Bandung
            </div>
          </div>

        </div>
      </div>

      {/* Lower Copyright & Legal Block */}
      <div className="bg-[#12301A] py-8 border-t border-emerald-950 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-emerald-200/60 font-medium">
          <div>
            © {currentYear} <strong className="text-white">WastEye Bandung</strong>. Pemerintah Kota Bandung – Dinas Lingkungan Hidup. All Rights Reserved.
          </div>
          <div className="flex flex-wrap gap-4 items-center justify-center">
            <button onClick={() => alert('Kebijakan Privasi WastEye DLH Kota Bandung')} className="hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => alert('Syarat & Ketentuan WastEye DLH Kota Bandung')} className="hover:text-white transition-colors cursor-pointer">
              Terms & Conditions
            </button>
            <span>•</span>
            <span className="flex items-center gap-1 font-mono text-[11px] text-emerald-300 bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-800/40">
              <Shield size={11} className="text-emerald-400" />
              ISO 27001 Certified
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
