import React, { useState, useEffect } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  ArrowLeft as ArrowLeftIcon, Video as VideoIcon, ShieldAlert as ShieldAlertIcon, 
  Calendar as CalendarIcon, RefreshCw as RefreshCwIcon, MapPin as MapPinIcon, 
  Settings as SettingsIcon, Wifi as WifiIcon, Download as DownloadIcon, 
  ChevronRight as ChevronRightIcon, Activity as ActivityIcon, Image as ImageIcon 
} from 'lucide-react';
import { TPS } from '../types';

interface TPSDetailViewProps {
  tps: TPS;
  onBack: () => void;
}

export default function TPSDetailView({ tps, onBack }: TPSDetailViewProps) {
  const [cctvQuality, setCctvQuality] = useState<'HD' | 'SD'>('HD');
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);
  const [tickTime, setTickTime] = useState(new Date().toLocaleTimeString('id-ID'));
  const [mockCctvOnline, setMockCctvOnline] = useState(tps.cctvOnline);

  // Tick the clock for live CCTV visual simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTickTime(new Date().toLocaleTimeString('id-ID'));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const runDiagnostic = () => {
    setIsDiagnosticRunning(true);
    setTimeout(() => {
      setIsDiagnosticRunning(false);
      alert(`Diagnostik kamera ${tps.name} selesai. Status: ${mockCctvOnline ? 'Operational HD' : 'Signal Loss Detected'}`);
    }, 2000);
  };

  const isPenuh = tps.status === 'Penuh';
  const isHampir = tps.status === 'Hampir Penuh';

  return (
    <div className="bg-slate-50 min-h-screen py-8 font-sans text-slate-700" id="tps-detail-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation & Title */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            id="back-to-list-btn"
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-emerald-600 font-semibold text-xs md:text-sm cursor-pointer"
          >
            <ArrowLeftIcon size={16} />
            Kembali ke Katalog TPS
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-mono">Last updated: {tps.lastUpdate}</span>
            <button 
              onClick={() => window.location.reload()}
              className="p-1.5 rounded-lg border border-slate-200 bg-white hover:text-emerald-600 cursor-pointer"
              title="Refresh Data"
            >
              <RefreshCwIcon size={14} className="animate-pulse" />
            </button>
          </div>
        </div>

        {/* TPS Profile Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-0.5 rounded-full text-xs font-semibold">
                  Kecamatan {tps.district}
                </span>
                <span className={`px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                  isPenuh ? 'bg-rose-100 text-rose-800' : isHampir ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  Status: {tps.status}
                </span>
              </div>
              <h1 className="text-xl md:text-3xl font-display font-bold text-slate-900 tracking-tight">
                {tps.name}
              </h1>
              <p className="text-slate-500 text-xs md:text-sm flex items-center gap-1">
                <MapPinIcon size={14} className="text-slate-400 shrink-0" />
                {tps.address}
              </p>
            </div>

            {/* Quick KPI stats */}
            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-150 w-full md:w-auto">
              <div>
                <span className="text-[10px] uppercase text-slate-500 block">Kapasitas Maksimal</span>
                <span className="font-display font-extrabold text-base text-slate-900">{tps.capacityKg.toLocaleString('id-ID')} kg</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-slate-500 block">Berat Sampah Saat Ini</span>
                <span className="font-display font-extrabold text-base text-emerald-600">{tps.currentWeightKg.toLocaleString('id-ID')} kg</span>
              </div>
            </div>
          </div>
        </div>

        {/* GRID LAYOUT: CCTV & METRICS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          
          {/* LEFT: LIVE CCTV (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between">
            <div className="p-4 border-b border-slate-150 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-2">
                <VideoIcon className={`text-rose-600 ${mockCctvOnline ? 'animate-pulse' : ''}`} size={18} />
                <span className="font-display font-bold text-sm text-slate-900">Moni-Cam CCTV Live Feed</span>
              </div>
              <div className="flex items-center gap-2">
                {/* Quality Toggle */}
                <button
                  onClick={() => setCctvQuality(cctvQuality === 'HD' ? 'SD' : 'HD')}
                  className="px-2 py-1 rounded-md border border-slate-200 bg-white hover:border-emerald-500 text-[10px] font-bold cursor-pointer"
                >
                  Quality: {cctvQuality}
                </button>
                {/* Switch Camera Link */}
                <button
                  onClick={() => setMockCctvOnline(!mockCctvOnline)}
                  className="px-2 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-[10px] font-bold cursor-pointer text-slate-600"
                >
                  Simulate {mockCctvOnline ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            </div>

            {/* Video Canvas Container */}
            <div className="relative aspect-video bg-slate-950 flex flex-col justify-center items-center text-white p-4">
              {mockCctvOnline ? (
                <>
                  {/* Mock live camera static graphic with visual details */}
                  <div className="absolute inset-0 opacity-40 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%]"></div>
                  
                  {/* Blinking recording indicator */}
                  <div className="absolute top-4 left-4 bg-black/60 px-2.5 py-1 rounded-md text-[10px] font-mono tracking-wider flex items-center gap-1.5 border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping"></span>
                    <span className="font-extrabold text-rose-500">REC ● LIVE</span>
                  </div>

                  {/* Camera parameters metadata */}
                  <div className="absolute top-4 right-4 bg-black/60 px-2.5 py-1 rounded-md text-[10px] font-mono tracking-wide text-emerald-400 border border-emerald-500/10">
                    FPS: {tps.cctvFps} | {cctvQuality === 'HD' ? '1080p' : '480p'}
                  </div>

                  {/* Inner Simulation graphic */}
                  <div className="text-center space-y-4 max-w-sm relative z-10 p-6 rounded-2xl bg-slate-900/80 border border-white/5 backdrop-blur-xs">
                    <VideoIcon size={42} className="mx-auto text-emerald-400 animate-bounce" />
                    <div className="space-y-1">
                      <span className="text-xs text-slate-400 uppercase tracking-widest font-mono">Simulasi Visual Kamera</span>
                      <h4 className="font-display font-bold text-sm text-white">{tps.name}</h4>
                      <p className="text-[11px] text-slate-500">Tumpukan bak pemampangan terdeteksi kondusif.</p>
                    </div>
                    {/* Simulated live visual indicator bar */}
                    <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div className={`h-full ${isPenuh ? 'bg-rose-500' : isHampir ? 'bg-amber-400' : 'bg-emerald-400'}`} style={{ width: `${tps.volume}%` }}></div>
                    </div>
                  </div>

                  {/* Bottom overlay metadata info */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[10px] font-mono bg-black/65 px-3 py-1.5 rounded-lg text-slate-400">
                    <span>DLH-BANDUNG-CAM-ID: #{tps.id.toUpperCase()}</span>
                    <span>{tickTime}</span>
                  </div>
                </>
              ) : (
                <div className="text-center p-6 space-y-3">
                  <ShieldAlertIcon size={48} className="mx-auto text-rose-500 animate-pulse" />
                  <h4 className="font-bold text-slate-200">Kamera CCTV Offline</h4>
                  <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                    Terjadi gangguan transmisi sinyal nirkabel atau matinya daya listrik di titik lokasi TPS. Hubungi bagian teknis.
                  </p>
                </div>
              )}
            </div>

            {/* Diagnostics Controls footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-150 flex flex-wrap justify-between items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <WifiIcon className={mockCctvOnline ? 'text-emerald-500' : 'text-slate-400'} size={14} />
                <span>Status Koneksi Perangkat: <strong>{mockCctvOnline ? tps.cctvStatus : 'Offline'}</strong></span>
              </div>
              <button
                onClick={runDiagnostic}
                disabled={isDiagnosticRunning}
                className="bg-white hover:bg-slate-100 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 font-semibold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1 cursor-pointer transition-colors"
              >
                <SettingsIcon size={12} className={isDiagnosticRunning ? 'animate-spin' : ''} />
                {isDiagnosticRunning ? 'Menjalankan Diagnostik...' : 'Uji Diagnostik Kamera'}
              </button>
            </div>
          </div>

          {/* RIGHT: REAL-TIME GAUGE & MAP LOCATION (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Volume Status Circle */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs text-center flex flex-col justify-between items-center h-64">
              <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-500">Volume Pengukuran Terkini</span>
              
              <div className="relative w-36 h-36 flex items-center justify-center">
                {/* Simulated circle SVG */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r="54"
                    className="stroke-slate-100 fill-none"
                    strokeWidth="12"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r="54"
                    className={`fill-none transition-all duration-1000 ${
                      isPenuh ? 'stroke-rose-600' : isHampir ? 'stroke-amber-500' : 'stroke-emerald-500'
                    }`}
                    strokeWidth="12"
                    strokeDasharray={339.3}
                    strokeDashoffset={339.3 - (339.3 * tps.volume) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                {/* Value centered */}
                <div className="absolute text-center">
                  <span className="font-display font-extrabold text-3xl text-slate-900 block tracking-tight">{tps.volume}%</span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${
                    isPenuh ? 'text-rose-600' : isHampir ? 'text-amber-500' : 'text-emerald-600'
                  }`}>{tps.status}</span>
                </div>
              </div>

              <div className="text-xs text-slate-500">
                Peringatan otomatis dikirimkan ke dinas saat tingkat kepenuhan &gt; 85%.
              </div>
            </div>

            {/* GPS Map Coordinates Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <span className="font-display font-bold text-xs uppercase tracking-wider text-slate-500 block mb-3">Koordinat Lokasi Peta GPS</span>
              
              <div className="flex gap-4 items-center">
                {/* Mock GPS Map Drawing */}
                <div className="w-24 h-24 bg-slate-100 rounded-xl border border-slate-200 shrink-0 relative overflow-hidden flex items-center justify-center">
                  {/* Draw grid lines */}
                  <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:12px_12px] opacity-60"></div>
                  {/* Central coordinate node */}
                  <div className="absolute w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow-md animate-bounce"></div>
                </div>
                
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-sans">Kecamatan Wilayah</span>
                    <strong className="text-slate-900">{tps.district}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-sans">Lintang (Latitude)</span>
                    <strong className="text-slate-900">{tps.latitude}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-sans">Bujur (Longitude)</span>
                    <strong className="text-slate-900">{tps.longitude}</strong>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* BOTTOM: GRAPHIC VOLUME HISTORY (Using Recharts) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Historical Trend Chart (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <div>
                <h3 className="font-display font-bold text-base text-slate-900">Grafik Trend Pengukuran Volume Sampah</h3>
                <p className="text-xs text-slate-500">Perkembangan persentase volume terisi dari jam ke jam (Interval 2 jam terakhir).</p>
              </div>
              <div className="flex items-center gap-1 text-[10px] bg-slate-100 px-2 py-1 rounded-lg text-slate-500 font-mono">
                <CalendarIcon size={12} />
                <span>Hari Ini</span>
              </div>
            </div>

            {/* Recharts Container */}
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={tps.historicalVolume}
                  margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={isPenuh ? '#e11d48' : isHampir ? '#f59e0b' : '#10b981'} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={isPenuh ? '#e11d48' : isHampir ? '#f59e0b' : '#10b981'} stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="time" 
                    tickLine={false} 
                    axisLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'monospace' }} 
                  />
                  <YAxis 
                    domain={[0, 100]} 
                    tickLine={false} 
                    axisLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'monospace' }} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '11px', fontFamily: 'sans-serif' }}
                    labelStyle={{ fontWeight: 'bold', marginBottom: '4px', color: '#10b981' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="volume" 
                    stroke={isPenuh ? '#e11d48' : isHampir ? '#f59e0b' : '#10b981'} 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorVolume)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Alert logs and activities feed (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-base text-slate-900 mb-4">Alarm Sistem & Log Kejadian</h3>
              
              <div className="space-y-3.5">
                {tps.activeAlerts.length === 0 ? (
                  <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-center space-y-1">
                    <span className="text-emerald-700 font-bold text-xs block">Device Status Normal</span>
                    <p className="text-[10px] text-slate-500">Tidak ada alarm aktif di lokasi ini saat ini.</p>
                  </div>
                ) : (
                  tps.activeAlerts.map((alertMsg, index) => (
                    <div key={index} className="flex gap-2.5 p-3 rounded-xl border border-rose-150 bg-rose-50 text-xs">
                      <ShieldAlertIcon size={16} className="text-rose-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-rose-950 block">ALARM CRITICAL</strong>
                        <span className="text-slate-600">{alertMsg}</span>
                      </div>
                    </div>
                  ))
                )}

                {/* Simulated Log Feed */}
                <div className="space-y-2 mt-4 pt-4 border-t border-slate-100">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Log Aktivitas Terakhir</span>
                  <div className="space-y-2 font-mono text-[10px] text-slate-500">
                    <div className="flex justify-between">
                      <span>18:00 - Data Terkirim</span>
                      <span className="text-slate-400">{tps.volume}% terisi</span>
                    </div>
                    <div className="flex justify-between">
                      <span>14:00 - Pemadatan Lokasi</span>
                      <span className="text-emerald-500">Sukses</span>
                    </div>
                    <div className="flex justify-between">
                      <span>08:00 - Sinyal Pemancar</span>
                      <span className="text-slate-400">98% Ping</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 text-center">
              <button
                onClick={() => alert(`Pengunduhan data rekapan historis ${tps.name} sukses diekspor!`)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 cursor-pointer"
              >
                <DownloadIcon size={12} />
                Ekspor Riwayat (.CSV)
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
