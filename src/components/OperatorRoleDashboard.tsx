import React, { useState, useMemo, useEffect } from 'react';
import { 
  Activity, ClipboardList, UserCheck, Layers, AlertTriangle, 
  Clock, MapPin, Camera, CheckCircle2, Shield, Info, ArrowRight, 
  Check, Play, Truck, Smile, Sliders, CheckCircle, Upload, HelpCircle, FileText, X,
  CreditCard, Wifi, ScanLine, Sun, Moon
} from 'lucide-react';
import { TPS, NotificationItem } from '../types';
import SystemArchitectureDocumentation from './SystemArchitectureDocumentation';

interface OperatorRoleDashboardProps {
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

export default function OperatorRoleDashboard({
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
}: OperatorRoleDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'attendance' | 'tasks' | 'history'>('overview');

  // Sync horizontal tabs with sidebar navigation clicks
  useEffect(() => {
    if (activeSidebarTab) {
      if (activeSidebarTab === 'dashboard') {
        setActiveTab('overview');
      } else if (['attendance', 'tasks', 'history'].includes(activeSidebarTab)) {
        setActiveTab(activeSidebarTab as any);
      }
    }
  }, [activeSidebarTab]);

  const currentWorkerId = 'wrk-1'; // Simulated logged-in driver Budi Setiawan
  const currentWorker = {
    name: 'Budi Setiawan',
    role: 'Sopir Truk Compactor',
    vehicle: 'Hino Compactor 6M3 (D-9811-A)',
    phone: '0812-3456-7890'
  };

  // Local state
  const [selectedTaskDetail, setSelectedTaskDetail] = useState<any | null>(null);
  const [outdoorMode, setOutdoorMode] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };
  
  // Attendance camera simulation
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [selfieTaken, setSelfieTaken] = useState<string | null>(null);
  const [gpsSimulated, setGpsSimulated] = useState<{lat: number; lng: number} | null>(null);
  const [isSubmittingAttendance, setIsSubmittingAttendance] = useState(false);
  const [attendanceMethod, setAttendanceMethod] = useState<'camera' | 'rfid'>('camera');

  // RFID simulation
  const [isRfidScanning, setIsRfidScanning] = useState(false);
  const [rfidScanned, setRfidScanned] = useState(false);
  const rfidCode = 'RFID-DLH-WRK001';

  // Completion Form State
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [reportNotes, setReportNotes] = useState('');
  const [reportSisaVolume, setReportSisaVolume] = useState(10);
  const [submittingReport, setSubmittingReport] = useState(false);
  const [taskToReport, setTaskToReport] = useState<any | null>(null);

  // Operator specific tasks (either assigned directly to Budi, or showing all for easy testing)
  const myTasks = useMemo(() => {
    return tasks.filter(t => t.assignedTo === currentWorker.name || t.assignedToId === currentWorkerId);
  }, [tasks, currentWorker.name]);

  // Handle Attendance Action
  const startAttendanceCam = () => {
    setIsCameraActive(true);
    setSelfieTaken(null);
    setGpsSimulated(null);
    
    // Simulate lock coordinates after 1s
    setTimeout(() => {
      setGpsSimulated({
        lat: -6.9147 + (Math.random() - 0.5) * 0.005,
        lng: 107.6098 + (Math.random() - 0.5) * 0.005
      });
    }, 800);
  };

  const takeSelfieSnapshot = () => {
    // smiling sanitation worker profile photo link
    setSelfieTaken('https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=200');
    showToast('Foto selfie berhasil diambil!', 'info');
  };

