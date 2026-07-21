import React, { useState, useMemo, useEffect } from 'react';
import { 
  Activity, Video, MapPin, Bell, UserCheck, CheckCircle2, AlertTriangle, 
  Send, RefreshCw, Layers, Calendar, ClipboardList, CheckCircle, Clock, 
  Map, FileText, ChevronRight, Download, Users, Sliders, X, Sparkles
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
  const [activeTab, setActiveTab] = useState<'overview' | 'monitoring' | 'dispatch' | 'track' | 'history'>('overview');
  const [filterDistrict, setFilterDistrict] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');

  // Sync horizontal tabs with sidebar navigation clicks
  useEffect(() => {
    if (activeSidebarTab) {
      if (activeSidebarTab === 'dashboard') {
        setActiveTab('overview');
      } else if (['monitoring', 'dispatch', 'track', 'history'].includes(activeSidebarTab)) {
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

  // Auto-fill form helper
  const criticalTpsList = useMemo(() => tpsList.filter(t => t.volume >= 70), [tpsList]);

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
          <div className="bg-red-50 p-4 rounded-2xl border border-red-200 flex items-center gap-3 animate-pulse">
            <AlertTriangle className="text-danger shrink-0 animate-bounce" size={20} />
            <div>
              <span className="text-red-700 font-bold block text-[11px]">VOLUME KRITIS</span>
              <span className="text-[10px] text-slate-600 block mt-0.5">{criticalTpsList.length} TPS melebihi batas {criticalTpsList[0]?.volume}%!</span>
            </div>
          </div>
        )}
      </div>


      {/* TAB CONTENT 1: OVERVIEW STATISTICS */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fade-in">
          
          {/* STATS BENTO GRIDS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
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
                <span className="text-[10px] font-mono text-slate-400 block font-bold">TOTAL PENUGASAN AKTIF</span>
                <strong className="text-2xl font-extrabold text-slate-900">{tasks.filter(t => t.status !== 'Selesai').length}</strong>
              </div>
              <div className="p-3 bg-blue-50 text-secondary rounded-xl border border-blue-100">
                <ClipboardList size={20} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">OPERATOR SIAGA (CHECK-IN)</span>
                <strong className="text-2xl font-extrabold text-slate-900">
                  {Object.values(attendanceRecords).filter(r => r.checkedIn && !r.checkedOut).length} / {fieldWorkers.length}
                </strong>
              </div>
              <div className="p-3 bg-green-50 text-primary rounded-xl border border-green-100">
                <UserCheck size={20} />
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block font-bold">SAMPAH TERANGKUT HARI INI</span>
                <strong className="text-2xl font-extrabold text-slate-900">14.5 Ton</strong>
              </div>
              <div className="p-3 bg-green-50 text-primary rounded-xl border border-green-100">
                <CheckCircle2 size={20} />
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
                Sistem WastEye mendeteksi tingkat volume sampah di wilayah Bandung Tengah secara berkelanjutan. Gunakan opsi di bawah untuk mempercepat pelaporan dinas.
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
                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => {
                            setDispatchTpsId(t.id);
                            setActiveTab('dispatch');
                          }}
                          className="bg-primary/5 hover:bg-primary text-primary hover:text-white px-2.5 py-1 rounded text-[10px] font-bold border border-primary/20 hover:border-primary transition-all cursor-pointer"
                        >
                          Kirim Armada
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



    </div>
  );
}
