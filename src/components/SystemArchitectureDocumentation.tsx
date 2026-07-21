import React, { useState } from 'react';
import { 
  Users, Activity, Lock, Share2, Award, Shield, FileText, 
  Map, Lightbulb, UserCheck, BellRing, HelpCircle, GitBranch
} from 'lucide-react';

export default function SystemArchitectureDocumentation() {
  const [activeTab, setActiveTab] = useState<'overview' | 'requirements' | 'diagrams' | 'recommendations'>('overview');

  return (
    <div className="bg-slate-950 rounded-3xl border border-slate-800 p-6 text-slate-300 space-y-6 animate-fade-in" id="system-architecture-docs">
      {/* HEADER SECTION */}
      <div className="border-b border-slate-800 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-amber-500 font-mono font-bold text-[10px] uppercase tracking-widest block">
            ANALYST & DESIGN BLUEPRINT
          </span>
          <h2 className="text-xl md:text-2xl font-display font-extrabold text-white tracking-tight">
            Analisis Sistem & Arsitektur WastEye
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Dokumentasi lengkap perancangan role, activity diagram, use case, dan workflow operasional lapangan.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
          {(['overview', 'requirements', 'diagrams', 'recommendations'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-[10px] md:text-xs font-bold uppercase transition-all cursor-pointer ${
                activeTab === tab 
                  ? 'bg-amber-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              {tab === 'overview' ? 'Konsep & Alur' :
               tab === 'requirements' ? 'Hak Akses' :
               tab === 'diagrams' ? 'Diagram Alur' : 'Rekomendasi'}
            </button>
          ))}
        </div>
      </div>

      {/* TAB CONTENT 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 space-y-2">
              <div className="p-2 w-8 h-8 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center">
                <Lock size={16} />
              </div>
              <strong className="text-white text-xs block font-display">1. Admin (Master Administrator)</strong>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Fokus penuh pada manajemen data statis dan konfigurasi sistem. Bertanggung jawab atas integritas database (TPS, user, CCTV) dan kepatuhan sistem tanpa terlibat langsung dalam pengawasan operasional sampah harian.
              </p>
            </div>

            <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 space-y-2">
              <div className="p-2 w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Activity size={16} />
              </div>
              <strong className="text-white text-xs block font-display">2. Supervisor (Koor Lapangan)</strong>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Fokus 100% pada pemantauan operasional lapangan. Menerima notifikasi otomatis saat volume kritis, menjadwalkan tugas pembersihan, dan memantau status pengerjaan serta absensi petugas secara real-time.
              </p>
            </div>

            <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 space-y-2">
              <div className="p-2 w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Users size={16} />
              </div>
              <strong className="text-white text-xs block font-display">3. Operator (Petugas Armada)</strong>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Fokus pada eksekusi lapangan melalui ponsel pintar. Diwajibkan melakukan Check-In absensi GPS, menerima instruksi kerja taktis dari atasan, memperbarui status pengerjaan secara bertahap, dan mengisi laporan pasca-angkut.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
            <h3 className="text-white font-display font-bold text-xs flex items-center gap-2">
              <Share2 size={14} className="text-amber-500" />
              Siklus Kolaborasi WastEye (Real-time Closed-Loop System)
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Sistem WastEye menggunakan konsep **Closed-Loop Workflow**. Data ditangkap oleh sensor ultrasonik IoT di TPS dan dikirimkan secara berkala. Saat volume mencapai batas kritis, sistem memicu notifikasi visual dan audio ke dashboard **Supervisor**. Supervisor menugaskan **Operator** yang aktif (sudah check-in). Operator merespons penugasan tersebut, melakukan pembersihan fisik, dan mengirimkan laporan penutupan tugas yang memulihkan volume sensor kembali normal.
            </p>

            {/* Visual step-by-step workflow pipeline */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-3 text-[10px] font-mono">
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-center space-y-1">
                <span className="text-slate-500 block">LANGKAH 01</span>
                <span className="text-rose-400 font-bold block">Sensor IoT Kritis</span>
                <p className="text-[9px] text-slate-500">Volume sampah TPS melampaui threshold kritis &gt;85%</p>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-center space-y-1">
                <span className="text-slate-500 block">LANGKAH 02</span>
                <span className="text-amber-400 font-bold block">Notif Supervisor</span>
                <p className="text-[9px] text-slate-500">Supervisor menerima alarm dan mencari operator on-duty</p>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-center space-y-1">
                <span className="text-slate-500 block">LANGKAH 03</span>
                <span className="text-indigo-400 font-bold block">Kirim Tugas</span>
                <p className="text-[9px] text-slate-500">Supervisor menentukan prioritas tugas dan mengirim ke operator</p>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-center space-y-1">
                <span className="text-slate-500 block">LANGKAH 04</span>
                <span className="text-blue-400 font-bold block">Eksekusi Lapangan</span>
                <p className="text-[9px] text-slate-500">Operator mengubah status tugas (Perjalanan -&gt; Dikerjakan)</p>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 text-center space-y-1">
                <span className="text-slate-500 block">LANGKAH 05</span>
                <span className="text-emerald-400 font-bold block">Laporan & Selesai</span>
                <p className="text-[9px] text-slate-500">Operator submit laporan, volume reset, Supervisor ter-update</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: REQUIREMENTS & ACCESS CONTROL */}
      {activeTab === 'requirements' && (
        <div className="space-y-6 animate-fade-in">
          <div className="overflow-x-auto border border-slate-800 rounded-2xl">
            <table className="w-full text-left text-xs text-slate-350">
              <thead>
                <tr className="bg-slate-900 text-slate-400 border-b border-slate-800 font-bold font-mono text-[10px]">
                  <th className="p-3">Fitur Utama / Kapabilitas Sistem</th>
                  <th className="p-3 text-center">Super Admin</th>
                  <th className="p-3 text-center">Supervisor</th>
                  <th className="p-3 text-center">Operator</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                <tr>
                  <td className="p-3 font-medium text-white">Master Data (CRUD TPS, Kecamatan, User)</td>
                  <td className="p-3 text-center text-emerald-400 font-bold">✓ Full Akses</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">System Settings, Backup DB & Audit Logs</td>
                  <td className="p-3 text-center text-emerald-400 font-bold">✓ Full Akses</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">Live Monitoring TPS, Volume, & CCTV</td>
                  <td className="p-3 text-center text-emerald-400 font-bold">✓ Baca Saja</td>
                  <td className="p-3 text-center text-emerald-400 font-bold">✓ Full Monitor</td>
                  <td className="p-3 text-center text-amber-400">✓ Terbatas (Tugas Aktif)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">Terima Notifikasi Kritis & Pemicu Alarm</td>
                  <td className="p-3 text-center text-slate-500">❌ Tidak</td>
                  <td className="p-3 text-center text-emerald-400 font-bold">✓ Ya (Sistem)</td>
                  <td className="p-3 text-center text-amber-400">✓ Ya (Penugasan)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">Membuat Penugasan & Memilih Operator</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                  <td className="p-3 text-center text-emerald-400 font-bold">✓ Ya (Koor)</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">Pemantauan Presensi/Absensi Lapangan</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                  <td className="p-3 text-center text-emerald-400 font-bold">✓ Ya (Lacak)</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">Melakukan Check-In / Check-Out (GPS + Foto)</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                  <td className="p-3 text-center text-emerald-400 font-bold">✓ Wajib (Absen)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white">Memperbarui Status Kerja Stepper & Laporan Selesai</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                  <td className="p-3 text-center text-slate-600">❌ Tidak Bisa</td>
                  <td className="p-3 text-center text-emerald-400 font-bold">✓ Ya (Mandiri)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
            <Shield className="text-rose-500 mt-0.5 flex-shrink-0" size={16} />
            <div className="text-[11px] leading-relaxed">
              <strong className="text-white block font-display mb-1">Prinsip Keamanan Hak Akses (Least Privilege Access Control)</strong>
              Hak akses dalam WastEye diisolasi secara ketat demi mencegah kelalaian operasional. Operator dilarang keras mengubah konfigurasi hardware sensor IoT atau memodifikasi database user karena dapat mengganggu performa satelit pengawas.
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: DIAGRAMS (ACTIVITY, USE CASE, USER FLOW) */}
      {activeTab === 'diagrams' && (
        <div className="space-y-6 animate-fade-in">
          {/* USE CASE DIAGRAM */}
          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
            <h4 className="text-xs uppercase font-bold text-white font-mono flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <UserCheck size={14} className="text-amber-500" />
              1. USE CASE DIAGRAM (HAK AKSES INTEGRAL)
            </h4>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex flex-col space-y-4">
              
              {/* Layout of actors & system boundaries */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                
                {/* ACTOR 1: ADMIN */}
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-center space-y-2">
                  <div className="w-8 h-8 rounded-full bg-rose-600 text-white flex items-center justify-center mx-auto text-xs font-bold">AD</div>
                  <strong className="text-[11px] text-white block">Aktor: Super Admin</strong>
                  <div className="space-y-1 text-[9px] text-slate-400 font-mono">
                    <span className="block p-1 bg-slate-950 rounded border border-slate-800">Usecase: CRUD TPS & IoT</span>
                    <span className="block p-1 bg-slate-950 rounded border border-slate-800">Usecase: CRUD User Accounts</span>
                    <span className="block p-1 bg-slate-950 rounded border border-slate-800">Usecase: View Audit Trails</span>
                  </div>
                </div>

                {/* ACTOR 2: SUPERVISOR */}
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-center space-y-2">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center mx-auto text-xs font-bold">SP</div>
                  <strong className="text-[11px] text-white block">Aktor: Supervisor</strong>
                  <div className="space-y-1 text-[9px] text-slate-400 font-mono">
                    <span className="block p-1 bg-slate-950 rounded border border-slate-800">Usecase: Real-Time Monitoring</span>
                    <span className="block p-1 bg-slate-950 rounded border border-slate-800">Usecase: Dispatch Operator</span>
                    <span className="block p-1 bg-slate-950 rounded border border-slate-800">Usecase: Track Attendance Map</span>
                  </div>
                </div>

                {/* ACTOR 3: OPERATOR */}
                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-center space-y-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto text-xs font-bold">OP</div>
                  <strong className="text-[11px] text-white block">Aktor: Operator</strong>
                  <div className="space-y-1 text-[9px] text-slate-400 font-mono">
                    <span className="block p-1 bg-slate-950 rounded border border-slate-800">Usecase: Absen GPS & Selfie</span>
                    <span className="block p-1 bg-slate-950 rounded border border-slate-800">Usecase: Update Stepper Work</span>
                    <span className="block p-1 bg-slate-950 rounded border border-slate-800">Usecase: Submit Job Report</span>
                  </div>
                </div>

              </div>

              <p className="text-[10px] text-slate-500 leading-relaxed text-center italic">
                * Batasan Sistem WastEye menjaga agar data operasional harian terisolasi di sisi Supervisor dan Operator, sedangkan data struktural diisolasi untuk Admin.
              </p>
            </div>
          </div>

          {/* ACTIVITY DIAGRAM */}
          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
            <h4 className="text-xs uppercase font-bold text-white font-mono flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <GitBranch size={14} className="text-amber-500" />
              2. ACTIVITY DIAGRAM (ALUR PROSES KERJA CLOSED-LOOP)
            </h4>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3 text-[10px] font-mono">
              <div className="flex flex-col space-y-3 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
                
                <div className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full bg-rose-950 border border-rose-500 flex items-center justify-center font-bold text-rose-400 z-10">01</span>
                  <div className="space-y-0.5">
                    <strong className="text-white block font-display text-[11px]">TRIGERED BY SENSOR (IOT FIELD NODE)</strong>
                    <p className="text-slate-400 text-[10px]">Sensor mendeteksi tumpukan sampah &gt;85% di TPS Sukajadi. Status berubah menjadi "Kritis/Penuh".</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full bg-amber-950 border border-amber-500 flex items-center justify-center font-bold text-amber-400 z-10">02</span>
                  <div className="space-y-0.5">
                    <strong className="text-white block font-display text-[11px]">DISPATCH DECISION (SUPERVISOR HUB)</strong>
                    <p className="text-slate-400 text-[10px]">Sistem mengirim alarm real-time. Supervisor memverifikasi CCTV dan menunjuk Budi Setiawan sebagai pelaksana.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full bg-indigo-950 border border-indigo-500 flex items-center justify-center font-bold text-indigo-400 z-10">03</span>
                  <div className="space-y-0.5">
                    <strong className="text-white block font-display text-[11px]">MOBILE TASK DISPATCHED (OPERATOR CONSOLE)</strong>
                    <p className="text-slate-400 text-[10px]">Operator menerima pemberitahuan tugas di dashboard. Mengubah status secara berurutan: Terima -&gt; Perjalanan -&gt; Dikerjakan.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full bg-emerald-950 border border-emerald-500 flex items-center justify-center font-bold text-emerald-400 z-10">04</span>
                  <div className="space-y-0.5">
                    <strong className="text-white block font-display text-[11px]">PHYSICAL CLEANUP & SENSOR RESET</strong>
                    <p className="text-slate-400 text-[10px]">Sampah diangkut armada truk. Operator mengirim laporan penutupan. Sensor otomatis mendeteksi volume turun ke 10%.</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* USER FLOW */}
          <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-3">
            <h4 className="text-xs uppercase font-bold text-white font-mono flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Map size={14} className="text-amber-500" />
              3. USER FLOW (SISTEM ABSENSI & LAPORAN PETUGAS)
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Alur perpindahan layar operator: **Login Portal** ➔ **Check-In Presensi (Mengunci GPS & mengaktifkan kamera selfie)** ➔ **Daftar Tugas** ➔ **Ubah Status Bertahap** ➔ **Kirim Laporan Selesai** ➔ **Check-Out Presensi**.
            </p>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex justify-center text-center text-[10px] font-mono text-slate-400 flex-wrap gap-2">
              <span className="px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg">Masuk Portal</span>
              <span className="py-1.5">➔</span>
              <span className="px-2.5 py-1.5 bg-rose-900/30 border border-rose-800 text-rose-300 rounded-lg font-bold">Check-In GPS & Selfie</span>
              <span className="py-1.5">➔</span>
              <span className="px-2.5 py-1.5 bg-amber-900/30 border border-amber-800 text-amber-300 rounded-lg">Pilih Tugas Aktif</span>
              <span className="py-1.5">➔</span>
              <span className="px-2.5 py-1.5 bg-blue-900/30 border border-blue-800 text-blue-300 rounded-lg">Step-by-step Status</span>
              <span className="py-1.5">➔</span>
              <span className="px-2.5 py-1.5 bg-emerald-900/30 border border-emerald-800 text-emerald-300 rounded-lg font-bold">Kirim Laporan</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: RECOMMENDATIONS */}
      {activeTab === 'recommendations' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="text-amber-500 font-mono text-[9px] uppercase font-bold block">REKOMENDASI 01</span>
              <h5 className="text-white font-display text-xs font-bold flex items-center gap-1.5">
                <Lightbulb size={14} className="text-amber-400" />
                Optimasi Rute Armada Menggunakan AI
              </h5>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Menghitung rute perjalanan armada compactor dari pool kantor dinas ke beberapa TPS kritis sekaligus dengan algoritma pemetaan jalan tercepat di Bandung (misalnya menghindari kemacetan Jalan Ir. H. Djuanda atau Pasteur).
              </p>
            </div>

            <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="text-amber-500 font-mono text-[9px] uppercase font-bold block">REKOMENDASI 02</span>
              <h5 className="text-white font-display text-xs font-bold flex items-center gap-1.5">
                <Lightbulb size={14} className="text-amber-400" />
                Prediksi Akumulasi Sampah (Time-Series AI)
              </h5>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Menerapkan machine learning untuk memprediksi kapan suatu TPS akan mencapai kapasitas penuh berdasarkan data historis, misalnya selama liburan lebaran atau akhir pekan, sehingga Supervisor dapat mengirim armada pencegahan secara dini.
              </p>
            </div>

            <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="text-amber-500 font-mono text-[9px] uppercase font-bold block">REKOMENDASI 03</span>
              <h5 className="text-white font-display text-xs font-bold flex items-center gap-1.5">
                <Lightbulb size={14} className="text-amber-400" />
                Presensi Geo-fencing & Keaslian Selfie AI
              </h5>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Mencegah kecurangan absensi dengan memverifikasi apakah koordinat GPS operator benar-benar berada dalam radius &lt;50 meter dari lokasi TPS saat check-in, dan menggunakan AI pengenalan wajah (Face Matcher) untuk memverifikasi foto selfie petugas.
              </p>
            </div>

            <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="text-amber-500 font-mono text-[9px] uppercase font-bold block">REKOMENDASI 04</span>
              <h5 className="text-white font-display text-xs font-bold flex items-center gap-1.5">
                <Lightbulb size={14} className="text-amber-400" />
                Integrasi Komunitas & Pelaporan Warga
              </h5>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Membuka kanal pelaporan WhatsApp chatbot atau aplikasi seluler publik untuk warga Bandung, sehingga jika sensor IoT mengalami malfungsi, warga dapat mengirim foto TPS kotor yang akan divalidasi langsung oleh sistem WastEye.
              </p>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