  const handleSubmitCheckIn = () => {
    setIsSubmittingAttendance(true);
    setTimeout(() => {
      setAttendanceRecords(prev => ({
        ...prev,
        [currentWorkerId]: {
          checkedIn: true,
          checkInTime: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
          checkInGps: `${gpsSimulated?.lat.toFixed(5)}, ${gpsSimulated?.lng.toFixed(5)}`,
          checkInPhoto: selfieTaken || 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=200',
          checkedOut: false,
          method: attendanceMethod === 'rfid' ? 'RFID' : 'Kamera'
        }
      }));

      pushAuditLog(
        'Check-In Presensi Operator',
        'Auth',
        `Operator ${currentWorker.name} melakukan check-in via ${attendanceMethod === 'rfid' ? `RFID (${rfidCode})` : `GPS: ${gpsSimulated?.lat.toFixed(4)}, ${gpsSimulated?.lng.toFixed(4)}`}`
      );

      setIsSubmittingAttendance(false);
      setIsCameraActive(false);
      setRfidScanned(false);
      showToast(`Presensi Berhasil via ${attendanceMethod === 'rfid' ? 'RFID' : 'Kamera'}! Status Anda On-Duty.`, 'success');
    }, 1200);
  };

  const handleRfidScan = () => {
    setIsRfidScanning(true);
    setGpsSimulated({
      lat: -6.9147 + (Math.random() - 0.5) * 0.005,
      lng: 107.6098 + (Math.random() - 0.5) * 0.005
    });
    setTimeout(() => {
      setIsRfidScanning(false);
      setRfidScanned(true);
      showToast('Kartu RFID terdeteksi!', 'info');
    }, 1800);
  };

  const handleCheckOut = () => {
    if (window.confirm('Apakah Anda yakin ingin melakukan Check-Out untuk mengakhiri shift dinas harian?')) {
      setAttendanceRecords(prev => ({
        ...prev,
        [currentWorkerId]: {
          ...prev[currentWorkerId],
          checkedIn: false,
          checkedOut: true,
          checkOutTime: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        }
      }));

      pushAuditLog('Check-Out Presensi Operator', 'Auth', `Operator ${currentWorker.name} keluar shift.`);
      showToast('Selesai Shift Kerja! Terima kasih atas dedikasi Anda.', 'info');
    }
  };

  // STEPPER TASK TRANSITIONS
  const handleTaskStatusTransition = (taskId: string, nextStatus: 'Diterima' | 'Dalam Perjalanan' | 'Sedang Dikerjakan') => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        let note = '';
        if (nextStatus === 'Diterima') note = 'Tugas dikonfirmasi. Petugas sedang mempersiapkan unit truk.';
        else if (nextStatus === 'Dalam Perjalanan') note = `Mobilisasi armada ${currentWorker.vehicle} menuju lokasi TPS.`;
        else if (nextStatus === 'Sedang Dikerjakan') note = 'Proses pengerukan, penyapuan, dan pengangkutan sampah sedang aktif.';

