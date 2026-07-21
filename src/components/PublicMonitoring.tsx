import React, { useState, useMemo } from 'react';
import { 
  Search, 
  RefreshCw, 
  SlidersHorizontal, 
  ChevronRight, 
  Map, 
  MapPin, 
  Eye, 
  Info, 
  AlertTriangle 
} from 'lucide-react';
import { TPS } from '../types';

interface PublicMonitoringProps {
  tpsList: TPS[];
  onSelectTps: (id: string) => void;
}

export default function PublicMonitoring({ tpsList, onSelectTps }: PublicMonitoringProps) {
  // Map and Telemetry states
  const [activePin, setActivePin] = useState<TPS | null>(tpsList[0] || null);
  const [mapStatusFilter, setMapStatusFilter] = useState<string>('Semua');

  // Search and Catalog states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('Semua');
  const [selectedStatus, setSelectedStatus] = useState('Semua');
  const [sortBy, setSortBy] = useState<'volume-desc' | 'volume-asc' | 'name-asc' | 'name-desc'>('volume-desc');

  // Unique list of districts for filtering
  const districtsList = useMemo(() => {
    const districts = new Set(tpsList.map(t => t.district));
    return ['Semua', ...Array.from(districts)];
  }, [tpsList]);

  // Map pins mapping logic (scales coordinates onto the simulated tech canvas)
  const mappedPins = useMemo(() => {
    if (tpsList.length === 0) return [];
    
    const lats = tpsList.map(t => t.latitude);
    const lngs = tpsList.map(t => t.longitude);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);

    const latRange = maxLat - minLat || 1;
    const lngRange = maxLng - minLng || 1;

    // Filter pins displayed on map if mapStatusFilter is set
    const pinsToMap = tpsList.filter(t => mapStatusFilter === 'Semua' || t.status === mapStatusFilter);

    return pinsToMap.map(t => {
      // Scale coordinates to 15% - 85% space inside the map frame
      const xPct = 15 + ((t.longitude - minLng) / lngRange) * 70;
      const yPct = 15 + (1 - (t.latitude - minLat) / latRange) * 70;

      return {
        ...t,
        x: `${xPct}%`,
        y: `${yPct}%`
      };
    });
  }, [tpsList, mapStatusFilter]);

  // Catalog filtered and sorted data list
  const filteredTPS = useMemo(() => {
    return tpsList
      .filter((tps) => {
        const matchesSearch = tps.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              tps.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              tps.address.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDistrict = selectedDistrict === 'Semua' || tps.district === selectedDistrict;
        const matchesStatus = selectedStatus === 'Semua' || tps.status === selectedStatus;
        return matchesSearch && matchesDistrict && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'volume-desc') return b.volume - a.volume;
        if (sortBy === 'volume-asc') return a.volume - b.volume;
        if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
        if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
        return 0;
      });
  }, [tpsList, searchQuery, selectedDistrict, selectedStatus, sortBy]);

  return (
    <div className="bg-slate-50 min-h-screen py-10 font-sans text-slate-700" id="public-monitoring-combined-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* SECTION HEADER */}
        <div>
          <span className="text-emerald-600 font-bold text-xs uppercase tracking-widest font-mono">
            REAL-TIME GEOGRAPHIC RADAR
          </span>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-slate-900 tracking-tight mt-1">
            Peta Sebaran & Monitoring Volume TPS
          </h1>
          <p className="text-slate-500 text-xs md:text-sm mt-1">
            Gunakan peta interaktif atau katalog tabel di bawah untuk memantau ketinggian tumpukan sampah di Tempat Penampungan Sementara Kota Bandung secara langsung.
          </p>
        </div>

        {/* PART 1: INTERACTIVE MAP COMPONENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT: MAP PLOT (8 cols) */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-xs p-6 relative overflow-hidden flex flex-col justify-between min-h-[480px]">
            
            {/* Map Filter Controls & Info */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 z-10 border-b border-slate-100 pb-4 mb-4">
              <span className="bg-slate-100 border border-slate-200 px-3 py-1 rounded-full text-[10px] text-slate-500 font-mono flex items-center gap-1.5">
                <Map size={12} className="text-emerald-600 animate-pulse" />
                Vektor Geografis Bandung (WGS84)
              </span>

              {/* Status filter buttons on Map */}
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                <button
                  onClick={() => setMapStatusFilter('Semua')}
                  className={`px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                    mapStatusFilter === 'Semua' 
                      ? 'bg-slate-900 border-slate-900 text-white shadow-xs' 
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Semua ({tpsList.length})
                </button>
                <button
                  onClick={() => setMapStatusFilter('Normal')}
                  className={`px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                    mapStatusFilter === 'Normal' 
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs' 
                      : 'bg-emerald-50/50 border-emerald-200 text-emerald-700 hover:bg-emerald-100/40'
                  }`}
                >
                  Normal ({tpsList.filter(t => t.status === 'Normal').length})
                </button>
                <button
                  onClick={() => setMapStatusFilter('Hampir Penuh')}
                  className={`px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                    mapStatusFilter === 'Hampir Penuh' 
                      ? 'bg-amber-500 border-amber-500 text-white shadow-xs' 
                      : 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100/40'
                  }`}
                >
                  Hampir ({tpsList.filter(t => t.status === 'Hampir Penuh').length})
                </button>
                <button
                  onClick={() => setMapStatusFilter('Penuh')}
                  className={`px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                    mapStatusFilter === 'Penuh' 
                      ? 'bg-rose-600 border-rose-600 text-white shadow-xs' 
                      : 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100/40'
                  }`}
                >
                  Penuh ({tpsList.filter(t => t.status === 'Penuh').length})
                </button>
              </div>
            </div>

            {/* Simulated blueprint coordinate board */}
            <div className="relative w-full h-[320px] md:h-[380px] bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden flex items-center justify-center">
              
              {/* Sci-Fi Blueprint Grids */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1.2px,transparent_1.2px)] [background-size:20px_20px] opacity-60"></div>
              
              {/* Outline map coordinates */}
              <svg className="absolute w-[85%] h-[85%] opacity-20 stroke-slate-500 stroke-2 fill-none stroke-dasharray-[4_4]">
                <path d="M 50,50 L 120,80 L 180,50 L 240,110 L 300,160 L 250,220 L 180,240 L 100,180 Z" />
                <path d="M 180,240 L 250,220 L 350,280 L 300,380 L 200,340 L 150,290 Z" />
              </svg>

              {/* Pin node render list */}
              {mappedPins.map((pin) => {
                const isP = pin.status === 'Penuh';
                const isH = pin.status === 'Hampir Penuh';
                const isActive = activePin?.id === pin.id;

                return (
                  <button
                    key={pin.id}
                    onClick={() => setActivePin(pin)}
                    id={`map-pin-${pin.id}`}
                    className="absolute cursor-pointer transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 focus:outline-hidden group"
                    style={{ left: pin.x, top: pin.y, zIndex: isActive ? 30 : 10 }}
                  >
                    {/* Ring highlight animation */}
                    <span className={`absolute -inset-2.5 rounded-full scale-150 opacity-20 animate-ping ${
                      isP ? 'bg-rose-500' : isH ? 'bg-amber-500' : 'bg-emerald-400'
                    } ${isActive ? 'block' : 'hidden group-hover:block'}`}></span>

                    {/* Pin design */}
                    <div className={`p-1.5 rounded-lg shadow-md border text-white transition-all ${
                      isActive ? 'scale-125' : 'group-hover:scale-110'
                    } ${
                      isP ? 'bg-rose-600 border-rose-400' : 
                      isH ? 'bg-amber-500 border-amber-300' : 
                      'bg-emerald-500 border-emerald-300'
                    }`}>
                      <MapPin size={14} className={isP ? 'animate-bounce' : ''} />
                    </div>

                    {/* Miniature tooltip */}
                    <span className="absolute left-1/2 -translate-x-1/2 top-7 bg-slate-900 text-[9px] font-mono font-bold text-white px-2 py-0.5 rounded shadow-xs border border-slate-700 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-55">
                      {pin.name} ({pin.volume}%)
                    </span>
                  </button>
                );
              })}

              {/* Central Map help badge */}
              <div className="absolute bottom-3 left-3 bg-slate-900/90 text-white p-2.5 rounded-xl border border-slate-800 text-[10px] max-w-xs space-y-1 backdrop-blur-md pointer-events-none">
                <span className="font-bold flex items-center gap-1 text-amber-400">
                  <Info size={11} />
                  PANDUAN NAVIGASI PETA:
                </span>
                <p className="text-slate-400 leading-tight">
                  Pilih salah satu pin di atas untuk memuat diagnostik visual & sensor di panel samping.
                </p>
              </div>
            </div>

            {/* Map Legend Row */}
            <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-500 border-t border-slate-100 pt-3 gap-2">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Normal (&lt;70%)</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Hampir (70%-85%)</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span> Penuh (&gt;85%)</span>
              </div>
              <span className="font-mono text-slate-400 text-[10px]">
                Pin Aktif di Map: {mappedPins.length}
              </span>
            </div>

          </div>

          {/* RIGHT: FLOATING TELEMETRY PANEL (4 cols) */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between">
            {activePin ? (
              <div className="space-y-4 animate-fade-in flex flex-col justify-between h-full">
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-md">
                      Kec. {activePin.district}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                      activePin.status === 'Penuh' ? 'bg-rose-100 text-rose-800' :
                      activePin.status === 'Hampir Penuh' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {activePin.status}
                    </span>
                  </div>
                  
                  <h3 className="font-display font-extrabold text-slate-900 text-lg tracking-tight">
                    {activePin.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {activePin.address}
                  </p>
                </div>

                {/* Progress bars */}
                <div className="space-y-2.5 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-slate-500">Volume Sensor</span>
                    <strong className={`text-xs ${
                      activePin.status === 'Penuh' ? 'text-rose-600' : activePin.status === 'Hampir Penuh' ? 'text-amber-500' : 'text-emerald-600'
                    }`}>{activePin.volume}% Terisi</strong>
                  </div>
                  <div className="h-3 bg-slate-200 rounded-full overflow-hidden p-0.5 border border-slate-200">
                    <div className={`h-full rounded-full transition-all duration-1000 ${
                      activePin.status === 'Penuh' ? 'bg-rose-600' : activePin.status === 'Hampir Penuh' ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} style={{ width: `${activePin.volume}%` }}></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono pt-1">
                    <span>Estimasi Berat: {activePin.currentWeightKg.toLocaleString('id-ID')} kg</span>
                    <span>Kapasitas: {activePin.capacityKg.toLocaleString('id-ID')} kg</span>
                  </div>
                </div>

                {/* CCTV Cam Preview mini block */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Moni-Cam CCTV</span>
                  <div className="bg-slate-900 aspect-video rounded-xl flex flex-col justify-center items-center text-white p-3 border border-slate-800 relative overflow-hidden">
                    {activePin.cctvOnline ? (
                      <>
                        <div className="absolute top-2 left-2 bg-black/60 px-1.5 py-0.5 rounded text-[8px] font-mono text-rose-500 flex items-center gap-1 border border-white/5 z-20">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-ping"></span>
                          <span>LIVE CAMERA</span>
                        </div>
                        {/* Simulation Screen Overlay */}
                        <div className="absolute inset-0 bg-slate-950/20 pointer-events-none"></div>
                        <Eye size={24} className="text-slate-500 animate-pulse" />
                        <span className="text-[10px] text-slate-400 mt-1 font-mono">Camera HD Active</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={20} className="text-rose-500" />
                        <span className="text-[10px] text-rose-300 mt-1 font-mono">Camera Offline</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Redirect Button */}
                <button
                  onClick={() => onSelectTps(activePin.id)}
                  id="map-detail-redirect-btn"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-center py-2.5 rounded-xl text-xs font-bold shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                >
                  Pantau Detail Telemetri Lengkap
                  <ChevronRight size={14} />
                </button>

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 text-slate-400">
                <MapPin size={42} className="text-slate-300 animate-pulse" />
                <div>
                  <h4 className="font-display font-bold text-slate-700 text-sm md:text-base">Pilih Titik TPS</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">
                    Arahkan kursor Anda ke dalam peta dan klik salah satu pin penanda geografis untuk membaca telemetri volume secara instan.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* PART 2: CATALOG SEARCH & LIVE LIST (BOTTOM GRID) */}
        <div className="space-y-6">
          
          {/* Subtitle / Divider text */}
          <div className="border-t border-slate-200 pt-8">
            <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 tracking-tight">
              Katalog Pencarian TPS Seluruh Wilayah
            </h2>
            <p className="text-slate-500 text-xs mt-1">
              Filter berdasarkan kecamatan atau status tertentu untuk melakukan inspeksi menyeluruh.
            </p>
          </div>

          {/* Search, Filters, and Sorting Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              
              {/* Search Input (Takes 5 cols) */}
              <div className="relative md:col-span-5">
                <Search className="absolute left-3.5 top-3 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Cari nama TPS atau alamat..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  id="search-tps-input"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/35 bg-slate-50/50"
                />
              </div>

              {/* Filter District Dropdown (Takes 2 cols) */}
              <div className="md:col-span-2 relative">
                <select
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  id="filter-district-select"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm focus:outline-hidden focus:border-emerald-500 bg-slate-50/50 appearance-none cursor-pointer"
                >
                  <option value="Semua">📌 Semua Kecamatan</option>
                  {districtsList.filter(d => d !== 'Semua').map(dist => (
                    <option key={dist} value={dist}>{dist}</option>
                  ))}
                </select>
              </div>

              {/* Filter Status Dropdown (Takes 2.5 cols) */}
              <div className="md:col-span-2.5">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  id="filter-status-select"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm focus:outline-hidden focus:border-emerald-500 bg-slate-50/50 appearance-none cursor-pointer"
                >
                  <option value="Semua">📊 Semua Status</option>
                  <option value="Normal">🟢 Normal (&lt; 70%)</option>
                  <option value="Hampir Penuh">🟡 Hampir Penuh (70% - 85%)</option>
                  <option value="Penuh">🔴 Penuh (&gt; 85%)</option>
                </select>
              </div>

              {/* Sort Dropdown (Takes 2.5 cols) */}
              <div className="md:col-span-2.5">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  id="sort-tps-select"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm focus:outline-hidden focus:border-emerald-500 bg-slate-50/50 appearance-none cursor-pointer"
                >
                  <option value="volume-desc">📈 Volume Tertinggi</option>
                  <option value="volume-asc">📉 Volume Terendah</option>
                  <option value="name-asc">🔤 Nama A - Z</option>
                  <option value="name-desc">🔤 Nama Z - A</option>
                </select>
              </div>

            </div>

            {/* Quick Counter Row */}
            <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-3">
              <div>
                Menampilkan <span className="font-semibold text-slate-900">{filteredTPS.length}</span> dari <span className="font-semibold text-slate-900">{tpsList.length}</span> TPS Kota Bandung.
              </div>
              {(selectedDistrict !== 'Semua' || selectedStatus !== 'Semua' || searchQuery !== '') && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedDistrict('Semua');
                    setSelectedStatus('Semua');
                    setSortBy('volume-desc');
                  }}
                  className="text-emerald-600 hover:text-emerald-700 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw size={12} />
                  Reset Semua Filter
                </button>
              )}
            </div>
          </div>

          {/* TPS Cards Grid */}
          {filteredTPS.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 py-16 text-center max-w-xl mx-auto px-4">
              <SlidersHorizontal className="mx-auto text-slate-350 mb-3" size={36} />
              <h3 className="font-display font-bold text-slate-800 text-lg">Tidak ada TPS ditemukan</h3>
              <p className="text-slate-500 text-xs mt-1">Coba ubah kata pencarian atau sesuaikan pilihan filter kecamatan dan status Anda.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTPS.map((tps) => {
                const isPenuh = tps.status === 'Penuh';
                const isHampir = tps.status === 'Hampir Penuh';
                
                return (
                  <div 
                    key={tps.id}
                    id={`tps-card-${tps.id}`}
                    className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden group"
                  >
                    {/* Subtle Accent Stripe */}
                    <div className={`absolute top-0 left-0 w-full h-1.5 ${
                      isPenuh ? 'bg-rose-600' : isHampir ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}></div>

                    <div>
                      {/* Header info */}
                      <div className="flex justify-between items-start mb-3 pt-1">
                        <span className="bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-md text-[10px] font-mono border border-slate-150">
                          Kec. {tps.district}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase ${
                          isPenuh ? 'bg-rose-55 text-rose-700 border border-rose-200' : 
                          isHampir ? 'bg-amber-55 text-amber-700 border border-amber-200' : 
                          'bg-emerald-55 text-emerald-700 border border-emerald-200'
                        }`}>
                          {tps.status}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-display font-extrabold text-slate-900 text-base md:text-lg mb-1 tracking-tight group-hover:text-emerald-600 transition-colors">
                        {tps.name}
                      </h3>
                      <p className="text-slate-500 text-xs mb-5 line-clamp-1">{tps.address}</p>

                      {/* Volume Bar Gauge */}
                      <div className="space-y-2 mb-6">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-500">Volume Sampah</span>
                          <span className={`font-bold ${isPenuh ? 'text-rose-600' : isHampir ? 'text-amber-500' : 'text-emerald-600'}`}>
                            {tps.volume}%
                          </span>
                        </div>
                        <div className="h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/50">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${
                              isPenuh ? 'bg-rose-600' : isHampir ? 'bg-amber-500' : 'bg-emerald-500'
                            }`}
                            style={{ width: `${tps.volume}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                          <span>Kapasitas: {tps.capacityKg.toLocaleString('id-ID')} kg</span>
                          <span>Berat: {tps.currentWeightKg.toLocaleString('id-ID')} kg</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Bottom CTA */}
                    <div className="pt-4 border-t border-slate-150 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-400">Update: {tps.lastUpdate}</span>
                      <button
                        onClick={() => onSelectTps(tps.id)}
                        id={`tps-detail-btn-${tps.id}`}
                        className="bg-emerald-55 text-emerald-700 font-bold px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-1 group-hover:bg-emerald-600 group-hover:text-white transition-all cursor-pointer"
                      >
                        Detail TPS
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
