import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Send, Award, Clock } from 'lucide-react';

export default function PublicContact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert('Mohon isi nama, email, dan pesan aduan Anda secara lengkap.');
      return;
    }
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setIsSubmitted(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 font-sans text-slate-700" id="public-contact-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-2xl md:text-3xl font-display font-bold text-slate-900 tracking-tight">
            Hubungi Dinas Lingkungan Hidup
          </h1>
          <p className="text-slate-500 text-xs md:text-sm mt-1">
            Gunakan saluran aduan ini untuk mengajukan pertanyaan seputar platform, melaporkan malfungsi sensor, atau meminta pengangkutan sampah darurat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: FORM ADUAN (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs">
            {isSubmitted ? (
              <div className="text-center py-10 space-y-4 animate-fade-in" id="feedback-success-panel">
                <div className="bg-emerald-100 text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle size={36} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-slate-900 text-lg md:text-xl">Aspirasi Berhasil Dikirim</h3>
                  <p className="text-slate-500 text-xs md:text-sm max-w-md mx-auto leading-relaxed">
                    Terima kasih **{name}**, laporan aduan Anda telah terdaftar di database humas Dinas Lingkungan Hidup Kota Bandung. Kami akan merespons melalui email **{email}** dalam waktu maksimal 2x24 jam kerja.
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="bg-slate-900 hover:bg-slate-950 text-white font-semibold text-xs px-5 py-2.5 rounded-xl cursor-pointer"
                >
                  Kirim Laporan Baru
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
                <h3 className="font-display font-bold text-base text-slate-950 border-b border-slate-100 pb-2">
                  Formulir Aspirasi & Aduan Digital
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600 block">Nama Lengkap *</label>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama Anda..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      id="form-name-input"
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm focus:outline-hidden focus:border-emerald-500 bg-slate-50/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-600 block">Alamat Email Aktif *</label>
                    <input
                      type="email"
                      required
                      placeholder="nama@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      id="form-email-input"
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm focus:outline-hidden focus:border-emerald-500 bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600 block">Subjek Laporan / Aspirasi</label>
                  <input
                    type="text"
                    placeholder="Misalnya: Penumpukan TPS Coblong, Sensor Rusak..."
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    id="form-subject-input"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm focus:outline-hidden focus:border-emerald-500 bg-slate-50/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600 block">Isi Aduan Lengkap *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tuliskan detail keluhan, koordinat lokasi TPS, atau pertanyaan Anda di sini..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    id="form-message-textarea"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm focus:outline-hidden focus:border-emerald-500 bg-slate-50/50 resize-y"
                  ></textarea>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    id="form-submit-btn"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs md:text-sm px-6 py-3 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg hover:shadow-emerald-600/10 transition-all"
                  >
                    <Send size={14} />
                    Kirim Aduan & Aspirasi
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: CONTACT PARAMS & ADDRESS (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Secretary Addresses */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md space-y-4">
              <h3 className="font-display font-bold text-base text-white">Sekretariat DLH Bandung</h3>
              
              <ul className="space-y-4 text-xs text-slate-300">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">Kantor Utama</strong>
                    <span>Jl. Cianjur No. 34, Kacapiring, Batununggal, Kota Bandung, Jawa Barat 40272</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">Nomor Telepon Sekretariat</strong>
                    <span>(022) 7203781 | Faks: (022) 7203782</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block mb-0.5">Surat Elektronik (Email)</strong>
                    <span>info.dlh@bandung.go.id / sekretariat.dlh@gmail.com</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Service Hour Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <h4 className="font-display font-bold text-slate-950 text-sm flex items-center gap-1.5">
                <Clock className="text-emerald-600" size={16} />
                Jam Kerja Dinas Operasional
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Staf sekretariat melayani aduan masyarakat, registrasi akun pegawai baru, serta validasi aduan fisik pada jam operasional berikut:
              </p>
              
              <div className="space-y-2 text-xs font-mono border-t border-slate-100 pt-3">
                <div className="flex justify-between text-slate-600">
                  <span>Senin - Kamis:</span>
                  <strong className="text-slate-900">07:30 - 16:00 WIB</strong>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Jumat:</span>
                  <strong className="text-slate-900">07:30 - 16:30 WIB</strong>
                </div>
                <div className="flex justify-between text-slate-600 border-t border-slate-100 pt-2 text-emerald-600">
                  <span>Sabtu - Minggu:</span>
                  <strong>Patroli Lapangan / Siaga</strong>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
