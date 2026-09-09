import React, { useState, useMemo, useEffect } from 'react';
import { 
  Activity, Video, MapPin, Bell, UserCheck, CheckCircle2, AlertTriangle, 
  Send, RefreshCw, Layers, Calendar, ClipboardList, CheckCircle, Clock, 
  Map, FileText, ChevronRight, Download, Users, Sliders, X, Sparkles,
  Truck, TrendingUp, LogIn, LogOut, ShieldAlert, BarChart2, Zap
} from 'lucide-react';
import { TPS, NotificationItem } from '../types';
import SystemArchitectureDocumentation from './SystemArchitectureDocumentation';

interface SupervisorRoleDashboardProps {
  tpsList: TPS[];
  setTpsList: React.Dispatch<React.SetStateAction<TPS[]>>;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  adminEmail: string;
  onLogout: () => void;
  pushAuditLog: (action: string, category: 'CRUD' | 'Kamera' | 'Settings' | 'Auth' | 'System', details: string) => void;
  tasks: any[];
  setTasks: React.Dispatch<React.SetStateAction<any[]>>;
  fieldWorkers: any[];
  setFieldWorkers: React.Dispatch<React.SetStateAction<any[]>>;
  attendanceRecords: Record<string, any>;
  setAttendanceRecords: React.Dispatch<React.SetStateAction<Record<string, any>>>;
  activeSidebarTab?: string;
}