        return { ...t, status: nextStatus, notes: note };
      }
      return t;
    }));

    pushAuditLog(
      'Ubah Progres Tugas',
      'System',
      `Tugas ID ${taskId} bergeser status ke: ${nextStatus} oleh ${currentWorker.name}`
    );

    showToast(`Status tugas diubah menjadi "${nextStatus}".`, 'success');
  };

  const openCompletionReport = (task: any) => {
    setTaskToReport(task);
    setIsReportOpen(true);
    setReportNotes('');
    setReportSisaVolume(5);
  };

  const submitCompletionReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskToReport) return;

    setSubmittingReport(true);
    setTimeout(() => {
      // Complete Task
      setTasks(prev => prev.map(t => {
        if (t.id === taskToReport.id) {
          return {
            ...t,
            status: 'Selesai',
            completedAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            operatorNotes: reportNotes || 'Pembersihan tuntas dilakukan.',
            photoAfter: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&q=80&w=400',
            cleanedVolume: 12
          };
        }
        return t;
      }));

      // Set TPS volume back to clean state
      setTpsList(prev => prev.map(tps => {
        if (tps.id === taskToReport.tpsId) {
          return {
            ...tps,
            volume: Number(reportSisaVolume),
            status: Number(reportSisaVolume) >= 85 ? 'Penuh' : Number(reportSisaVolume) >= 70 ? 'Hampir Penuh' : 'Normal',
            lastUpdate: 'Baru Saja Dibersihkan'
          };
        }
        return tps;
      }));

      // Push success notification
      setNotifications(prev => [
        {
          id: `notif-complete-${Date.now()}`,
          tpsId: taskToReport.tpsId,
          tpsName: taskToReport.tpsName,
          message: `Laporan Penyelesaian: TPS ${taskToReport.tpsName} selesai dibersihkan oleh ${currentWorker.name}. Volume sisa: ${reportSisaVolume}%`,
          status: 'Normal',
          timestamp: 'Baru saja',
          read: false
        },
        ...prev
      ]);

      pushAuditLog(
        'Selesaikan Tugas Pengangkutan',
        'System',
        `Operator ${currentWorker.name} menyelesaikan pembersihan ${taskToReport.tpsName}`
      );

      setSubmittingReport(false);
      setIsReportOpen(false);
      showToast('Laporan Penyelesaian Berhasil Dikirim! Volume sensor di TPS telah di-reset.', 'success');
    }, 1200);
  };

  const attendance = attendanceRecords[currentWorkerId] || { checkedIn: false, checkedOut: false };

  // Dynamic style classes based on outdoor mode
  const containerTheme = outdoorMode 
    ? 'space-y-6 text-slate-950 font-sans bg-amber-50/20 p-2 sm:p-4 rounded-3xl' 
    : 'space-y-6 text-slate-800 font-sans';
  
  const cardTheme = outdoorMode
    ? 'bg-white p-6 rounded-3xl border-2 border-slate-700 shadow-md ring-1 ring-slate-900/10'
    : 'bg-white p-6 rounded-3xl border border-gray-200 shadow-sm';

  return (
    <div className={containerTheme}>
      
      {/* FLOATING TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-bounce duration-300">
          <div className={`px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 border text-sm font-bold ${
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

      {/* HEADER PORTAL */}
      <div className={`${cardTheme} flex flex-col md:flex-row justify-between items-start md:items-center gap-4`}>
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`font-bold font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-md border ${
              outdoorMode 
                ? 'bg-slate-900 text-white border-slate-950 font-extrabold' 
                : 'text-primary bg-green-50 border-green-100'
            }`}>
              ROLE: PETUGAS LAPANGAN / OPERATOR
            </span>
            {outdoorMode && (
              <span className="bg-amber-400 text-slate-950 text-xs px-2.5 py-0.5 rounded font-black border border-amber-500 animate-pulse">
                ☀️ OUTDOOR HIGH-CONTRAST AKTIF
              </span>
            )}
          </div>
          <h2 className="text-xl md:text-2xl font-display font-extrabold text-slate-900 tracking-tight mt-2">
            Portal Tugas & Presensi Biometrik
          </h2>
          <p className={`text-xs ${outdoorMode ? 'text-slate-800 font-semibold' : 'text-slate-500'}`}>
            Dapatkan disposisi tugas langsung dari Satelit IoT, lakukan check-in GPS mandiri, serta laporkan bukti foto pembersihan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Outdoor Mode Toggle Button */}
          <button
            onClick={() => {
              setOutdoorMode(!outdoorMode);
              showToast(!outdoorMode ? 'Mode Lapangan (Kontras Tinggi) Aktif!' : 'Mode Normal Aktif.', 'info');
            }}
            className={`min-h-[48px] px-4 py-2.5 rounded-2xl font-bold text-xs flex items-center gap-2 cursor-pointer transition-all border ${
              outdoorMode 
                ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-amber-500 shadow-md font-extrabold' 
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-gray-300'
            }`}
            title="Klik untuk mengaktifkan kontras tinggi di bawah sinar matahari"
          >
            {outdoorMode ? <Sun size={18} className="text-slate-950 animate-spin" /> : <Sun size={18} className="text-amber-500" />}
            <span>{outdoorMode ? 'Mode Terik Aktif' : 'Mode Lapangan (Outdoor)'}</span>
          </button>

          <div className="bg-slate-50 p-3.5 rounded-2xl border border-gray-200 text-xs flex items-center gap-3">
            <Truck size={20} className="text-primary shrink-0" />
            <div>
              <strong className="text-slate-950 block text-xs">{currentWorker.vehicle}</strong>
              <span className={`text-[11px] block ${outdoorMode ? 'text-slate-700 font-bold' : 'text-slate-500'}`}>Unit Compactor Dinas</span>
            </div>
          </div>
        </div>
      </div>


      {/* TAB CONTENT 1: OVERVIEW & ALERTS */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fade-in">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Operator status card */}
            <div className={`${cardTheme} text-center flex flex-col justify-between items-center space-y-4`}>
              <span className={`text-xs font-bold font-mono uppercase tracking-wider block border-b pb-2 w-full ${
                outdoorMode ? 'text-slate-900 border-slate-300 font-extrabold' : 'text-slate-500 border-gray-100'
              }`}>
                STATUS DINAS HARI INI
              </span>
              <div className="relative">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 ${
                  attendance.checkedIn 
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700' 
                    : 'border-rose-500 bg-rose-50 text-rose-600'
                }`}>
                  <Smile size={38} />
                </div>
                <span className={`absolute bottom-0 right-0 w-5 h-5 rounded-full ring-2 ring-white ${
                  attendance.checkedIn ? 'bg-emerald-600' : 'bg-rose-600'
                }`} />
              </div>
              <div>
                <strong className="text-base font-extrabold text-slate-950 block">{currentWorker.name}</strong>
                <span className={`text-xs block mt-0.5 ${outdoorMode ? 'text-slate-800 font-bold' : 'text-slate-500'}`}>{currentWorker.role}</span>
              </div>
              <p className={`text-xs leading-relaxed max-w-xs ${outdoorMode ? 'text-slate-900 font-semibold' : 'text-slate-600'}`}>
                {attendance.checkedIn 
                  ? `Status Anda On-Duty sejak jam ${attendance.checkInTime} WIB. Silakan periksa daftar penugasan aktif.` 
                  : 'Status Anda Off-Duty. Lakukan presensi foto biometric dan koordinat satelit GPS untuk menerima tugas.'}
              </p>
              {!attendance.checkedIn ? (
                <button
                  onClick={() => setActiveTab('attendance')}
                  className="w-full min-h-[48px] bg-primary hover:bg-primary-hover text-white text-sm font-extrabold py-3 px-5 rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Camera size={18} />
                  Mulai Presensi GPS Sekarang
                </button>
              ) : (
                <button
                  onClick={handleCheckOut}
                  className="w-full min-h-[48px] bg-red-50 hover:bg-red-100 text-red-700 text-sm font-bold py-3 px-5 rounded-2xl border-2 border-red-300 transition-colors cursor-pointer"
                >
                  Akhiri Shift Kerja (Check-Out)
                </button>
              )}
            </div>

            {/* Active task overview */}
            <div className={`md:col-span-2 ${cardTheme} space-y-4`}>
              <span className="text-xs font-bold text-slate-500 font-mono uppercase tracking-wider block border-b border-gray-100 pb-2">
                RINGKASAN OPERASIONAL DITUGASKAN ({myTasks.filter(t => t.status !== 'Selesai').length} Aktif)
              </span>

              {myTasks.filter(t => t.status !== 'Selesai').length === 0 ? (
                <div className="text-center py-10 space-y-2">
                  <CheckCircle className="mx-auto text-primary" size={32} />
                  <p className="text-xs font-bold text-slate-900">Semua Tugas Berhasil Dibereskan!</p>
                  <p className="text-[11px] text-slate-500">Menunggu kiriman perintah angkut baru dari Koordinator DLH.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {myTasks.filter(t => t.status !== 'Selesai').map(task => (
                    <div key={task.id} className="p-3.5 bg-slate-50 border border-gray-200 rounded-2xl flex justify-between items-center text-xs">
                      <div className="space-y-1">
                        <strong className="text-slate-900 font-bold block">{task.tpsName}</strong>
                        <span className="text-[10px] text-slate-500 font-medium block">Deadline: {task.deadline} • Prioritas: {task.priority}</span>
                      </div>
                      <button
                        onClick={() => {
                          setActiveTab('tasks');
                          setSelectedTaskDetail(task);
                        }}
                        className="bg-primary hover:bg-primary-hover text-white px-3 py-1.5 rounded-xl font-bold transition-all text-[10px] flex items-center gap-1 cursor-pointer"
                      >
                        Lihat Rincian
                        <ArrowRight size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: PRESENSI GPS WITH CAMERA */}
      {activeTab === 'attendance' && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm max-w-xl mx-auto space-y-5">
            <h3 className="font-display font-bold text-xs text-slate-900 uppercase tracking-wider border-b border-gray-150 pb-2">
              Satelit Presensi & Verifikasi Wajah Biometrik
            </h3>

            {attendance.checkedIn ? (
              <div className="bg-green-50 p-5 rounded-2xl border border-green-200 text-center space-y-3 text-xs">
                <CheckCircle className="mx-auto text-primary" size={36} />
                <strong className="text-slate-900 text-sm block">Anda Sudah Berhasil Check-In</strong>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Shift dinas Anda sedang berjalan. Kredensial, foto biometrik, dan tracking GPS satelit terkunci aman dalam database DLH Bandung.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-3 text-slate-500 font-semibold font-mono text-[10px] border-t border-green-150">
                  <div>Waktu: {attendance.checkInTime} WIB</div>
                  <div>GPS: {attendance.checkInGps}</div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-xs font-semibold">
                <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-slate-600 flex gap-2.5">
                  <Info className="text-secondary shrink-0 mt-0.5" size={16} />
                  <p className="leading-normal text-[11px]">
                    SOP DLH Bandung mewajibkan petugas lapangan melakukan absen biometrik tepat di depan truk atau TPS. Pilih metode: <strong>Kamera Selfie</strong> atau <strong>Kartu RFID</strong>.
                  </p>
                </div>

                {/* METHOD TOGGLE */}
                <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
                  <button
                    onClick={() => { setAttendanceMethod('camera'); setRfidScanned(false); setIsCameraActive(false); }}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg font-bold text-xs transition-all ${
                      attendanceMethod === 'camera' ? 'bg-white text-primary shadow-sm border border-gray-200' : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <Camera size={13} /> Kamera Selfie
                  </button>
                  <button
                    onClick={() => { setAttendanceMethod('rfid'); setIsCameraActive(false); setSelfieTaken(null); }}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg font-bold text-xs transition-all ${
                      attendanceMethod === 'rfid' ? 'bg-white text-secondary shadow-sm border border-gray-200' : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <CreditCard size={13} /> Kartu RFID
                  </button>
                </div>

                {/* CAMERA METHOD */}
                {attendanceMethod === 'camera' && (
                  isCameraActive ? (
                    <div className="space-y-4">
                      <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center border border-gray-300">
                        {selfieTaken ? (
                          <img src={selfieTaken} alt="Selfie" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        ) : (
                          <div className="text-center text-slate-400 space-y-1">
                            <Camera className="mx-auto animate-pulse" size={28} />
                            <p className="text-[10px]">KAMERA HARDWARE AKTIF</p>
                          </div>
                        )}

                        {gpsSimulated && (
                          <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-0.5 rounded text-[9px] text-emerald-400 font-mono">
                            GPS: {gpsSimulated.lat.toFixed(5)}, {gpsSimulated.lng.toFixed(5)}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2.5 justify-center">
                        {!selfieTaken ? (
                          <button
                            onClick={takeSelfieSnapshot}
                            className="min-h-[48px] bg-primary hover:bg-primary-hover text-white font-extrabold py-3 px-6 rounded-2xl flex items-center gap-2 cursor-pointer shadow-md text-sm transition-all"
                          >
                            <Camera size={16} />
                            Ambil Foto Selfie
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={() => setSelfieTaken(null)}
                              className="min-h-[48px] bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 px-5 rounded-2xl cursor-pointer text-sm transition-all border border-slate-200"
                            >
                              Ulangi Foto
                            </button>
                            <button
                              onClick={handleSubmitCheckIn}
                              disabled={isSubmittingAttendance}
                              className="min-h-[48px] bg-primary hover:bg-primary-hover text-white font-extrabold py-3 px-6 rounded-2xl flex items-center gap-2 cursor-pointer disabled:opacity-50 text-sm shadow-md transition-all"
                            >
                              {isSubmittingAttendance ? 'Mengirim...' : 'Kirim Presensi Masuk'}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={startAttendanceCam}
                      className="w-full min-h-[50px] bg-primary hover:bg-primary-hover text-white font-extrabold py-3.5 px-6 rounded-2xl cursor-pointer shadow-md shadow-primary/10 transition-colors flex items-center justify-center gap-2 text-sm"
                    >
                      <Camera size={18} />
                      Mulai Kamera & Pencarian Sinyal GPS Satelit
                    </button>
                  )
                )}

                {/* RFID METHOD */}
                {attendanceMethod === 'rfid' && (
                  <div className="space-y-4">
                    {rfidScanned ? (
                      <div className="space-y-4">
                        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-start gap-3">
                          <ScanLine className="text-primary shrink-0 mt-0.5" size={20} />
                          <div>
                            <strong className="text-slate-900 block">Kartu RFID Terdeteksi!</strong>
                            <span className="text-[10px] font-mono text-primary block mt-0.5">{rfidCode}</span>
                            {gpsSimulated && (
                              <span className="text-[10px] font-mono text-slate-500 block mt-0.5">
                                GPS Terkunci: {gpsSimulated.lat.toFixed(5)}, {gpsSimulated.lng.toFixed(5)}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setRfidScanned(false)}
                            className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 rounded-xl cursor-pointer"
                          >
                            Ulangi Scan
                          </button>
                          <button
                            onClick={handleSubmitCheckIn}
                            disabled={isSubmittingAttendance}
                            className="flex-1 bg-primary hover:bg-primary-hover text-white font-bold py-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            {isSubmittingAttendance ? 'Memproses...' : 'Konfirmasi Check-In'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
                          isRfidScanning ? 'border-secondary bg-blue-50 animate-pulse' : 'border-gray-300 bg-slate-50'
                        }`}>
                          {isRfidScanning ? (
                            <>
                              <Wifi className="mx-auto text-secondary animate-ping mb-2" size={32} />
                              <p className="text-xs font-bold text-secondary">Mendeteksi Kartu RFID...</p>
                              <p className="text-[10px] text-slate-400 mt-1">Tempelkan kartu RFID ke reader</p>
                            </>
                          ) : (
                            <>
                              <CreditCard className="mx-auto text-slate-400 mb-2" size={32} />
                              <p className="text-xs font-bold text-slate-600">Tap Kartu RFID Anda</p>
                              <p className="text-[10px] text-slate-400 mt-1">Tempelkan kartu ke perangkat reader DLH</p>
                            </>
                          )}
                        </div>
                        <button
                          onClick={handleRfidScan}
                          disabled={isRfidScanning}
                          className="w-full bg-secondary hover:bg-secondary-hover text-white font-bold py-3 rounded-xl cursor-pointer shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                          <ScanLine size={15} />
                          {isRfidScanning ? 'Memindai...' : 'Simulasi Scan Kartu RFID'}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT 3: ACTIVE TASKS LIST */}
      {activeTab === 'tasks' && (
        <div className="space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Task Cards list */}
            <div className="lg:col-span-1 space-y-3">
              <span className="text-xs font-bold text-slate-500 font-mono uppercase tracking-wider block">
                Daftar Tugas Aktif ({myTasks.filter(t => t.status !== 'Selesai').length})
              </span>

              {myTasks.filter(t => t.status !== 'Selesai').length === 0 ? (
                <div className="bg-white p-6 rounded-2xl border border-gray-250 text-center text-slate-400 text-xs">
                  Tidak ada tugas aktif harian.
                </div>
              ) : (
                myTasks.filter(t => t.status !== 'Selesai').map(task => (
                  <div 
                    key={task.id} 
                    onClick={() => setSelectedTaskDetail(task)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer text-xs font-semibold ${
                      selectedTaskDetail?.id === task.id
                        ? 'bg-primary/5 border-primary shadow-sm'
                        : 'bg-white border-gray-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <strong className="text-slate-950 block">{task.tpsName}</strong>
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        task.priority === 'Tinggi' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-500 text-[10px] font-mono mt-1">
                      <span>Status: {task.status}</span>
                      <span>Deadline: {task.deadline}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Right Task Detail focus panel */}
            <div className="lg:col-span-2">
              {selectedTaskDetail ? (
                <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-5 text-xs font-semibold text-slate-600">
                  <div className="flex justify-between items-start border-b border-gray-150 pb-3">
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-900">{selectedTaskDetail.tpsName}</h4>
                      <span className="text-[10px] text-slate-400 block mt-0.5">ID Tugas: {selectedTaskDetail.id}</span>
                    </div>

                    <span className={`px-3 py-1 rounded-xl text-[10px] font-bold ${
                      selectedTaskDetail.status === 'Sedang Dikerjakan' ? 'bg-blue-50 text-secondary border border-blue-150' :
                      selectedTaskDetail.status === 'Dalam Perjalanan' ? 'bg-indigo-50 text-indigo-600 border border-indigo-150' :
                      'bg-slate-100 text-slate-500'
                    }`}>
                      {selectedTaskDetail.status}
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">Instruksi Khusus Koordinator:</span>
                      <p className="text-[11px] text-slate-800 leading-relaxed mt-1 bg-slate-50 p-3 rounded-xl border border-gray-150">
                        {selectedTaskDetail.supervisorNotes}
                      </p>
                    </div>

                    {/* BEFORE PHOTO FIELD */}
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">Bukti Foto Sebelum Pengangkutan (Dinas Satelit):</span>
                      <img 
                        src={selectedTaskDetail.photoBefore} 
                        alt="Kondisi TPS Sebelum" 
                        className="w-40 h-28 rounded-xl object-cover border border-gray-200 mt-1 shadow-xs"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* DYNAMIC ACTION WORKFLOW STEPS */}
                    <div className="pt-4 border-t border-gray-150 space-y-3">
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">Alur Kerja Pengangkutan (Closed-Loop Workflow):</span>
                      
                      {!attendance.checkedIn ? (
                        <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-amber-700 flex gap-2">
                          <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                          <p className="text-[11px] leading-normal font-bold">
                            Peringatan: Silakan lakukan presensi masuk (Check-In) terlebih dahulu di tab 'Presensi GPS' sebelum memulai penugasan ini.
                          </p>
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-3">
                          {selectedTaskDetail.status === 'Menunggu' && (
                            <button
                              onClick={() => handleTaskStatusTransition(selectedTaskDetail.id, 'Diterima')}
                              className="w-full sm:w-auto min-h-[48px] bg-primary hover:bg-primary-hover text-white py-3 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-md text-sm font-bold transition-all"
                            >
                              <Check size={16} />
                              Konfirmasi & Terima Tugas
                            </button>
                          )}

                          {selectedTaskDetail.status === 'Diterima' && (
                            <button
                              onClick={() => handleTaskStatusTransition(selectedTaskDetail.id, 'Dalam Perjalanan')}
                              className="w-full sm:w-auto min-h-[48px] bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-md text-sm font-bold transition-all"
                            >
                              <Truck size={16} />
                              Mulai Jalan Ke Lokasi TPS
                            </button>
                          )}

                          {selectedTaskDetail.status === 'Dalam Perjalanan' && (
                            <button
                              onClick={() => handleTaskStatusTransition(selectedTaskDetail.id, 'Sedang Dikerjakan')}
                              className="w-full sm:w-auto min-h-[48px] bg-secondary hover:bg-secondary-hover text-white py-3 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-md text-sm font-bold transition-all"
                            >
                              <Play size={16} />
                              Tiba di Lokasi & Mulai Keruk
                            </button>
                          )}

                          {selectedTaskDetail.status === 'Sedang Dikerjakan' && (
                            <button
                              onClick={() => openCompletionReport(selectedTaskDetail)}
                              className="w-full sm:w-auto min-h-[48px] bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-6 rounded-2xl flex items-center justify-center gap-2 cursor-pointer shadow-md text-sm font-extrabold transition-all"
                            >
                              <CheckCircle2 size={16} />
                              Selesai & Kirim Laporan Bukti
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white p-10 rounded-3xl border border-gray-200 text-center text-slate-400 text-xs shadow-xs">
                  <ClipboardList className="mx-auto mb-2 text-slate-300" size={32} />
                  Silakan pilih tugas di samping untuk memproses Closed-Loop Workflow.
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* TAB CONTENT 4: OPERATOR COMPLETED LOG */}
      {activeTab === 'history' && (
        <div className="space-y-4 animate-fade-in">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <span className="text-xs font-bold font-mono text-slate-500 uppercase block border-b border-gray-100 pb-2">
              RIWAYAT PENGANGKUTAN SAMPAH YANG TELAH SELESAI
            </span>

            {myTasks.filter(t => t.status === 'Selesai').length === 0 ? (
              <div className="text-center py-10 text-slate-400 font-medium text-xs">
                Belum ada tugas yang diselesaikan hari ini.
              </div>
            ) : (
              <div className="space-y-3">
                {myTasks.filter(t => t.status === 'Selesai').map(task => (
                  <div key={task.id} className="bg-slate-50 p-4 rounded-2xl border border-gray-200 space-y-3 text-xs text-slate-600">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-gray-200/80 pb-2">
                      <div>
                        <strong className="text-slate-900 text-sm font-bold">{task.tpsName}</strong>
                        <span className="text-[10px] text-slate-500 font-semibold block">Diselesaikan Pada: {task.completedAt} WIB</span>
                      </div>
                      <span className="text-[10px] bg-green-50 text-primary border border-green-200 rounded px-2.5 py-0.5 font-bold">
                        TUNTAS - VOLUME DIKOSONGKAN
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-medium">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-mono block">Instruksi Supervisor:</span>
                        <p className="text-[11px] text-slate-800 leading-normal mt-0.5">{task.supervisorNotes}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-mono block">Laporan Hasil Kerja Anda:</span>
                        <p className="text-[11px] text-slate-800 leading-normal mt-0.5">{task.operatorNotes}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}



      {/* COMPLETION REPORT MODAL FORM */}
      {isReportOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-gray-150 text-slate-700">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2.5">
              <h3 className="font-display font-extrabold text-slate-900 text-base flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary" />
                Laporan Hasil Pembersihan TPS
              </h3>
              <button onClick={() => setIsReportOpen(false)} className="text-slate-400 hover:text-slate-900 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={submitCompletionReport} className="space-y-4 text-xs font-semibold">
              <div className="space-y-1">
                <label className="text-slate-600 block">Kondisi Sisa Volume TPS setelah Pengangkutan (%) *</label>
                <select
                  value={reportSisaVolume}
                  onChange={(e) => setReportSisaVolume(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-250 rounded-xl bg-white text-slate-900"
                >
                  <option value="5">Sangat Bersih (Volume sisa 5%)</option>
                  <option value="10">Cukup Bersih (Volume sisa 10%)</option>
                  <option value="15">Sisa Sedikit (Volume sisa 15%)</option>
                  <option value="20">Sisa Sedang (Volume sisa 20%)</option>
                </select>
                <span className="text-[10px] text-slate-400 block mt-1">
                  Volume sensor satelit IoT akan dikoreksi ke nilai ini sebagai bukti penutupan loop dinas.
                </span>
              </div>

              <div className="space-y-1">
                <label className="text-slate-600 block">Catatan/Laporan Lapangan Petugas *</label>
                <textarea
                  required
                  placeholder="Laporkan rincian armada, jumlah ritase, dsb (e.g: Pembersihan tuntas 1 Ritase penuh)"
                  value={reportNotes}
                  onChange={(e) => setReportNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-250 rounded-xl bg-white text-slate-900 h-20"
                />
              </div>

              {/* SIMULATED FOTO SESUDAH UPLOAD */}
              <div className="space-y-1">
                <label className="text-slate-600 block">Foto Selfie Bukti Sesudah Pembersihan *</label>
                <div className="p-4 bg-slate-50 border border-dashed border-gray-300 rounded-xl text-center space-y-1">
                  <Upload className="mx-auto text-primary" size={20} />
                  <span className="text-[11px] text-slate-700 block font-bold">"Most_bukti_after.jpg"</span>
                  <span className="text-[9px] text-slate-400 block">Bukti foto berhasil dilampirkan otomatis</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submittingReport}
                className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-2.5 rounded-xl cursor-pointer shadow-md shadow-primary/10 transition-colors"
              >
                {submittingReport ? 'Mengirim Laporan...' : 'Kirim Laporan & Tutup Loop Tugas'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
