import React, { useState } from 'react';
import { User, Mail, Phone, Shield, Camera, Lock, CheckCircle2, AlertCircle, LogOut, Award } from 'lucide-react';

interface ProfileSettingsProps {
  currentRole: 'Super Admin' | 'Supervisor' | 'Operator';
  userEmail: string;
  onLogout: () => void;
  pushAuditLog: (action: string, category: 'CRUD' | 'Kamera' | 'Settings' | 'Auth' | 'System', details: string) => void;
}

export default function ProfileSettings({ 
  currentRole, 
  userEmail, 
  onLogout, 
  pushAuditLog 
}: ProfileSettingsProps) {
  // Map roles to default names & details
  const getDefaultName = () => {
    if (currentRole === 'Super Admin') return 'Dr. Hermawan Saputra';
    if (currentRole === 'Supervisor') return 'Rian Hidayat';
    return 'Budi Setiawan';
  };

  const getDefaultPhone = () => {
    if (currentRole === 'Super Admin') return '0811-2233-4455';
    if (currentRole === 'Supervisor') return '0812-3456-7890';
    return '0813-9876-5432';
  };

  const getDefaultTitle = () => {
    if (currentRole === 'Super Admin') return 'Kepala Bidang Infrastruktur DLH';
    if (currentRole === 'Supervisor') return 'Supervisor Wilayah Bandung Tengah';
    return 'Operator Lapangan Compactor Unit C1';
  };

  const getDefaultAvatar = () => {
    if (currentRole === 'Super Admin') return 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200';
    if (currentRole === 'Supervisor') return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200';
    return 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200';
  };

  // Profile Form States
  const [fullName, setFullName] = useState(getDefaultName());
  const [email, setEmail] = useState(userEmail || (currentRole === 'Super Admin' ? 'admin@dlh.bandung.go.id' : currentRole === 'Supervisor' ? 'supervisor@dlh.bandung.go.id' : 'operator@dlh.bandung.go.id'));
  const [phone, setPhone] = useState(getDefaultPhone());
  const [title, setTitle] = useState(getDefaultTitle());
  const [avatarUrl, setAvatarUrl] = useState(getDefaultAvatar());
  const [successMsg, setSuccessMsg] = useState('');

  // Password States
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passError, setPassError] = useState('');
  const [passSuccess, setPassSuccess] = useState('');

  // Avatar Options for Preset Selector
  const avatarPresets = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
  ];

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    if (!fullName || !email || !phone || !title) {
      alert('Semua field profil harus diisi!');
      return;
    }
    
    // Success simulation
    setSuccessMsg('Profil Anda berhasil diperbarui di sistem server WastEye.');
    pushAuditLog('Edit Profil Akun', 'System', `Memperbarui detail profil akun: ${fullName} (${email})`);
    
    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');
    setPassSuccess('');

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPassError('Harap isi semua field ganti kata sandi.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPassError('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }

    if (newPassword.length < 6) {
      setPassError('Kata sandi baru minimal harus terdiri dari 6 karakter.');
      return;
    }

    // Success simulation
    setPassSuccess('Kata sandi berhasil diperbarui secara aman.');
    pushAuditLog('Ubah Sandi Akun', 'System', `Mengubah kata sandi otentikasi akun untuk ${fullName}`);
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');

    setTimeout(() => {
      setPassSuccess('');
    }, 4000);
  };

  const handleAvatarChangePreset = (url: string) => {
    setAvatarUrl(url);
    pushAuditLog('Ubah Foto Profil', 'System', `Mengubah avatar profil visual untuk akun ${fullName}`);
  };

  const triggerMockUpload = () => {
    const randomPreset = avatarPresets[Math.floor(Math.random() * avatarPresets.length)];
    setAvatarUrl(randomPreset);
    pushAuditLog('Upload Foto Profil', 'System', `Simulasi upload foto profil kustom melalui berkas lokal`);
    alert('Simulasi: Foto profil kustom berhasil diunggah!');
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-800" id="profile-settings-page">
      
      {/* HEADER PAGE SECTION */}
      <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-xs">
        <span className="text-primary font-bold font-mono text-[10px] uppercase tracking-wider bg-green-50 px-2.5 py-1 rounded-md border border-green-100">
          Kelola Akun Personel
        </span>
        <h2 className="text-xl md:text-2xl font-display font-extrabold text-slate-900 tracking-tight mt-2.5">
          Profil & Pengaturan Akun
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Atur informasi personal, verifikasi hak akses biometrik, ganti kata sandi, dan lihat tingkat otorisasi operasional Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* COLUMN 1: PHOTO & SYSTEM METADATA */}
        <div className="space-y-6">
          
          {/* PHOTO CARD */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm text-center space-y-4">
            <h3 className="font-display font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-gray-100 pb-2 text-left">
              Foto Profil Anda
            </h3>
            
            {/* Avatar display with overlay camera badge */}
            <div className="relative w-28 h-28 mx-auto group">
              <img 
                src={avatarUrl} 
                alt="Profile Avatar" 
                className="w-28 h-28 rounded-2xl object-cover border-2 border-primary shadow-md"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={triggerMockUpload}
                className="absolute -bottom-1 -right-1 bg-primary text-white p-2 rounded-xl hover:bg-primary-hover shadow-lg cursor-pointer transition-all hover:scale-105"
                title="Unggah Foto Kustom"
              >
                <Camera size={14} />
              </button>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 text-sm">{fullName}</h4>
              <p className="text-[11px] text-primary font-bold bg-green-50 px-2 py-0.5 rounded-lg inline-block mt-1">
                {currentRole}
              </p>
            </div>

            {/* PRESET CHANGER */}
            <div className="space-y-1.5 pt-2 text-left">
              <span className="text-[10px] font-bold text-slate-500 block">Pilih Preset Cepat:</span>
              <div className="flex justify-center gap-1.5">
                {avatarPresets.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAvatarChangePreset(preset)}
                    className={`w-8 h-8 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      avatarUrl === preset ? 'border-primary scale-105' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img src={preset} alt="preset" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ACCOUNT SECURITY INFO */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-gray-100 pb-2">
              Informasi Hak Akses
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-gray-100">
                <Shield size={16} className="text-primary shrink-0" />
                <div>
                  <span className="font-bold text-slate-800 block text-[11px]">Enkripsi Keamanan</span>
                  <span className="text-[10px] text-slate-500">Kredensial SHA-256 TLS Terenkripsi</span>
                </div>
              </div>

              <div className="space-y-2 pt-1 font-medium text-slate-600">
                <div className="flex justify-between border-b border-gray-100 pb-1">
                  <span>ID Akun:</span>
                  <strong className="text-slate-900 font-mono text-[11px]">WST-0029-2026</strong>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-1">
                  <span>Unit Penempatan:</span>
                  <strong className="text-slate-900 font-mono text-[11px]">DLH Kota Bandung</strong>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-1">
                  <span>Server Node:</span>
                  <strong className="text-primary font-mono text-[11px]">ID-BNDG-CENTRAL-01</strong>
                </div>
                <div className="flex justify-between">
                  <span>Status Sertifikasi:</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1 text-[10px]">
                    <Award size={12} /> Live Verified
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* COLUMN 2 & 3: FORM DETAILS & GANTI PASSWORD */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* SUCCESS BANNER */}
          {successMsg && (
            <div className="flex gap-2.5 p-4 rounded-2xl bg-green-50 border border-green-200 text-xs text-green-800 animate-fade-in">
              <CheckCircle2 size={18} className="shrink-0 text-primary" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* EDIT PROFILE DETAILS */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="font-display font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-gray-100 pb-2 mb-4">
              Edit Detail Profil
            </h3>

            <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 block">Nama Lengkap Anda *</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 text-slate-400" size={15} />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs font-medium focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary bg-white text-slate-900"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 block">Alamat Email Dinas *</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 text-slate-400" size={15} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs font-medium focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary bg-white text-slate-900"
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 block">Nomor Telepon Seluler *</label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-3.5 text-slate-400" size={15} />
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs font-medium focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary bg-white text-slate-900"
                  />
                </div>
              </div>

              {/* Title / Jabatan */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600 block">Jabatan / Level Otoritas *</label>
                <div className="relative">
                  <Shield className="absolute left-3.5 top-3.5 text-slate-400" size={15} />
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs font-medium focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary bg-white text-slate-900"
                  />
                </div>
              </div>

              <div className="md:col-span-2 pt-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5 hover:-translate-y-0.5"
                >
                  <CheckCircle2 size={14} />
                  Simpan Perubahan Profil
                </button>
              </div>
            </form>
          </div>

          {/* CHANGE PASSWORD */}
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="font-display font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-gray-100 pb-2 mb-4">
              Ganti Password Keamanan
            </h3>

            {passError && (
              <div className="flex gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 mb-4 animate-fade-in">
                <AlertCircle size={15} className="shrink-0 text-danger" />
                <span>{passError}</span>
              </div>
            )}

            {passSuccess && (
              <div className="flex gap-2 p-3 rounded-xl bg-green-50 border border-green-200 text-xs text-green-700 mb-4 animate-fade-in">
                <CheckCircle2 size={15} className="shrink-0 text-primary" />
                <span>{passSuccess}</span>
              </div>
            )}

            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Old Password */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600 block">Sandi Saat Ini *</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3.5 text-slate-400" size={15} />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs font-medium focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary bg-white text-slate-900"
                    />
                  </div>
                </div>

                {/* New Password */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600 block">Sandi Baru *</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3.5 text-slate-400" size={15} />
                    <input
                      type="password"
                      required
                      placeholder="Minimal 6 karakter"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs font-medium focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary bg-white text-slate-900"
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600 block">Ulangi Sandi Baru *</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3.5 text-slate-400" size={15} />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-xs font-medium focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary bg-white text-slate-900"
                    />
                  </div>
                </div>

              </div>

              <div className="pt-2 flex justify-between items-center">
                <span className="text-[10px] text-slate-400 leading-normal max-w-md">
                  Harap jaga kerahasiaan sandi dinas Anda. Disarankan untuk memperbarui kata sandi secara berkala setiap 90 hari.
                </span>
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  <Lock size={13} />
                  Perbarui Kata Sandi
                </button>
              </div>
            </form>
          </div>

          {/* DANGER AREA (LOGOUT) */}
          <div className="bg-red-50/50 p-6 rounded-3xl border border-red-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h4 className="font-bold text-red-900 text-sm">Keluar dari Sesi Portal</h4>
              <p className="text-xs text-red-700/80 mt-1">
                Keluarkan akun Anda secara aman dari perangkat ini. Sesi Anda akan berakhir secara instan.
              </p>
            </div>
            <button
              onClick={onLogout}
              className="bg-danger hover:bg-red-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5 hover:scale-102"
            >
              <LogOut size={14} />
              Keluar Sistem
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