export default function SupervisorRoleDashboard({
  tpsList,
  setTpsList,
  notifications,
  setNotifications,
  adminEmail,
  pushAuditLog,
  tasks,
  setTasks,
  fieldWorkers,
  setFieldWorkers,
  attendanceRecords,
  setAttendanceRecords,
  activeSidebarTab
}: SupervisorRoleDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'monitoring' | 'dispatch' | 'track' | 'history' | 'kendaraan'>('overview');
  const [filterDistrict, setFilterDistrict] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');

  // Vehicle log state
  const [vehicleLogs, setVehicleLogs] = useState([
    { id: 'vl-1', plate: 'D-9811-A', driver: 'Budi Setiawan', vehicle: 'Hino Compactor 6M3', tps: 'TPS Gedebage', type: 'Masuk' as 'Masuk' | 'Keluar', time: '07:32', status: 'Normal' },
    { id: 'vl-2', plate: 'D-8012-Y', driver: 'Siti Aminah', vehicle: 'Dyna Dump Truck', tps: 'TPS Cicadas Mandiri', type: 'Masuk' as 'Masuk' | 'Keluar', time: '08:10', status: 'Normal' },
    { id: 'vl-3', plate: 'D-9811-A', driver: 'Budi Setiawan', vehicle: 'Hino Compactor 6M3', tps: 'TPS Gedebage', type: 'Keluar' as 'Masuk' | 'Keluar', time: '09:45', status: 'Selesai' },
    { id: 'vl-4', plate: 'D-9031-G', driver: 'Rahmat Heriyadi', vehicle: 'Isuzu Elf Compactor', tps: 'TPS Pasir Kaliki', type: 'Masuk' as 'Masuk' | 'Keluar', time: '10:05', status: 'Dalam Proses' },
    { id: 'vl-5', plate: 'D-8124-T', driver: 'Agus Santoso', vehicle: 'Toyota Hilux Bak', tps: 'TPS Tamansari', type: 'Masuk' as 'Masuk' | 'Keluar', time: '11:20', status: 'Terlambat' },
  ]);


  // Sync horizontal tabs with sidebar navigation clicks
  useEffect(() => {
    if (activeSidebarTab) {
      if (activeSidebarTab === 'dashboard') {
        setActiveTab('overview');
      } else if (['monitoring', 'dispatch', 'track', 'history', 'kendaraan'].includes(activeSidebarTab)) {
        setActiveTab(activeSidebarTab as any);
      }
    }
  }, [activeSidebarTab]);

  // Dispatch Form State
  const [dispatchTpsId, setDispatchTpsId] = useState(tpsList.filter(t => t.volume >= 70)[0]?.id || tpsList[0]?.id || '');
  const [dispatchWorkerId, setDispatchWorkerId] = useState(fieldWorkers[0]?.id || '');
  const [dispatchPriority, setDispatchPriority] = useState<'Tinggi' | 'Sedang' | 'Rendah'>('Tinggi');
  const [dispatchDeadline, setDispatchDeadline] = useState('2 Jam');
  const [dispatchNotes, setDispatchNotes] = useState('');

  // Quick Dispatch 2-Click State
  const [quickDispatchTps, setQuickDispatchTps] = useState<TPS | null>(null);
  const [quickDispatchWorkerId, setQuickDispatchWorkerId] = useState('');
  const [quickDispatchNotes, setQuickDispatchNotes] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const openQuickDispatch = (tps: TPS) => {
    setQuickDispatchTps(tps);
    // Find first on-duty worker who is checked in
    const onDutyWorker = fieldWorkers.find(w => attendanceRecords[w.id]?.checkedIn && !attendanceRecords[w.id]?.checkedOut);
    setQuickDispatchWorkerId(onDutyWorker?.id || fieldWorkers[0]?.id || '');
    setQuickDispatchNotes(`Perintah Prioritas Cepat: Segera lakukan pengosongan muatan di ${tps.name}, volume sensor ${tps.volume}%.`);
  };

  const handleExecuteQuickDispatch = () => {
    if (!quickDispatchTps || !quickDispatchWorkerId) return;
    const worker = fieldWorkers.find(w => w.id === quickDispatchWorkerId);
    if (!worker) return;

    // Attendance check
    const attendance = attendanceRecords[quickDispatchWorkerId];
    if (attendance && !attendance.checkedIn) {
      if (!window.confirm(`Perhatian: ${worker.name} belum tercatat Check-In hari ini. Lanjutkan penugasan cepat?`)) {
        return;
      }
    }

    const newTask = {
      id: `task-quick-${Date.now()}`,
      tpsId: quickDispatchTps.id,
      tpsName: quickDispatchTps.name,
      assignedTo: worker.name,
      assignedToId: quickDispatchWorkerId,
      status: 'Menunggu' as const,
      priority: 'Tinggi' as const,
      deadline: '1 Jam (Kritis)',
      supervisorNotes: quickDispatchNotes || 'Segera bersihkan dan kembalikan ke volume normal.',
      assignedAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      completedAt: '',
      photoBefore: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=400',
      photoAfter: '',
      operatorNotes: ''
    };

    setTasks(prev => [newTask, ...prev]);

    setNotifications(prev => [
      {
        id: `notif-assign-${Date.now()}`,
        tpsId: quickDispatchTps.id,
        tpsName: quickDispatchTps.name,
        message: `⚡ QUICK DISPATCH: ${worker.name} ditugaskan ke ${quickDispatchTps.name} (Volume: ${quickDispatchTps.volume}%)`,
        status: 'Penuh',
        timestamp: 'Baru saja',
        read: false
      },
      ...prev
    ]);

    setFieldWorkers(prev => prev.map(w => w.id === quickDispatchWorkerId ? { ...w, status: 'Sedang Jalan' } : w));

    pushAuditLog(
      'Quick Dispatch Kritis',
      'System',
      `Supervisor menugaskan ${worker.name} ke ${quickDispatchTps.name} via Quick Dispatch (Prioritas: Tinggi)`
    );

    showToast(`⚡ Tugas instan terkirim ke ${worker.name} untuk ${quickDispatchTps.name}!`, 'success');
    setQuickDispatchTps(null);
  };

  // Auto-fill form helper
  const criticalTpsList = useMemo(() => tpsList.filter(t => t.volume >= 70), [tpsList]);

  // Anomaly list (must be after criticalTpsList)
  const anomalyList = useMemo(() => [
    ...fieldWorkers
      .filter(w => !attendanceRecords[w.id]?.checkedIn)
      .map(w => ({ id: `anom-abs-${w.id}`, type: 'Kehadiran', level: 'Tinggi' as const, msg: `${w.name} belum check-in hingga saat ini`, time: 'Hari ini' })),
    ...(vehicleLogs.filter(v => v.status === 'Terlambat').map(v => ({ id: `anom-truck-${v.id}`, type: 'Kendaraan', level: 'Sedang' as const, msg: `Truk ${v.plate} (${v.driver}) melebihi estimasi waktu di ${v.tps}`, time: v.time }))),
    ...(criticalTpsList.length > 0 ? [{ id: 'anom-tps-1', type: 'Volume TPS', level: 'Tinggi' as const, msg: `${criticalTpsList.length} TPS melewati batas volume kritis (>85%)`, time: 'Real-time' }] : []),
  ], [fieldWorkers, attendanceRecords, vehicleLogs, criticalTpsList]);

  const handleSendAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedTps = tpsList.find(t => t.id === dispatchTpsId);
    const selectedWorker = fieldWorkers.find(w => w.id === dispatchWorkerId);

    if (!selectedTps || !selectedWorker) return;

    // Verify if worker is checked in
    const workerAttendance = attendanceRecords[dispatchWorkerId];
    if (workerAttendance && !workerAttendance.checkedIn) {
      if (!confirm(`Peringatan: ${selectedWorker.name} saat ini belum melakukan Check-In absensi hari ini. Apakah Anda ingin tetap memaksakan penugasan ini?`)) {
        return;
      }
    }

    // Create the task
    const newTask = {
      id: `task-${Date.now()}`,
      tpsId: dispatchTpsId,
      tpsName: selectedTps.name,
      assignedTo: selectedWorker.name,
      assignedToId: dispatchWorkerId,
      status: 'Menunggu' as const, // initially waiting operator accept
      priority: dispatchPriority,
      deadline: dispatchDeadline,
      supervisorNotes: dispatchNotes || 'Segera bersihkan dan kembalikan ke volume normal.',
      assignedAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      completedAt: '',
      photoBefore: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=400',
      photoAfter: '',
      operatorNotes: ''
    };

    setTasks(prev => [newTask, ...prev]);

    // Dispatch notification
    setNotifications(prev => [
      {
        id: `notif-assign-${Date.now()}`,
        tpsId: dispatchTpsId,
        tpsName: selectedTps.name,
        message: `Penugasan BARU: ${selectedWorker.name} ditugaskan membersihkan ${selectedTps.name} (Prioritas: ${dispatchPriority})`,
        status: 'Hampir Penuh',
        timestamp: 'Baru saja',
        read: false
      },
      ...prev
    ]);

    // Modify worker status
    setFieldWorkers(prev => prev.map(w => w.id === dispatchWorkerId ? { ...w, status: 'Sedang Jalan' } : w));

    pushAuditLog(
      'Kirim Tugas Pengangkutan',
      'System',
      `Menugaskan ${selectedWorker.name} ke ${selectedTps.name} (Deadline: ${dispatchDeadline})`
    );

    alert(`Sukses: Tugas dikirim! ${selectedWorker.name} telah di-notifikasi untuk segera membersihkan ${selectedTps.name}.`);
    setDispatchNotes('');
  };

  // Filter TPS for Monitor Tab
  const filteredTps = useMemo(() => {
    return tpsList.filter(t => {
      const matchDistrict = filterDistrict === 'Semua' || t.district === filterDistrict;
      const matchStatus = filterStatus === 'Semua' || t.status === filterStatus;
      return matchDistrict && matchStatus;
    });
  }, [tpsList, filterDistrict, filterStatus]);

  // Export Daily Report Simulation
  const handleExportReport = () => {
    alert('Menyusun lembar laporan harian dinas (Daily Ops PDF)...');
    setTimeout(() => {
      alert('Ekspor Berhasil! Laporan operasional Dinas Lingkungan Hidup Kota Bandung hari ini siap diunduh.');
    }, 800);
  };

  // Add vehicle log entry
  const handleAddVehicleLog = (type: 'Masuk' | 'Keluar') => {
    const worker = fieldWorkers[0];
    const newLog = {
      id: `vl-${Date.now()}`,
      plate: 'D-9811-A',
      driver: worker.name,
      vehicle: 'Hino Compactor 6M3',
      tps: 'TPS Babakan Siliwangi',
      type,
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      status: type === 'Masuk' ? 'Dalam Proses' : 'Selesai'
    };
    setVehicleLogs(prev => [newLog, ...prev]);
    pushAuditLog(`Kendaraan ${type}`, 'System', `Truk ${newLog.plate} (${newLog.driver}) ${type} TPS ${newLog.tps} pukul ${newLog.time}`);
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* HEADER PORTAL */}
      <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-secondary font-bold font-mono text-[10px] uppercase tracking-wider bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md">
            OPERATIONAL ROLE: SUPERVISOR WILAYAH
          </span>
          <h2 className="text-xl md:text-2xl font-display font-extrabold text-slate-900 tracking-tight mt-2.5">
            Dinas Lingkungan Hidup Operational Hub
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Pantau sebaran volume sampah kritis, kendalikan penugasan armada compactor, lacak presensi GPS petugas, serta kelola log harian.
          </p>
        </div>

        {/* ALERTS TICKER CARD */}
        {criticalTpsList.length > 0 && (
          <div className="bg-red-50 p-4 rounded-2xl border-2 border-red-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center shrink-0 border border-red-200">
                <AlertTriangle className="text-red-600 animate-bounce" size={22} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-red-700 font-extrabold text-xs tracking-wide">
                    VOLUME KRITIS ({criticalTpsList.length} TITIK TPS MELEBIHI BATAS)
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-black bg-red-600 text-white animate-pulse">
                    EMERGENCY
                  </span>
                </div>
                <span className="text-xs text-slate-600 block mt-0.5 font-medium">
                  {criticalTpsList[0]?.name} mencapai volume {criticalTpsList[0]?.volume}%. Siapkan evakuasi armada!
                </span>
              </div>
            </div>
            <button
              onClick={() => openQuickDispatch(criticalTpsList[0])}
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2 cursor-pointer transition-all hover:scale-105 shrink-0"
            >
              <Zap size={15} className="fill-current text-amber-300" />
              ⚡ Quick Dispatch
            </button>
          </div>
        )}
      </div>



      {/* TAB CONTENT 1: OVERVIEW STATISTICS */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fade-in">
          
          {/* STATS BENTO GRIDS - 6 cards */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">TPS OVERFLOW (⚠️)</span>
                <strong className="text-2xl font-extrabold text-red-600">{criticalTpsList.length}</strong>
              </div>
              <div className="p-3 bg-red-50 text-red-600 rounded-xl border border-red-100">
                <AlertTriangle size={20} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">PENUGASAN AKTIF</span>
                <strong className="text-2xl font-extrabold text-slate-900">{tasks.filter(t => t.status !== 'Selesai').length}</strong>
              </div>
              <div className="p-3 bg-blue-50 text-secondary rounded-xl border border-blue-100">
                <ClipboardList size={20} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">OPERATOR SIAGA</span>
                <strong className="text-2xl font-extrabold text-slate-900">
                  {Object.values(attendanceRecords).filter(r => r.checkedIn && !r.checkedOut).length}/{fieldWorkers.length}
                </strong>
              </div>
              <div className="p-3 bg-green-50 text-primary rounded-xl border border-green-100">
                <UserCheck size={20} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">SAMPAH TERANGKUT</span>
                <strong className="text-2xl font-extrabold text-slate-900">14.5 Ton</strong>
              </div>
              <div className="p-3 bg-green-50 text-primary rounded-xl border border-green-100">
                <CheckCircle2 size={20} />
              </div>
            </div>

            {/* NEW: Efisiensi Kehadiran */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">% KEHADIRAN HARI INI</span>
                <strong className="text-2xl font-extrabold text-indigo-600">
                  {Math.round((Object.values(attendanceRecords).filter((r: any) => r.checkedIn).length / Math.max(fieldWorkers.length, 1)) * 100)}%
                </strong>
              </div>
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
                <TrendingUp size={20} />
              </div>
            </div>

            {/* NEW: Utilisasi Truk */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">TRUK AKTIF</span>
                <strong className="text-2xl font-extrabold text-amber-600">
                  {vehicleLogs.filter(v => v.type === 'Masuk' && v.status !== 'Selesai').length}/{fieldWorkers.length}
                </strong>
              </div>
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl border border-amber-100">
                <Truck size={20} />
              </div>
            </div>
          </div>

          {/* NEW: PANEL ANOMALI OPERASIONAL */}
          {anomalyList.length > 0 && (
            <div className="bg-white p-5 rounded-2xl border border-orange-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-orange-100 pb-2">
                <span className="text-xs font-bold font-mono text-orange-600 uppercase flex items-center gap-1.5">
                  <ShieldAlert size={14} /> PERINGATAN ANOMALI OPERASIONAL ({anomalyList.length})
                </span>
                <span className="text-[9px] bg-orange-50 text-orange-600 border border-orange-200 px-2 py-0.5 rounded font-bold animate-pulse">LIVE</span>
              </div>
              <div className="space-y-2">
                {anomalyList.map(anom => (
                  <div key={anom.id} className={`flex items-start gap-3 p-3 rounded-xl border text-xs ${
                    anom.level === 'Tinggi' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'
                  }`}>
                    <AlertTriangle size={14} className={`shrink-0 mt-0.5 ${anom.level === 'Tinggi' ? 'text-red-500' : 'text-amber-500'}`} />
                    <div className="flex-grow">
                      <span className={`font-bold block text-[10px] uppercase tracking-wide ${
                        anom.level === 'Tinggi' ? 'text-red-600' : 'text-amber-600'
                      }`}>[{anom.type}] {anom.level}</span>
                      <p className="text-slate-700 font-medium mt-0.5">{anom.msg}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0">{anom.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NEW: METRIK EFISIENSI ARMADA */}
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-4">
            <span className="text-xs font-bold font-mono text-slate-500 uppercase block border-b border-gray-100 pb-2 flex items-center gap-1.5">
              <BarChart2 size={14} className="text-primary" /> RINGKASAN EFISIENSI ARMADA & TENAGA KERJA HARI INI
            </span>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-gray-100 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 block">RATA-RATA WAKTU SELESAI TUGAS</span>
                <strong className="text-slate-900 text-base font-extrabold">1j 15m</strong>
                <span className="text-[10px] text-primary block">▼ 12% lebih cepat dari kemarin</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-gray-100 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 block">TUGAS SELESAI HARI INI</span>
                <strong className="text-slate-900 text-base font-extrabold">{tasks.filter(t => t.status === 'Selesai').length} / {tasks.length}</strong>
                <span className="text-[10px] text-primary block">{tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'Selesai').length / tasks.length) * 100) : 0}% completion rate</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-gray-100 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 block">RITASE KENDARAAN HARI INI</span>
                <strong className="text-slate-900 text-base font-extrabold">{vehicleLogs.length} Trip</strong>
                <span className="text-[10px] text-amber-600 block">{vehicleLogs.filter(v => v.status === 'Terlambat').length} armada terlambat</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-gray-100 space-y-1">
                <span className="text-[10px] font-mono text-slate-400 block">TPS BERHASIL DINORMALISASI</span>
                <strong className="text-slate-900 text-base font-extrabold">{tasks.filter(t => t.status === 'Selesai').length} Lokasi</strong>
                <span className="text-[10px] text-primary block">Volume kembali ke &lt;20%</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left: Active tasks monitoring */}
            <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block font-mono">
                Papan Tugas Pengangkutan Sampah Lapangan (Real-Time Dispatching)
              </span>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 border-b border-gray-150 font-bold">
                      <th className="p-3">TPS Lokasi</th>
                      <th className="p-3">Armada / Operator</th>
                      <th className="p-3">Prioritas</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Waktu Kirim</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150">
                    {tasks.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-4 text-center text-slate-400 font-medium">Tidak ada tugas terdaftar.</td>
                      </tr>
                    ) : (
                      tasks.map(task => (
                        <tr key={task.id} className="hover:bg-slate-50/50">
                          <td className="p-3 font-bold text-slate-900">{task.tpsName}</td>
                          <td className="p-3 font-medium text-slate-700">{task.assignedTo}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              task.priority === 'Tinggi' ? 'bg-red-50 text-red-600' :
                              task.priority === 'Sedang' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-primary'
                            }`}>
                              {task.priority}
                            </span>
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              task.status === 'Selesai' ? 'bg-green-50 text-primary border border-green-150' :
                              task.status === 'Sedang Dikerjakan' ? 'bg-blue-50 text-secondary border border-blue-150' :
                              'bg-slate-100 text-slate-500'
                            }`}>
                              {task.status}
                            </span>
                          </td>
                          <td className="p-3 font-mono text-slate-400">{task.assignedAt} WIB</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Quick Action hub */}
            <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4 text-xs font-medium text-slate-600">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block font-mono border-b border-gray-100 pb-2">
                Aksi Cepat Koordinator
              </span>
              <p className="text-slate-500 leading-relaxed text-[11px]">
                Sistem Most mendeteksi tingkat volume sampah di wilayah Bandung Tengah secara berkelanjutan. Gunakan opsi di bawah untuk mempercepat pelaporan dinas.
              </p>
              
              <div className="space-y-2 pt-2">
                <button
                  onClick={handleExportReport}
                  className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 p-3 rounded-xl border border-gray-200 font-bold flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Download size={14} className="text-primary" />
                    Ekspor Laporan Harian
                  </span>
                  <ChevronRight size={14} className="text-slate-400" />
                </button>

                <button
                  onClick={() => setActiveTab('dispatch')}
                  className="w-full bg-primary hover:bg-primary-hover text-white p-3 rounded-xl font-bold flex items-center justify-between shadow-md shadow-primary/10"
                >
                  <span className="flex items-center gap-2">
                    <Send size={14} />
                    Kirim Perintah Angkut Baru
                  </span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB CONTENT 2: LIVE MONITOR TPS */}
      {activeTab === 'monitoring' && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            
            {/* Filter controls */}
            <div className="flex flex-wrap gap-3 items-center justify-between border-b border-gray-100 pb-4">
              <span className="text-xs font-bold text-slate-500 uppercase font-mono">
                DATA POOL SENSOR IoT TPS ({filteredTps.length})
              </span>

              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                {/* District Filter */}
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-gray-200">
                  <span className="text-slate-400 text-[11px]">Kecamatan:</span>
                  <select 
                    value={filterDistrict} 
                    onChange={(e) => setFilterDistrict(e.target.value)}
                    className="bg-transparent border-none text-xs focus:outline-hidden text-slate-800"
                  >
                    <option value="Semua">Semua Wilayah</option>
                    <option value="Coblong">Coblong</option>
                    <option value="Gedebage">Gedebage</option>
                    <option value="Cibeunying Kidul">Cibeunying Kidul</option>
                    <option value="Cicendo">Cicendo</option>
                    <option value="Sukasari">Sukasari</option>
                  </select>
                </div>

                {/* Status Filter */}
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-gray-200">
                  <span className="text-slate-400 text-[11px]">Status:</span>
                  <select 
                    value={filterStatus} 
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="bg-transparent border-none text-xs focus:outline-hidden text-slate-800"
                  >
                    <option value="Semua">Semua Status</option>
                    <option value="Normal">Normal (&lt; 70%)</option>
                    <option value="Hampir Penuh">Hampir Penuh (70% - 85%)</option>
                    <option value="Penuh">Penuh (&gt; 85%)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* List Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-gray-250 font-bold">
                    <th className="p-3.5">Nama Lokasi TPS</th>
                    <th className="p-3.5">Kecamatan</th>
                    <th className="p-3.5">Kondisi Volume</th>
                    <th className="p-3.5">Berat Estimasi</th>
                    <th className="p-3.5">CCTV Live Streaming</th>
                    <th className="p-3.5 text-right">Opsi Dispatch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150">
                  {filteredTps.map(t => (
                    <tr key={t.id} className="hover:bg-slate-50/50">
                      <td className="p-3.5 font-bold text-slate-900">{t.name}</td>
                      <td className="p-3.5">{t.district}</td>
                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          <div className="flex-grow w-24 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                t.volume >= 85 ? 'bg-red-500' :
                                t.volume >= 70 ? 'bg-amber-500' : 'bg-emerald-500'
                              }`}
                              style={{ width: `${t.volume}%` }}
                            />
                          </div>
                          <span className={`font-bold ${
                            t.volume >= 85 ? 'text-red-600' :
                            t.volume >= 70 ? 'text-amber-600' : 'text-primary'
                          }`}>{t.volume}%</span>
                        </div>
                      </td>
                      <td className="p-3.5 font-mono text-slate-700">{t.currentWeightKg?.toLocaleString('id-ID')} / {t.capacityKg?.toLocaleString('id-ID')} Kg</td>
                      <td className="p-3.5">
                        <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                          Streaming Active ({t.cctvFps} FPS)
                        </span>
                      </td>
                      <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                        <button
                          onClick={() => openQuickDispatch(t)}
                          className="bg-amber-500 hover:bg-amber-600 text-white px-2.5 py-1.5 rounded-xl text-xs font-bold shadow-xs inline-flex items-center gap-1 transition-all cursor-pointer hover:scale-105"
                          title="Penugasan 2-Klik Langsung"
                        >
                          <Zap size={12} className="fill-current" />
                          Quick Dispatch
                        </button>
                        <button
                          onClick={() => {
                            setDispatchTpsId(t.id);
                            setActiveTab('dispatch');
                          }}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1.5 rounded-xl text-xs font-bold border border-gray-300 transition-all cursor-pointer"
                        >
                          Form Lengkap
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      )}

      {/* TAB CONTENT 3: DISPATCH TASK FORM */}
      {activeTab === 'dispatch' && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm max-w-2xl mx-auto">
            <h3 className="font-display font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-gray-150 pb-2 mb-4">
              Kirim Perintah Kerja Pengangkutan (Smart Dispatcher Console)
            </h3>

            <form onSubmit={handleSendAssignment} className="space-y-4 text-xs font-semibold">
              
              {/* Select TPS */}
              <div className="space-y-1.5">
                <label className="text-slate-600 block">Tempat Penampungan Sementara (TPS) *</label>
                <select
                  value={dispatchTpsId}
                  onChange={(e) => setDispatchTpsId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-slate-900"
                >
                  {tpsList.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.volume}% Penuh, Wilayah: {t.district})
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Worker */}
              <div className="space-y-1.5">
                <label className="text-slate-600 block">Operator Lapangan & Kendaraan Pendukung *</label>
                <select
                  value={dispatchWorkerId}
                  onChange={(e) => setDispatchWorkerId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-slate-900"
                >
                  {fieldWorkers.map(w => {
                    const statusCheck = attendanceRecords[w.id];
                    const isAbsen = statusCheck && statusCheck.checkedIn ? 'Check-In' : 'BELUM ABSEN';
                    return (
                      <option key={w.id} value={w.id}>
                        {w.name} - {w.role} ({w.vehicle} | Status: {isAbsen})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Priority */}
                <div className="space-y-1.5">
                  <label className="text-slate-600 block">Tingkat Prioritas Tugas *</label>
                  <select
                    value={dispatchPriority}
                    onChange={(e) => setDispatchPriority(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-slate-900"
                  >
                    <option value="Tinggi">Tinggi (Urgensi Overflow)</option>
                    <option value="Sedang">Sedang (Rutin Harian)</option>
                    <option value="Rendah">Rendah (Pencegahan)</option>
                  </select>
                </div>

                {/* Deadline */}
                <div className="space-y-1.5">
                  <label className="text-slate-600 block">Durasi Penyelesaian (Deadline) *</label>
                  <select
                    value={dispatchDeadline}
                    onChange={(e) => setDispatchDeadline(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-slate-900"
                  >
                    <option value="2 Jam">Maksimal 2 Jam</option>
                    <option value="4 Jam">Maksimal 4 Jam</option>
                    <option value="8 Jam">Satu Shift Kerja</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label className="text-slate-600 block">Catatan Tambahan untuk Petugas Lapangan</label>
                <textarea
                  placeholder="Instruksikan area trotoar dibersihkan, semprot disinfektan pasca-angkut, dsb..."
                  value={dispatchNotes}
                  onChange={(e) => setDispatchNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 bg-white text-slate-900 h-20"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-3 rounded-xl cursor-pointer shadow-md shadow-primary/10 transition-colors flex items-center justify-center gap-2"
              >
                <Send size={14} />
                Kirim Perintah Kerja Melalui Satelit IoT
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB CONTENT 4: TRACK WORKERS GPS */}
      {activeTab === 'track' && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <span className="text-xs font-bold font-mono text-slate-500 uppercase block border-b border-gray-100 pb-2">
              SISTEM TRACKING GPS PRESENSI PETUGAS LAPANGAN (CHECK-IN BIOMETRIK)
            </span>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-gray-250 font-bold">
                    <th className="p-3.5">Nama Operator</th>
                    <th className="p-3.5">Status Kehadiran</th>
                    <th className="p-3.5">Jam Absen</th>
                    <th className="p-3.5">Verifikasi Biometrik Foto</th>
                    <th className="p-3.5">Koordinat GPS Kamera</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150">
                  {fieldWorkers.map(w => {
                    const attendance = attendanceRecords[w.id] || { checkedIn: false };
                    return (
                      <tr key={w.id} className="hover:bg-slate-50/50">
                        <td className="p-3.5">
                          <div className="font-bold text-slate-900">{w.name}</div>
                          <span className="text-[10px] text-slate-500">{w.role}</span>
                        </td>
                        <td className="p-3.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            attendance.checkedIn 
                              ? 'bg-green-50 text-primary border border-green-150' 
                              : 'bg-red-50 text-red-600 border border-red-150'
                          }`}>
                            {attendance.checkedIn ? 'Hadir (Check-In)' : 'Absen / Belum Hadir'}
                          </span>
                        </td>
                        <td className="p-3.5 font-mono text-slate-700">
                          {attendance.checkedIn ? `${attendance.checkInTime} WIB` : '—'}
                        </td>
                        <td className="p-3.5">
                          {attendance.checkedIn ? (
                            <img 
                              src={attendance.checkInPhoto} 
                              alt="Selfie Check-In" 
                              className="w-10 h-10 rounded-lg object-cover border border-gray-200 shadow-xs"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                        <td className="p-3.5 font-mono text-slate-700">
                          {attendance.checkedIn ? (
                            <span className="text-secondary hover:underline cursor-pointer flex items-center gap-1">
                              <MapPin size={12} />
                              {attendance.checkInGps}
                            </span>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT NEW: MONITORING KENDARAAN MASUK/KELUAR */}
      {activeTab === 'kendaraan' && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-gray-100 pb-3">
              <span className="text-xs font-bold font-mono text-slate-500 uppercase flex items-center gap-1.5">
                <Truck size={13} className="text-primary" /> LOG MONITORING KENDARAAN PENGANGKUT TPS (REAL-TIME)
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleAddVehicleLog('Masuk')}
                  className="flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer shadow-xs"
                >
                  <LogIn size={12} /> Catat Masuk
                </button>
                <button
                  onClick={() => handleAddVehicleLog('Keluar')}
                  className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  <LogOut size={12} /> Catat Keluar
                </button>
              </div>
            </div>

            {/* Summary pills */}
            <div className="flex flex-wrap gap-2 text-[10px] font-bold">
              <span className="bg-green-50 text-primary border border-green-200 px-2.5 py-1 rounded-lg">
                {vehicleLogs.filter(v => v.type === 'Masuk').length} Kendaraan Masuk
              </span>
              <span className="bg-slate-100 text-slate-600 border border-gray-200 px-2.5 py-1 rounded-lg">
                {vehicleLogs.filter(v => v.type === 'Keluar').length} Kendaraan Keluar
              </span>
              <span className="bg-amber-50 text-amber-600 border border-amber-200 px-2.5 py-1 rounded-lg">
                {vehicleLogs.filter(v => v.status === 'Terlambat').length} Terlambat
              </span>
              <span className="bg-blue-50 text-secondary border border-blue-200 px-2.5 py-1 rounded-lg">
                {vehicleLogs.filter(v => v.status === 'Dalam Proses').length} Sedang Bertugas
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-gray-200 font-bold">
                    <th className="p-3.5">Plat Kendaraan</th>
                    <th className="p-3.5">Pengemudi</th>
                    <th className="p-3.5">Jenis Kendaraan</th>
                    <th className="p-3.5">TPS Tujuan</th>
                    <th className="p-3.5">Aksi</th>
                    <th className="p-3.5">Waktu</th>
                    <th className="p-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {vehicleLogs.map(log => (
                    <tr key={log.id} className={`hover:bg-slate-50/50 ${
                      log.status === 'Terlambat' ? 'bg-red-50/30' : ''
                    }`}>
                      <td className="p-3.5 font-bold font-mono text-slate-900">{log.plate}</td>
                      <td className="p-3.5 font-semibold text-slate-700">{log.driver}</td>
                      <td className="p-3.5 text-slate-600">{log.vehicle}</td>
                      <td className="p-3.5 font-semibold text-slate-700">{log.tps}</td>
                      <td className="p-3.5">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-bold text-[10px] ${
                          log.type === 'Masuk' ? 'bg-green-50 text-primary border border-green-200' : 'bg-slate-100 text-slate-600 border border-gray-200'
                        }`}>
                          {log.type === 'Masuk' ? <LogIn size={10} /> : <LogOut size={10} />}
                          {log.type}
                        </span>
                      </td>
                      <td className="p-3.5 font-mono text-slate-500">{log.time} WIB</td>
                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          log.status === 'Selesai' ? 'bg-green-50 text-primary border border-green-100' :
                          log.status === 'Terlambat' ? 'bg-red-50 text-red-600 border border-red-200' :
                          log.status === 'Dalam Proses' ? 'bg-blue-50 text-secondary border border-blue-100' :
                          'bg-slate-100 text-slate-500'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 5: OPERATIONAL HISTORIC REPORT */}
      {activeTab === 'history' && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <span className="text-xs font-bold font-mono text-slate-500 uppercase">
                LOG LAPORAN PENYELESAIAN TUGAS OPERATOR
              </span>
              <button
                onClick={handleExportReport}
                className="bg-primary hover:bg-primary-hover text-white font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Download size={12} />
                Ekspor Log (.PDF)
              </button>
            </div>

            <div className="space-y-3">
              {tasks.filter(t => t.status === 'Selesai').map(task => (
                <div key={task.id} className="bg-slate-50 p-4 rounded-2xl border border-gray-200 space-y-3 text-xs">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-gray-200/80 pb-2">
                    <div>
                      <strong className="text-slate-900 text-sm">{task.tpsName}</strong>
                      <span className="text-[10px] text-slate-500 font-medium block">Ditugaskan ke: {task.assignedTo}</span>
                    </div>
                    <span className="text-[10px] bg-green-50 text-primary border border-green-200 rounded px-2.5 py-0.5 font-bold">
                      SELESAI - VOL TERANGKUT: {task.cleanedVolume || 10} M³
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-medium text-slate-600">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">Instruksi Supervisor:</span>
                      <p className="text-[11px] leading-relaxed mt-0.5">{task.supervisorNotes}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">Laporan Petugas:</span>
                      <p className="text-[11px] leading-relaxed mt-0.5">{task.operatorNotes || 'Selesai diangkut tepat waktu.'}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <div>
                        <span className="text-[9px] text-slate-400 block font-mono">SEBELUM:</span>
                        <img src={task.photoBefore} alt="Before" className="w-14 h-14 rounded-lg object-cover border border-gray-200 mt-1" referrerPolicy="no-referrer" />
                      </div>
                      {task.photoAfter && (
                        <div>
                          <span className="text-[9px] text-slate-400 block font-mono">SESUDAH:</span>
                          <img src={task.photoAfter} alt="After" className="w-14 h-14 rounded-lg object-cover border border-gray-200 mt-1" referrerPolicy="no-referrer" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}



      {/* FLOATING TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 animate-bounce duration-300">
          <div className={`px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border text-sm font-bold ${
            toast.type === 'success' 
              ? 'bg-emerald-600 text-white border-emerald-500' 
              : toast.type === 'warning' 
              ? 'bg-amber-500 text-slate-950 border-amber-400' 
              : 'bg-slate-900 text-white border-slate-700'
          }`}>
            <CheckCircle2 size={18} className="shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* QUICK DISPATCH MODAL (2-CLICK DISPATCH) */}
      {quickDispatchTps && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl border border-gray-200 space-y-5 text-slate-800">
            <div className="flex justify-between items-center border-b border-gray-150 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                  <Zap size={18} className="fill-current" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-slate-900 text-base">
                    Quick Dispatch Armada (2 Klik)
                  </h3>
                  <p className="text-[11px] text-slate-500">Kirim instruksi evakuasi darurat tanpa berpindah tab.</p>
                </div>
              </div>
              <button 
                onClick={() => setQuickDispatchTps(null)} 
                className="text-slate-400 hover:text-slate-900 cursor-pointer p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Selected TPS Card */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-gray-200 flex items-center justify-between">
              <div>
                <strong className="text-slate-900 text-sm block font-bold">{quickDispatchTps.name}</strong>
                <span className="text-xs text-slate-500 font-medium">Kecamatan: {quickDispatchTps.district}</span>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-xs font-black ${
                  quickDispatchTps.volume >= 85 ? 'bg-red-100 text-red-700 border border-red-200' :
                  quickDispatchTps.volume >= 70 ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                  'bg-emerald-100 text-emerald-800 border border-emerald-200'
                }`}>
                  Volume: {quickDispatchTps.volume}%
                </span>
                <span className="text-[10px] text-slate-400 block mt-1 font-mono">
                  {quickDispatchTps.currentWeightKg?.toLocaleString('id-ID')} Kg
                </span>
              </div>
            </div>

            {/* Operator Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase font-mono block">
                Pilih Operator Armada Siaga:
              </label>
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {fieldWorkers.map(w => {
                  const att = attendanceRecords[w.id];
                  const isOnDuty = att?.checkedIn && !att?.checkedOut;
                  const isSelected = quickDispatchWorkerId === w.id;

                  return (
                    <div
                      key={w.id}
                      onClick={() => setQuickDispatchWorkerId(w.id)}
                      className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                        isSelected 
                          ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-400/20' 
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                          isSelected ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {w.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <strong className="text-xs text-slate-900 block font-bold">{w.name}</strong>
                          <span className="text-[10px] text-slate-500 block">{w.vehicle}</span>
                        </div>
                      </div>

                      <div>
                        {isOnDuty ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Siaga On-Duty
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-slate-100 text-slate-500 border border-slate-200">
                            Belum Absen
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Instruction input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase font-mono block">
                Catatan Instruksi Cepat:
              </label>
              <input
                type="text"
                value={quickDispatchNotes}
                onChange={(e) => setQuickDispatchNotes(e.target.value)}
                placeholder="Misal: Segera lakukan pengosongan muatan prioritas tinggi..."
                className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:bg-white text-slate-800"
              />
            </div>

            {/* Action buttons */}
            <div className="flex gap-2.5 pt-2 border-t border-gray-150">
              <button
                type="button"
                onClick={() => setQuickDispatchTps(null)}
                className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs cursor-pointer transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleExecuteQuickDispatch}
                disabled={!quickDispatchWorkerId}
                className="flex-2 py-3 px-5 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-amber-500/20 transition-all"
              >
                <Zap size={14} className="fill-current" />
                Kirim Tugas Sekarang (Klik 2)
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
