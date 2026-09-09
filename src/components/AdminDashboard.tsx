import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, LogOut, CheckCircle, RefreshCw, AlertTriangle, Shield, 
  Database, Settings, Activity, Clock, Users, Layers, Lock, Sparkles, Check,
  Search, Bell, User, ChevronDown, Eye, Video, MapPin, ClipboardList, UserCheck, CheckCircle2, Menu, X
} from 'lucide-react';
import { TPS, NotificationItem } from '../types';

// Import newly refactored modular dashboards
import AdminRoleDashboard from './AdminRoleDashboard';
import SupervisorRoleDashboard from './SupervisorRoleDashboard';
import OperatorRoleDashboard from './OperatorRoleDashboard';
import ProfileSettings from './ProfileSettings';

interface AdminDashboardProps {
  tpsList: TPS[];
  setTpsList: React.Dispatch<React.SetStateAction<TPS[]>>;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  adminEmail: string;
  adminRole: 'Super Admin' | 'Supervisor' | 'Operator';
  onLogout: () => void;
}

interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Supervisor' | 'Operator';
  status: 'Aktif' | 'Nonaktif';
  region: string;
}

interface AuditLogItem {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  category: 'CRUD' | 'Kamera' | 'Settings' | 'Auth' | 'System';
  details: string;
}

interface TaskItem {
  id: string;
  tpsId: string;
  tpsName: string;
  assignedTo: string;
  assignedToId: string;
  status: 'Menunggu' | 'Diterima' | 'Dalam Perjalanan' | 'Sedang Dikerjakan' | 'Selesai';
  priority: 'Tinggi' | 'Sedang' | 'Rendah';
  deadline: string;
  supervisorNotes: string;
  completedAt?: string;
  assignedAt: string;
  operatorNotes?: string;
  photoBefore?: string;
  photoAfter?: string;
  cleanedVolume?: number;
}

