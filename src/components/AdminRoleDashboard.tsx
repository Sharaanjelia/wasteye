import React, { useState, useMemo, useEffect } from 'react';
import { 
  Database, Users, Settings, Activity, PlusCircle, Trash, Edit, 
  MapPin, Video, Lock, Shield, Eye, ShieldAlert, RefreshCw, Layers, 
  DatabaseBackup, FileText, Check, X, Search, AlertTriangle, CheckCircle2
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { TPS, NotificationItem } from '../types';
import SystemArchitectureDocumentation from './SystemArchitectureDocumentation';

interface AdminRoleDashboardProps {
  tpsList: TPS[];
  setTpsList: React.Dispatch<React.SetStateAction<TPS[]>>;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  adminEmail: string;
  onLogout: () => void;
  pushAuditLog: (action: string, category: 'CRUD' | 'Kamera' | 'Settings' | 'Auth' | 'System', details: string) => void;
  auditLogs: any[];
  users: any[];
  setUsers: React.Dispatch<React.SetStateAction<any[]>>;
  cameras: any[];
  setCameras: React.Dispatch<React.SetStateAction<any[]>>;
  activeSidebarTab?: string;
}

export default function AdminRoleDashboard({
  tpsList,
  setTpsList,
  notifications,
  setNotifications,
  adminEmail,
  pushAuditLog,
  auditLogs,
  users,
  setUsers,
  cameras,
  setCameras,
  activeSidebarTab
}: AdminRoleDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'tps' | 'users' | 'cctv' | 'audit' | 'settings'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Sync with global sidebar changes
  useEffect(() => {
    if (activeSidebarTab) {
      if (activeSidebarTab === 'dashboard') {
        setActiveTab('overview');
      } else if (['tps', 'users', 'cctv', 'audit', 'settings'].includes(activeSidebarTab)) {
        setActiveTab(activeSidebarTab as any);
      } else if (activeSidebarTab === 'monitoring') {
        setActiveTab('tps');
      }
    }
  }, [activeSidebarTab]);

  // Local state for modals/forms
  const [isAddTpsOpen, setIsAddTpsOpen] = useState(false);
  const [newTpsName, setNewTpsName] = useState('');
  const [newTpsDistrict, setNewTpsDistrict] = useState('Coblong');
  const [newTpsCapacity, setNewTpsCapacity] = useState(6000);
  const [newTpsAddress, setNewTpsAddress] = useState('');

  const [newUserOpen, setNewUserOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<'Supervisor' | 'Operator'>('Operator');
  const [newUserRegion, setNewUserRegion] = useState('Bandung Tengah');

  const [isAddCamModalOpen, setIsAddCamModalOpen] = useState(false);
  const [newCamName, setNewCamName] = useState('');
  const [newCamIp, setNewCamIp] = useState('192.168.12.');
  const [newCamTpsId, setNewCamTpsId] = useState(tpsList[0]?.id || '');

  // System Settings State
  const [volThreshold, setVolThreshold] = useState(85);
  const [refreshInterval, setRefreshInterval] = useState(60);
  const [timezone, setTimezone] = useState('Asia/Jakarta (WIB)');
  const [notifVolumeCritical, setNotifVolumeCritical] = useState(true);

  // Toast Feedback State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Custom Destructive Confirmation Modal State
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmText?: string;
    onConfirm: () => void;
    variant?: 'danger' | 'warning';
  } | null>(null);

  // Table Filters
  const [tpsDistrictFilter, setTpsDistrictFilter] = useState('Semua');
  const [userRoleFilter, setUserRoleFilter] = useState('Semua');

  const filteredTps = useMemo(() => {
    return tpsList.filter(t => {
      const matchSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.address.toLowerCase().includes(searchQuery.toLowerCase());
      const matchDistrict = tpsDistrictFilter === 'Semua' || t.district === tpsDistrictFilter;
      return matchSearch && matchDistrict;
    });
  }, [tpsList, searchQuery, tpsDistrictFilter]);

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          u.role.toLowerCase().includes(searchQuery.toLowerCase());
      const matchRole = userRoleFilter === 'Semua' || u.role === userRoleFilter;
      return matchSearch && matchRole;
    });
  }, [users, searchQuery, userRoleFilter]);

  // Handlers
  const handleCreateTps = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTpsName || !newTpsAddress) return;

    const newTpsId = `tps-custom-${Date.now()}`;
    const newTPS: TPS = {
      id: newTpsId,
      name: `TPS ${newTpsName}`,
      district: newTpsDistrict,
      volume: 15,
      status: 'Normal',
      lastUpdate: 'Baru saja di-set',
      address: newTpsAddress,
      cctvOnline: true,
      cctvStatus: 'Streaming HD Active',
      cctvFps: 30,
      latitude: -6.9140 + (Math.random() - 0.5) * 0.04,
      longitude: 107.6100 + (Math.random() - 0.5) * 0.04,
      capacityKg: Number(newTpsCapacity),
      currentWeightKg: Math.round(Number(newTpsCapacity) * 0.15),
      historicalVolume: [
        { time: '08:00', volume: 10 },
        { time: '12:00', volume: 15 },
        { time: '16:00', volume: 15 }
      ],
      activeAlerts: []
    };

    setTpsList(prev => [...prev, newTPS]);
    
    // Auto-create linked camera
    const newCamId = `cam-${Date.now()}`;
    setCameras(prev => [
      ...prev,
      { id: newCamId, tpsId: newTpsId, name: `PTZ Cam ${newTPS.name}`, ipAddress: `192.168.12.${Math.floor(Math.random() * 200) + 100}`, online: true, fps: 30 }
    ]);

    pushAuditLog('Tambah TPS & CCTV Baru', 'CRUD', `Mendaftarkan ${newTPS.name} di Kecamatan ${newTPS.district}`);
    setIsAddTpsOpen(false);
    setNewTpsName('');
    setNewTpsAddress('');
    showToast(`Sukses: ${newTPS.name} berhasil dibuat dengan sensor IoT terintegrasi.`, 'success');
  };

  const handleDeleteTps = (id: string) => {
    const tpsToDelete = tpsList.find(t => t.id === id);
    if (!tpsToDelete) return;

    setConfirmModal({
      isOpen: true,
      title: `Hapus Data ${tpsToDelete.name}?`,
      message: `Tindakan ini permanen. Semua data riwayat telemetri volume sampah, satelit IoT ultrasonik, dan kamera PTZ terhubung akan terhapus dari sistem.`,
      confirmText: 'Ya, Hapus Permanen',
      variant: 'danger',
      onConfirm: () => {
        setTpsList(prev => prev.filter(t => t.id !== id));
        setCameras(prev => prev.filter(c => c.tpsId !== id));
        pushAuditLog('Hapus TPS', 'CRUD', `Menghapus permanent TPS ${tpsToDelete.name} beserta sensor ultrasonik terhubung.`);
        setConfirmModal(null);
        showToast(`TPS ${tpsToDelete.name} berhasil dihapus permanen.`, 'success');
      }
    });
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;

    const newUser = {
      id: `usr-custom-${Date.now()}`,
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      status: 'Aktif' as const,
      region: newUserRegion
    };

    setUsers(prev => [...prev, newUser]);
    pushAuditLog('Daftarkan User Baru', 'System', `Membuat akun ${newUser.role} baru: ${newUser.name} (${newUser.email})`);
    setNewUserOpen(false);
    setNewUserName('');
    setNewUserEmail('');
    showToast(`Akun baru untuk ${newUser.name} (${newUser.role}) berhasil ditambahkan.`, 'success');
  };

  const handleCreateCamera = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCamName) return;

    const newCam = {
      id: `cam-${Date.now()}`,
      tpsId: newCamTpsId,
      name: newCamName,
      ipAddress: newCamIp,
      online: true,
      fps: 30
    };
    setCameras(prev => [...prev, newCam]);
    pushAuditLog('Registrasi CCTV', 'Kamera', `Menghubungkan kamera baru "${newCam.name}" ke TPS ID: ${newCamTpsId}`);
    setIsAddCamModalOpen(false);
    setNewCamName('');
    setNewCamIp('192.168.12.');
    showToast(`Kamera "${newCam.name}" berhasil dihubungkan ke TPS.`, 'success');
  };

  const toggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
        pushAuditLog('Ubah Status Akun', 'System', `Mengubah status user ${u.name} menjadi ${nextStatus}`);
        showToast(`Status user ${u.name} diubah menjadi ${nextStatus}.`, 'info');
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  const triggerDbBackup = () => {
    showToast('Memulai pencadangan basis data relasional MOPS...', 'info');
    setTimeout(() => {
      showToast('Backup sukses! File "MOPS_backup_juli_2026.sql" disimpan dalam storage server.', 'success');
      pushAuditLog('Backup Database Manual', 'Settings', 'Eksekusi pencadangan seluruh tabel database relasional');
    }, 1200);
  };

  return (
    <div className="space-y-6 text-slate-800">
      
      {/* HEADER BANNER (WHITE THEME) */}
      <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-primary font-bold font-mono text-[10px] uppercase tracking-wider bg-green-50 border border-green-100 px-2.5 py-1 rounded-md">
            LEVEL AKSES: SUPER ADMIN
          </span>
          <h2 className="text-xl md:text-2xl font-display font-extrabold text-slate-900 tracking-tight mt-2.5">
            Portal Control & Master Data
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Kelola infrastruktur hardware sensor IoT, master data wilayah, kamera CCTV, otentikasi akun, serta system settings.
          </p>
        </div>

        <div className="flex gap-2">
          {activeTab === 'tps' && (
            <button
              onClick={() => setIsAddTpsOpen(true)}
              className="bg-primary hover:bg-primary-hover text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
            >
              <PlusCircle size={14} />
              Tambah TPS Baru
            </button>
          )}
          {activeTab === 'users' && (
            <button
              onClick={() => setNewUserOpen(true)}
              className="bg-primary hover:bg-primary-hover text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
            >
              <PlusCircle size={14} />
              Daftarkan Pegawai
            </button>
          )}
          {activeTab === 'cctv' && (
            <button
              onClick={() => setIsAddCamModalOpen(true)}
              className="bg-primary hover:bg-primary-hover text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
            >
              <PlusCircle size={14} />
              Hubungkan Kamera CCTV
            </button>
          )}
        </div>
      </div>


      {/* TAB CONTENT 1: OVERVIEW STATISTICS */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fade-in">
          {/* STATS KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">TOTAL HARDWARE TPS</span>
                <strong className="text-2xl font-extrabold text-slate-900">{tpsList.length}</strong>
              </div>
              <div className="p-3 bg-green-50 text-primary rounded-xl border border-green-100">
                <MapPin size={20} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">USER TERDAPTAR</span>
                <strong className="text-2xl font-extrabold text-slate-900">{users.length}</strong>
              </div>
              <div className="p-3 bg-blue-50 text-secondary rounded-xl border border-blue-100">
                <Users size={20} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">CCTV INTEGRATED</span>
                <strong className="text-2xl font-extrabold text-slate-900">{cameras.length}</strong>
              </div>
              <div className="p-3 bg-green-50 text-primary rounded-xl border border-green-100">
                <Video size={20} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">SECURITY LOGS COUNT</span>
                <strong className="text-2xl font-extrabold text-slate-900">{auditLogs.length}</strong>
              </div>
              <div className="p-3 bg-orange-50 text-accent rounded-xl border border-orange-100">
                <Layers size={20} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Sensor volume chart */}
            <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block font-mono">
                Sinyal Saturation Volume TPS (%) Terdeteksi Sistem IoT
              </span>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={tpsList.map(t => ({ name: t.name.replace('TPS ', ''), Volume: t.volume }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#64748b' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#64748b' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '12px' }} />
                    <Bar dataKey="Volume" fill="#2E7D32" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right: DB System details */}
            <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4 text-xs">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block font-mono border-b border-gray-100 pb-2">
                Sistem Status & Kesehatan Database
              </span>
              <div className="space-y-3">
                <div className="flex justify-between font-mono">
                  <span className="text-slate-500">Database Engine:</span>
                  <strong className="text-slate-900">PostgreSQL (Cloud SQL)</strong>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-slate-500">Status Replikasi:</span>
                  <strong className="text-emerald-600">✓ Synchronized</strong>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-slate-500">Uptime Satelit IoT:</span>
                  <strong className="text-slate-900">99.98%</strong>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-slate-500">Penyimpanan Terpakai:</span>
                  <strong className="text-slate-900">12.4 GB / 100 GB</strong>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-slate-500">API Gateway:</span>
                  <span className="text-emerald-600 font-bold bg-green-50 px-2 py-0.5 border border-green-100 rounded text-[10px]">Active</span>
                </div>
              </div>

              <button
                onClick={triggerDbBackup}
                className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 p-2.5 rounded-xl font-bold border border-gray-200 text-center cursor-pointer transition-all flex items-center justify-center gap-1.5"
              >
                <DatabaseBackup size={14} className="text-amber-500 animate-pulse" />
                Backup Database (.SQL)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: MASTER TPS */}
      {activeTab === 'tps' && (
        <div className="space-y-5 animate-fade-in">
          <div className="table-card p-7">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-6">
              <div>
                <h3 className="text-base font-display font-bold text-slate-900 tracking-tight">
                  Kelola TPS
                </h3>
                <p className="text-[13px] text-slate-400 mt-1">
                  Daftar seluruh tempat penampungan sementara ({tpsList.length} titik terdaftar)
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
                {/* District Filter Dropdown */}
                <select
                  value={tpsDistrictFilter}
                  onChange={(e) => setTpsDistrictFilter(e.target.value)}
                  className="px-3.5 py-3 rounded-xl bg-slate-50/80 border border-gray-200 text-[13px] text-slate-700 font-semibold focus:outline-hidden focus:bg-white"
                >
                  <option value="Semua">Semua Kecamatan</option>
                  <option value="Coblong">Coblong</option>
                  <option value="Gedebage">Gedebage</option>
                  <option value="Cibeunying Kidul">Cibeunying Kidul</option>
                  <option value="Cicendo">Cicendo</option>
                  <option value="Sukasari">Sukasari</option>
                </select>

                <div className="relative w-full sm:w-72">
                  <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Cari TPS atau alamat..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-modern w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50/80 border border-gray-200 text-[13px] text-slate-800 placeholder-slate-400 focus:outline-hidden focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="admin-table-wrapper overflow-x-auto">
              <table className="admin-table w-full text-left text-slate-600">
                <thead>
                  <tr>
                    <th>Nama TPS</th>
                    <th>Kecamatan</th>
                    <th>Kapasitas</th>
                    <th>Volume Saat Ini</th>
                    <th>Alamat Lengkap</th>
                    <th className="text-right">Opsi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTps.map(t => (
                    <tr key={t.id}>
                      <td>
                        <span className="font-semibold text-slate-900 text-[13px]">{t.name}</span>
                      </td>
                      <td>
                        <span className="text-slate-600 text-[13px]">{t.district}</span>
                      </td>
                      <td>
                        <span className="text-slate-600 text-[13px]">{t.capacityKg.toLocaleString('id-ID')} Kg</span>
                      </td>
                      <td>
                        <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-[11px] font-semibold ${
                          t.status === 'Penuh' ? 'bg-red-50 text-red-700 border border-red-200 badge-shadow-status' :
                          t.status === 'Hampir Penuh' ? 'bg-orange-50 text-orange-700 border border-orange-200 badge-shadow-status' :
                          'bg-emerald-50 text-emerald-700 border border-emerald-200 badge-shadow-status'
                        }`}>
                          {t.volume}% ({t.status})
                        </span>
                      </td>
                      <td>
                        <span className="text-slate-500 text-[13px] truncate block max-w-xs">{t.address}</span>
                      </td>
                      <td className="text-right">
                        <button
                          onClick={() => handleDeleteTps(t.id)}
                          className="action-btn bg-red-50 hover:bg-red-100 text-red-600 p-2.5 rounded-xl border border-red-200 cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <Trash size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            <div className="mt-5 pt-4 border-t border-gray-100 flex justify-between items-center">
              <p className="text-[12px] text-slate-400">
                Menampilkan {filteredTps.length} dari {tpsList.length} TPS
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: MASTER OPERATORS / USERS */}
      {activeTab === 'users' && (
        <div className="space-y-5 animate-fade-in">
          <div className="table-card p-7">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-6">
              <div>
                <h3 className="text-base font-display font-bold text-slate-900 tracking-tight">
                  Kelola Pengguna
                </h3>
                <p className="text-[13px] text-slate-400 mt-1">
                  Daftar keanggotaan operator & supervisor ({users.length} pengguna terdaftar)
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
                {/* Role Filter Dropdown */}
                <select
                  value={userRoleFilter}
                  onChange={(e) => setUserRoleFilter(e.target.value)}
                  className="px-3.5 py-3 rounded-xl bg-slate-50/80 border border-gray-200 text-[13px] text-slate-700 font-semibold focus:outline-hidden focus:bg-white"
                >
                  <option value="Semua">Semua Level Akses</option>
                  <option value="Super Admin">Super Admin</option>
                  <option value="Supervisor">Supervisor</option>
                  <option value="Operator">Operator</option>
                </select>

                <div className="relative w-full sm:w-72">
                  <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Cari nama atau email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-modern w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50/80 border border-gray-200 text-[13px] text-slate-800 placeholder-slate-400 focus:outline-hidden focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="admin-table-wrapper overflow-x-auto">
              <table className="admin-table w-full text-left text-slate-600">
                <thead>
                  <tr>
                    <th>Nama Lengkap</th>
                    <th>Email Sistem</th>
                    <th>Level Akses</th>
                    <th>Wilayah Kerja</th>
                    <th>Status</th>
                    <th className="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u.id}>
                      <td>
                        <span className="font-semibold text-slate-900 text-[13px]">{u.name}</span>
                      </td>
                      <td>
                        <span className="text-slate-400 text-[13px]">{u.email}</span>
                      </td>
                      <td>
                        <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-[11px] font-semibold ${
                          u.role === 'Super Admin' 
                            ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 badge-shadow-purple' 
                            : u.role === 'Supervisor' 
                            ? 'bg-orange-50 text-orange-700 border border-orange-200 badge-shadow-orange' 
                            : 'bg-emerald-50 text-emerald-700 border border-emerald-200 badge-shadow-green'
                        }`}>
                          {u.role === 'Super Admin' && <Shield size={12} className="mr-1.5" />}
                          {u.role === 'Supervisor' && <Eye size={12} className="mr-1.5" />}
                          {u.role === 'Operator' && <Users size={12} className="mr-1.5" />}
                          {u.role}
                        </span>
                      </td>
                      <td>
                        <span className="text-slate-600 text-[13px]">{u.region}</span>
                      </td>
                      <td>
                        {u.status === 'Aktif' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 badge-shadow-status">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Aktif
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-500 border border-slate-200 badge-shadow-status">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                            Nonaktif
                          </span>
                        )}
                      </td>
                      <td className="text-right">
                        {u.role !== 'Super Admin' && (
                          <button
                            onClick={() => toggleUserStatus(u.id)}
                            className={`action-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[12px] font-semibold cursor-pointer border ${
                              u.status === 'Aktif'
                                ? 'bg-red-50 hover:bg-red-100 text-red-600 border-red-200'
                                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                            }`}
                          >
                            {u.status === 'Aktif' ? (
                              <><X size={13} /> Nonaktifkan</>
                            ) : (
                              <><Check size={13} /> Aktifkan</>
                            )}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            <div className="mt-5 pt-4 border-t border-gray-100 flex justify-between items-center">
              <p className="text-[12px] text-slate-400">
                Menampilkan {filteredUsers.length} dari {users.length} pengguna
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: CCTV STATUS & INTERFACE */}
      {activeTab === 'cctv' && (
        <div className="space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cameras.map(cam => {
              const linkedTps = tpsList.find(t => t.id === cam.tpsId);
              return (
                <div key={cam.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-3">
                  <div className="relative h-40 rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center border border-gray-150 shadow-inner">
                    {cam.online ? (
                      <div className="absolute inset-0">
                        {/* Simulation background with dark nature elements */}
                        <img 
                          src={cam.tpsId === 'tps-1' ? 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=400' :
                               cam.tpsId === 'tps-2' ? 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&q=80&w=400' :
                               'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400'} 
                          alt="cctv feed" 
                          className="w-full h-full object-cover opacity-80"
                          referrerPolicy="no-referrer"
                        />
                        {/* Status overlays */}
                        <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded text-[9px] text-white font-mono flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                          LIVE
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/60 px-2 py-0.5 rounded text-[9px] text-slate-300 font-mono">
                          {cam.fps} FPS • 1080p HD
                        </div>
                      </div>
                    ) : (
                      <div className="text-center p-4">
                        <ShieldAlert className="mx-auto text-red-500 mb-1" size={24} />
                        <span className="text-[10px] text-slate-400 font-bold block uppercase">CAMERA OFFLINE</span>
                        <span className="text-[9px] text-slate-500 font-mono">No network response</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <strong className="text-slate-900 text-xs block truncate font-bold">{cam.name}</strong>
                    <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1 font-mono">
                      <span>IP: {cam.ipAddress}</span>
                      <span>TPS: {linkedTps ? linkedTps.name : 'Unknown'}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB CONTENT 5: SECURITY AUDIT LOG */}
      {activeTab === 'audit' && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <span className="text-xs font-bold font-mono text-slate-500 uppercase block border-b border-gray-150 pb-2">
              AUDIT LOG KEAMANAN & AKTIVITAS SISTEM MOPS (LIVE TRACKING)
            </span>

            <div className="space-y-2.5 max-h-96 overflow-y-auto">
              {auditLogs.map(log => (
                <div key={log.id} className="p-3 bg-slate-50 border border-gray-200 rounded-xl flex justify-between items-start text-xs font-mono">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        log.category === 'Auth' ? 'bg-blue-100 text-blue-700' :
                        log.category === 'CRUD' ? 'bg-green-100 text-primary' :
                        log.category === 'Kamera' ? 'bg-indigo-100 text-indigo-700' :
                        log.category === 'Settings' ? 'bg-orange-100 text-orange-700' :
                        'bg-slate-200 text-slate-700'
                      }`}>
                        {log.category}
                      </span>
                      <strong className="text-slate-900 font-bold text-[11px]">{log.action}</strong>
                    </div>
                    <p className="text-slate-500 text-[10px] font-medium leading-relaxed">{log.details}</p>
                    <span className="text-[10px] text-slate-400 font-semibold block">{log.user}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0 font-bold">{log.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 6: SYSTEM CONFIGURATION SETTINGS */}
      {activeTab === 'settings' && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <h3 className="font-display font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-gray-150 pb-2 mb-4">
              Konfigurasi Hardware & Satelit IoT MOPS
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 block">Ambang Batas Volume Kritis (%) *</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="range" 
                      min="60" 
                      max="95" 
                      value={volThreshold} 
                      onChange={(e) => setVolThreshold(Number(e.target.value))} 
                      className="flex-grow accent-primary" 
                    />
                    <strong className="text-sm font-bold text-slate-900 font-mono w-10 text-right">{volThreshold}%</strong>
                  </div>
                  <span className="text-[10px] text-slate-400 leading-normal block">
                    Menentukan tingkat volume di mana sensor satelit memicu alarm bahaya merah kepada koordinator wilayah.
                  </span>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 block">Siklus Deteksi Sensor IoT (detik) *</label>
                  <select 
                    value={refreshInterval} 
                    onChange={(e) => setRefreshInterval(Number(e.target.value))} 
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white text-slate-800"
                  >
                    <option value="15">Setiap 15 Detik (Agresif / Real-Time)</option>
                    <option value="30">Setiap 30 Detik</option>
                    <option value="60">Setiap 60 Detik (Direkomendasikan)</option>
                    <option value="300">Setiap 5 Menit (Hemat Energi)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 block">Wilayah Waktu Server *</label>
                  <input 
                    type="text" 
                    readOnly 
                    value={timezone} 
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs bg-slate-50 text-slate-500 font-semibold" 
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-600 block">Notifikasi Pemberitahuan</label>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="crit-notif"
                      checked={notifVolumeCritical}
                      onChange={(e) => setNotifVolumeCritical(e.target.checked)}
                      className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                    />
                    <label htmlFor="crit-notif" className="ml-2.5 text-xs text-slate-600 font-semibold select-none cursor-pointer">
                      Kirim push notifikasi otomatis saat volume kritis tercapai
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-150 flex justify-end">
              <button
                onClick={() => {
                  pushAuditLog('Perbarui Setelan IoT', 'Settings', `Mengubah threshold kritis ke ${volThreshold}% dan interval polling ke ${refreshInterval}s.`);
                  alert('Setelan satelit hardware dan sensor ultrasonik berhasil disinkronkan ke cloud.');
                }}
                className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Check size={14} />
                Terapkan Konfigurasi Satelit
              </button>
            </div>
          </div>
        </div>
      )}



      {/* MODAL 1: ADD TPS */}
      {isAddTpsOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-gray-100 text-slate-700">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2.5">
              <h3 className="font-display font-extrabold text-slate-900 text-base flex items-center gap-2">
                <MapPin size={18} className="text-primary" />
                Registrasi & Integrasi TPS Baru
              </h3>
              <button onClick={() => setIsAddTpsOpen(false)} className="text-slate-400 hover:text-slate-950 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateTps} className="space-y-3.5 text-xs font-semibold">
              <div className="space-y-1">
                <label className="text-slate-600">Nama TPS (tanpa kata 'TPS') *</label>
                <input
                  type="text"
                  required
                  placeholder="Pasirkoja Kidul"
                  value={newTpsName}
                  onChange={(e) => setNewTpsName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary bg-white text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-600">Kecamatan *</label>
                  <select
                    value={newTpsDistrict}
                    onChange={(e) => setNewTpsDistrict(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-slate-900"
                  >
                    <option>Coblong</option>
                    <option>Gedebage</option>
                    <option>Cibeunying Kidul</option>
                    <option>Cicendo</option>
                    <option>Sukasari</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-600">Kapasitas Maksimal (Kg) *</label>
                  <input
                    type="number"
                    required
                    value={newTpsCapacity}
                    onChange={(e) => setNewTpsCapacity(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-600">Alamat Fisik Lengkap *</label>
                <input
                  type="text"
                  required
                  placeholder="Jl. Raya Pasirkoja No. 12, Kel. Sukahaji"
                  value={newTpsAddress}
                  onChange={(e) => setNewTpsAddress(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-slate-900"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-2.5 rounded-xl cursor-pointer shadow-md shadow-primary/10 transition-colors"
              >
                Daftarkan & Pasang Sensor Ultrasonik
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: ADD USER */}
      {newUserOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-gray-100 text-slate-700">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2.5">
              <h3 className="font-display font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Users size={18} className="text-primary" />
                Daftarkan Pegawai DLH Baru
              </h3>
              <button onClick={() => setNewUserOpen(false)} className="text-slate-400 hover:text-slate-950 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-3 text-xs font-semibold">
              <div className="space-y-1">
                <label className="text-slate-600">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  placeholder="Asep Supriatna"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-600">Email Dinas Aktif *</label>
                <input
                  type="email"
                  required
                  placeholder="asep.operator@dlh.bandung.go.id"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-600">Level Akses (Role) *</label>
                  <select
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-slate-900"
                  >
                    <option value="Operator">Operator Lapangan</option>
                    <option value="Supervisor">Supervisor Wilayah</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-600">Wilayah Kerja *</label>
                  <select
                    value={newUserRegion}
                    onChange={(e) => setNewUserRegion(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-slate-900"
                  >
                    <option value="Bandung Tengah">Bandung Tengah</option>
                    <option value="Bandung Utara">Bandung Utara</option>
                    <option value="Bandung Selatan">Bandung Selatan</option>
                    <option value="Bandung Timur">Bandung Timur</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-2.5 rounded-xl cursor-pointer shadow-md shadow-primary/10 transition-colors"
              >
                Daftarkan User & Terbitkan Sandi
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: ADD CAMERA */}
      {isAddCamModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-gray-100 text-slate-700">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2.5">
              <h3 className="font-display font-extrabold text-slate-900 text-base flex items-center gap-2">
                <Video size={18} className="text-primary" />
                Hubungkan Kamera Pengawas Baru
              </h3>
              <button onClick={() => setIsAddCamModalOpen(false)} className="text-slate-400 hover:text-slate-950 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateCamera} className="space-y-3 text-xs font-semibold">
              <div className="space-y-1">
                <label className="text-slate-600">Nama Penanda Kamera CCTV *</label>
                <input
                  type="text"
                  required
                  placeholder="Dome Cam Pasirkoja Corner 01"
                  value={newCamName}
                  onChange={(e) => setNewCamName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-600">IP Address Hardware *</label>
                  <input
                    type="text"
                    required
                    value={newCamIp}
                    onChange={(e) => setNewCamIp(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-slate-900"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-600">Hubungkan Ke TPS *</label>
                  <select
                    value={newCamTpsId}
                    onChange={(e) => setNewCamTpsId(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white text-slate-900"
                  >
                    {tpsList.map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-2.5 rounded-xl cursor-pointer shadow-md shadow-primary/10 transition-colors"
              >
                Sinkronisasikan Kamera CCTV
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FLOATING TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 animate-bounce duration-300">
          <div className={`px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border text-sm font-bold ${
            toast.type === 'success' 
              ? 'bg-emerald-600 text-white border-emerald-500' 
              : toast.type === 'error' 
              ? 'bg-red-600 text-white border-red-500' 
              : 'bg-slate-900 text-white border-slate-700'
          }`}>
            <CheckCircle2 size={18} className="shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* SAFETY CONFIRMATION MODAL (REPLACES NATIVE BROWSER CONFIRM) */}
      {confirmModal && confirmModal.isOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl border border-gray-200 space-y-4 text-slate-800">
            <div className="flex items-center gap-3">
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                confirmModal.variant === 'danger' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
              }`}>
                {confirmModal.variant === 'danger' ? <Trash size={22} /> : <AlertTriangle size={22} />}
              </div>
              <div>
                <h3 className="font-display font-extrabold text-slate-900 text-base">
                  {confirmModal.title}
                </h3>
                <span className="text-[11px] font-mono text-red-500 font-bold uppercase block tracking-wider">
                  Konfirmasi Tindakan Keamanan
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-gray-150">
              {confirmModal.message}
            </p>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="flex-1 py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer transition-colors"
              >
                Batalkan
              </button>
              <button
                type="button"
                onClick={confirmModal.onConfirm}
                className={`flex-1 py-2.5 px-4 text-white font-bold rounded-xl text-xs cursor-pointer shadow-md transition-all ${
                  confirmModal.variant === 'danger' 
                    ? 'bg-red-600 hover:bg-red-700 shadow-red-600/20' 
                    : 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/20'
                }`}
              >
                {confirmModal.confirmText || 'Konfirmasi'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