export default function AdminDashboard({ 
  tpsList, 
  setTpsList, 
  notifications, 
  setNotifications, 
  adminEmail, 
  adminRole: initialRole, 
  onLogout 
}: AdminDashboardProps) {
  
  // Simulated State Coordinators
  const [currentRole, setCurrentRole] = useState<'Super Admin' | 'Supervisor' | 'Operator'>(initialRole);
  
  // Track active menu item on the sidebar
  const [activeMenu, setActiveMenu] = useState<string>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [headerDropdownOpen, setHeaderDropdownOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Users database
  const [users, setUsers] = useState<UserAccount[]>([
    { id: 'usr-1', name: 'Dr. Hermawan Saputra', email: 'admin@dlh.bandung.go.id', role: 'Super Admin', status: 'Aktif', region: 'Seluruh Wilayah' },
    { id: 'usr-2', name: 'Rian Hidayat', email: 'supervisor@dlh.bandung.go.id', role: 'Supervisor', status: 'Aktif', region: 'Bandung Tengah' },
    { id: 'usr-3', name: 'Budi Setiawan', email: 'operator@dlh.bandung.go.id', role: 'Operator', status: 'Aktif', region: 'Bandung Utara' },
    { id: 'usr-4', name: 'Siti Aminah', email: 'siti.operator@dlh.bandung.go.id', role: 'Operator', status: 'Aktif', region: 'Bandung Selatan' },
    { id: 'usr-5', name: 'Agus Santoso', email: 'agus.operator@dlh.bandung.go.id', role: 'Operator', status: 'Nonaktif', region: 'Bandung Timur' }
  ]);

  // CCTV Database
  const [cameras, setCameras] = useState([
    { id: 'cam-1', tpsId: 'tps-1', name: 'Dome Cam Babakan Siliwangi 01', ipAddress: '192.168.12.51', online: true, fps: 30 },
    { id: 'cam-2', tpsId: 'tps-2', name: 'PTZ Gedebage South Wing', ipAddress: '192.168.12.52', online: true, fps: 28 },
    { id: 'cam-3', tpsId: 'tps-3', name: 'Bullet Cam Cicadas Mandiri', ipAddress: '192.168.12.53', online: true, fps: 29 },
    { id: 'cam-4', tpsId: 'tps-4', name: 'Dome Cam Pasir Kaliki Main', ipAddress: '192.168.12.54', online: true, fps: 30 },
    { id: 'cam-5', tpsId: 'tps-5', name: 'PTZ Cam Tamansari Hijau Corner', ipAddress: '192.168.12.55', online: false, fps: 0 },
    { id: 'cam-6', tpsId: 'tps-6', name: 'Bullet Cam Kopo Asri 02', ipAddress: '192.168.12.56', online: true, fps: 27 },
    { id: 'cam-7', tpsId: 'tps-7', name: 'Dome Cam Sarijadi Area 01', ipAddress: '192.168.12.57', online: true, fps: 30 },
    { id: 'cam-8', tpsId: 'tps-8', name: 'PTZ Cam Antapani 01', ipAddress: '192.168.12.58', online: true, fps: 29 },
  ]);

  // Central Operational Tasks Database
  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: 'task-initial-1',
      tpsId: 'tps-2',
      tpsName: 'TPS Gedebage',
      assignedTo: 'Budi Setiawan',
      assignedToId: 'wrk-1',
      status: 'Selesai',
      priority: 'Tinggi',
      deadline: '2 Jam',
      supervisorNotes: 'Volume meluap di area trotoar timur, harap angkut tuntas.',
      assignedAt: '08:15',
      completedAt: '09:30',
      photoBefore: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=400',
      photoAfter: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&q=80&w=400',
      operatorNotes: 'Volume berhasil dibersihkan total. Lokasi disapu bersih.',
      cleanedVolume: 10
    },
    {
      id: 'task-initial-2',
      tpsId: 'tps-3',
      tpsName: 'TPS Cicadas Mandiri',
      assignedTo: 'Siti Aminah',
      assignedToId: 'wrk-2',
      status: 'Sedang Dikerjakan',
      priority: 'Sedang',
      deadline: '4 Jam',
      supervisorNotes: 'Gunakan unit compactor baru. Laporkan residu sampah organik.',
      assignedAt: '09:00',
      completedAt: '',
      photoBefore: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=400',
      photoAfter: '',
      operatorNotes: ''
    }
  ]);

  // Attendance Presensi Database
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, any>>({
    'wrk-1': { checkedIn: true, checkInTime: '07:15', checkInGps: '-6.9142, 107.6102', checkInPhoto: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=200', checkedOut: false },
    'wrk-2': { checkedIn: true, checkInTime: '07:45', checkInGps: '-6.9189, 107.6231', checkInPhoto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200', checkedOut: false },
    'wrk-3': { checkedIn: false, checkedOut: false },
    'wrk-4': { checkedIn: false, checkedOut: false }
  });

  // Operators List
  const [fieldWorkers, setFieldWorkers] = useState([
    { id: 'wrk-1', name: 'Budi Setiawan', role: 'Sopir Truk Compactor', vehicle: 'Hino Compactor 6M3 (D-9811-A)', phone: '0812-3456-7890', status: 'Siap Bertugas' },
    { id: 'wrk-2', name: 'Siti Aminah', role: 'Petugas Pengangkut', vehicle: 'Dyna Dump Truck (D-8012-Y)', phone: '0812-8765-4321', status: 'Sedang Jalan' },
    { id: 'wrk-3', name: 'Rahmat Heriyadi', role: 'Driver Unit C2', vehicle: 'Isuzu Elf Compactor (D-9031-G)', phone: '0813-1122-3344', status: 'Siap Bertugas' },
    { id: 'wrk-4', name: 'Agus Santoso', role: 'Sopir Dump Bantuan', vehicle: 'Toyota Hilux Bak (D-8124-T)', phone: '0857-4433-2211', status: 'Istirahat' }
  ]);

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([
    { id: 'log-1', timestamp: '2026-07-20 18:30:15', user: 'admin@dlh.bandung.go.id', action: 'Update General Settings', category: 'Settings', details: 'Mengubah threshold batas volume kritis sistem ke 85%' },
    { id: 'log-2', timestamp: '2026-07-20 19:15:22', user: 'admin@dlh.bandung.go.id', action: 'Registrasi Kamera Baru', category: 'Kamera', details: 'Menghubungkan PTZ Cam Gedebage South Wing ke sistem streaming' },
    { id: 'log-3', timestamp: '2026-07-20 20:01:05', user: 'supervisor@dlh.bandung.go.id', action: 'Login Sukses', category: 'Auth', details: 'Koordinator wilayah Rian Hidayat login ke dashboard operasional' },
    { id: 'log-4', timestamp: '2026-07-20 20:05:40', user: 'supervisor@dlh.bandung.go.id', action: 'Kirim Perintah Kerja', category: 'System', details: 'Menugaskan Budi Setiawan untuk mengosongkan TPS Gedebage' }
  ]);

  // Sync menu tab to overview on role changes
  useEffect(() => {
    setActiveMenu('dashboard');
  }, [currentRole]);

  // Helper to append security & operational logs
  const pushAuditLog = (action: string, category: 'CRUD' | 'Kamera' | 'Settings' | 'Auth' | 'System', details: string) => {
    const newLog: AuditLogItem = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: adminEmail || 'system@dlh.bandung.go.id',
      action,
      category,
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Get active role details
  const getRoleTitle = () => {
    if (currentRole === 'Super Admin') return 'Super Admin';
    if (currentRole === 'Supervisor') return 'Supervisor Wilayah';
    return 'Operator Lapangan';
  };

  const getRoleName = () => {
    if (currentRole === 'Super Admin') return 'Dr. Hermawan Saputra';
    if (currentRole === 'Supervisor') return 'Rian Hidayat';
    return 'Budi Setiawan';
  };

  const getRoleAvatar = () => {
    if (currentRole === 'Super Admin') return 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200';
    if (currentRole === 'Supervisor') return 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200';
    return 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200';
  };

  // Dynamic menu items list for each role based on task guidelines
  const getSidebarMenuItems = () => {
    if (currentRole === 'Super Admin') {
      return [
        { id: 'dashboard', label: 'Dashboard Overview', icon: <Activity size={18} /> },
        { id: 'monitoring', label: 'Kelola TPS', icon: <MapPin size={18} /> },
        { id: 'users', label: 'Kelola Pengguna', icon: <Users size={18} /> },
        { id: 'cctv', label: 'Kamera CCTV', icon: <Video size={18} /> },
        { id: 'audit', label: 'Log Audit Sistem', icon: <Layers size={18} /> },
        { id: 'settings', label: 'Pengaturan Sistem', icon: <Settings size={18} /> },
        { id: 'profile', label: 'Profile Saya', icon: <User size={18} /> },
      ];
    } else if (currentRole === 'Supervisor') {
      return [
        { id: 'dashboard', label: 'Dashboard Ringkasan', icon: <Activity size={18} /> },
        { id: 'monitoring', label: 'Monitoring TPS', icon: <MapPin size={18} /> },
        { id: 'dispatch', label: 'Penugasan Operator', icon: <ClipboardList size={18} /> },
        { id: 'kendaraan', label: 'Monitoring Kendaraan', icon: <CheckCircle2 size={18} /> },
        { id: 'track', label: 'Lacak Petugas', icon: <UserCheck size={18} /> },
        { id: 'history', label: 'Riwayat Tugas', icon: <Layers size={18} /> },
        { id: 'profile', label: 'Profile Saya', icon: <User size={18} /> },
      ];
    } else {
      // Operator
      return [
        { id: 'dashboard', label: 'Dashboard Operator', icon: <Activity size={18} /> },
        { id: 'attendance', label: 'Presensi Portal', icon: <UserCheck size={18} /> },
        { id: 'tasks', label: 'Daftar Tugas Anda', icon: <ClipboardList size={18} /> },
        { id: 'history', label: 'Riwayat Kerja Selesai', icon: <Layers size={18} /> },
        { id: 'profile', label: 'Profile Saya', icon: <User size={18} /> },
      ];
    }
  };

  const handleMenuClick = (menuId: string) => {
    setActiveMenu(menuId);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row text-slate-800 font-sans" id="master-dashboard-layout">
      
      {/* MOBILE HEADER BAR */}
      <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center z-45 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-white font-black">
            M
          </div>
          <span className="font-display font-extrabold text-sm tracking-tight text-slate-900">MOPS Portal</span>
        </div>
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* SIDEBAR NAVIGATION PANEL (WHITE THEME) */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-gray-200 p-6 flex flex-col justify-between gap-6 z-40 transition-transform duration-300 md:translate-x-0 md:static md:h-screen shrink-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="space-y-6 overflow-y-auto max-h-[75vh]">
          {/* Brand logo container */}
          <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-black font-display shadow-lg shadow-primary/20">
              M
            </div>
            <div>
              <h1 className="text-sm font-extrabold font-display tracking-tight text-slate-900">MOPS Portal</h1>
              <span className="text-[10px] text-slate-500 font-semibold block mt-0.5 uppercase tracking-wider">DLH Kota Bandung</span>
            </div>
          </div>

          {/* Connected User Profile */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-gray-200/80 space-y-2">
            <div className="flex items-center gap-2.5">
              <img 
                src={getRoleAvatar()} 
                alt="User Profile" 
                className="w-10 h-10 rounded-xl object-cover border border-gray-200 shadow-xs"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <strong className="text-slate-900 text-xs block truncate font-bold">
                  {getRoleName()}
                </strong>
                <span className="text-[10px] text-primary block font-semibold mt-0.5">
                  {getRoleTitle()}
                </span>
              </div>
            </div>
          </div>

          {/* SIDEBAR MAIN MENU SECTION */}
          <nav className="space-y-1">
            <span className="text-[9px] uppercase font-bold text-slate-400 block tracking-wider mb-2 font-mono">
              Navigasi Menu
            </span>
            {getSidebarMenuItems().map((item) => (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-3 border ${
                  activeMenu === item.id
                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/10'
                    : 'bg-transparent border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* BOTTOM ROLE SIMULATOR HUB */}
        <div className="space-y-3.5 pt-4 border-t border-gray-200 shrink-0">
          <button
            onClick={onLogout}
            className="w-full bg-slate-50 hover:bg-red-50 text-slate-600 hover:text-red-600 text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer border border-gray-200"
          >
            <LogOut size={13} />
            Keluar Sistem
          </button>
        </div>
      </aside>

      {/* BACKGROUND SHADOW FOR MOBILE SIDEBAR */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
        />
      )}

      {/* MAIN VIEWPORT PORTAL */}
      <div className="flex-grow flex flex-col min-w-0 md:h-screen md:overflow-y-auto">
        
        {/* HEADER DASHBOARD (WHITE THEME) */}
        <header className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 z-20 shrink-0 shadow-xs">
          {/* Left search */}
          <div className="relative w-full sm:w-80">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={`Cari data ${currentRole === 'Super Admin' ? 'TPS, kamera, pengguna...' : currentRole === 'Supervisor' ? 'operator, TPS, tugas...' : 'tugas, riwayat kerja...'}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-modern w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-[13px] bg-slate-50/80 focus:outline-hidden focus:border-primary focus:ring-1 focus:ring-primary focus:bg-white text-slate-800 placeholder-slate-400"
            />
          </div>

          {/* Right widgets */}
          <div className="flex items-center gap-4 justify-between sm:justify-end w-full sm:w-auto">
            
            {/* ALERT NOTIFICATIONS DRUM */}
            <div className="relative">
              <button
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className="p-2.5 bg-slate-50 hover:bg-slate-100 border border-gray-200 rounded-xl text-slate-600 hover:text-slate-900 transition-colors cursor-pointer relative"
              >
                <Bell size={16} />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full ring-2 ring-white animate-pulse" />
                )}
              </button>

              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2.5 w-80 bg-white border border-gray-200 shadow-xl rounded-2xl p-4 z-50 text-xs animate-fade-in text-slate-700">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-2.5 mb-2.5">
                    <strong className="text-slate-900 font-bold">Pemberitahuan Sistem ({notifications.length})</strong>
                    <button 
                      onClick={() => {
                        setNotifications([]);
                        alert('Semua notifikasi berhasil dibersihkan.');
                      }} 
                      className="text-[10px] font-bold text-primary hover:underline cursor-pointer"
                    >
                      Bersihkan
                    </button>
                  </div>
                  
                  {notifications.length === 0 ? (
                    <div className="text-center py-6 text-slate-400">
                      Tidak ada pemberitahuan baru.
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {notifications.map((notif) => (
                        <div key={notif.id} className="p-2.5 bg-slate-50 border border-gray-100 rounded-xl hover:bg-slate-100 transition-colors">
                          <div className="flex justify-between font-bold text-slate-900 mb-0.5 text-[11px]">
                            <span>{notif.tpsName}</span>
                            <span className="text-red-600 font-mono text-[10px]">{notif.status}</span>
                          </div>
                          <p className="text-[10px] text-slate-500 leading-normal">{notif.message}</p>
                          <span className="text-[9px] text-slate-400 block mt-1 font-mono">{notif.timestamp}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* AVATAR & DROPDOWN ACCENTS */}
            <div className="relative">
              <button
                onClick={() => setHeaderDropdownOpen(!headerDropdownOpen)}
                className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-gray-200 rounded-xl px-3 py-1.5 transition-all cursor-pointer text-left"
              >
                <img 
                  src={getRoleAvatar()} 
                  alt="Avatar" 
                  className="w-7 h-7 rounded-lg object-cover border border-gray-200"
                  referrerPolicy="no-referrer"
                />
                <div className="hidden lg:block">
                  <p className="text-xs font-bold text-slate-900 leading-none">{getRoleName()}</p>
                  <span className="text-[9px] text-slate-500 font-semibold block mt-1">{getRoleTitle()}</span>
                </div>
                <ChevronDown size={14} className="text-slate-400" />
              </button>

              {headerDropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 shadow-xl rounded-2xl p-2 z-50 text-xs animate-fade-in text-slate-700">
                  <div className="px-3 py-2 border-b border-gray-100 mb-1">
                    <p className="font-bold text-slate-900">{getRoleName()}</p>
                    <p className="text-[10px] text-slate-400 truncate">{getRoleTitle()}</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveMenu('profile');
                      setHeaderDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-slate-50 rounded-xl transition-all font-bold flex items-center gap-2"
                  >
                    <User size={13} className="text-primary" />
                    Profil Akun
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setHeaderDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-red-50 text-red-600 rounded-xl transition-all font-bold flex items-center gap-2 mt-0.5"
                  >
                    <LogOut size={13} />
                    Logout
                  </button>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* CONTAINER AND WORKSPACE INNER SECTION */}
        <main className="flex-grow p-6 md:p-8 overflow-y-auto w-full max-w-7xl mx-auto">
          {activeMenu === 'profile' ? (
            <ProfileSettings 
              currentRole={currentRole} 
              userEmail={adminEmail} 
              onLogout={onLogout} 
              pushAuditLog={pushAuditLog} 
            />
          ) : (
            <>
              {currentRole === 'Super Admin' && (
                <AdminRoleDashboard 
                  tpsList={tpsList}
                  setTpsList={setTpsList}
                  notifications={notifications}
                  setNotifications={setNotifications}
                  adminEmail={adminEmail}
                  onLogout={onLogout}
                  pushAuditLog={pushAuditLog}
                  auditLogs={auditLogs}
                  users={users}
                  setUsers={setUsers}
                  cameras={cameras}
                  setCameras={setCameras}
                  activeSidebarTab={activeMenu}
                />
              )}

              {currentRole === 'Supervisor' && (
                <SupervisorRoleDashboard 
                  tpsList={tpsList}
                  setTpsList={setTpsList}
                  notifications={notifications}
                  setNotifications={setNotifications}
                  adminEmail={adminEmail}
                  onLogout={onLogout}
                  pushAuditLog={pushAuditLog}
                  tasks={tasks}
                  setTasks={setTasks}
                  fieldWorkers={fieldWorkers}
                  setFieldWorkers={setFieldWorkers}
                  attendanceRecords={attendanceRecords}
                  setAttendanceRecords={setAttendanceRecords}
                  activeSidebarTab={activeMenu}
                />
              )}

              {currentRole === 'Operator' && (
                <OperatorRoleDashboard 
                  tpsList={tpsList}
                  setTpsList={setTpsList}
                  notifications={notifications}
                  setNotifications={setNotifications}
                  adminEmail={adminEmail}
                  onLogout={onLogout}
                  pushAuditLog={pushAuditLog}
                  tasks={tasks}
                  setTasks={setTasks}
                  fieldWorkers={fieldWorkers}
                  setFieldWorkers={setFieldWorkers}
                  attendanceRecords={attendanceRecords}
                  setAttendanceRecords={setAttendanceRecords}
                  activeSidebarTab={activeMenu}
                />
              )}
            </>
          )}
        </main>
      </div>

    </div>
  );
}
