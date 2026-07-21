import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  EyeOff, 
  Lock, 
  Mail, 
  ShieldAlert, 
  CheckCircle, 
  UserPlus, 
  LogIn, 
  User, 
  Sparkles, 
  ArrowRight,
  Globe,
  HelpCircle,
  ShieldCheck
} from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: (email: string, role: 'Super Admin' | 'Supervisor' | 'Operator', remember?: boolean) => void;
}

export default function LoginView({ onLoginSuccess }: LoginViewProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register' | 'forgot'>('login');
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkSize = () => setIsDesktop(window.innerWidth >= 1024);
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);
  
  // Login states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Register states
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<'Super Admin' | 'Supervisor' | 'Operator'>('Operator');
  const [regSuccess, setRegSuccess] = useState(false);

  // Forgot password states
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // Pre-configured credential tokens
  const demoOperatorEmail = 'operator@dlh.bandung.go.id';
  const demoAdminEmail = 'admin@dlh.bandung.go.id';
  const demoSupervisorEmail = 'supervisor@dlh.bandung.go.id';
  const demoPassword = 'bandungjuara';

  // Simulated local storage list of registered accounts
  const [registeredUsers, setRegisteredUsers] = useState<{email: string, pass: string, role: 'Super Admin' | 'Supervisor' | 'Operator'}[]>([
    { email: demoOperatorEmail, pass: demoPassword, role: 'Operator' },
    { email: demoAdminEmail, pass: demoPassword, role: 'Super Admin' },
    { email: demoSupervisorEmail, pass: demoPassword, role: 'Supervisor' }
  ]);

  // Pre-fill email from saved session
  useEffect(() => {
    try {
      const savedSession = localStorage.getItem('wasteye_session');
      if (savedSession) {
        const session = JSON.parse(savedSession);
        if (session.email) {
          setEmail(session.email);
          setRememberMe(true);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Email format validation
    if (!email || !password) {
      setErrorMessage('Mohon lengkapi email dan kata sandi Anda.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage('Format email tidak valid. Harap gunakan format email yang benar.');
      return;
    }

    if (password.length < 5) {
      setErrorMessage('Kata sandi harus minimal 5 karakter.');
      return;
    }

    setIsLoading(true);

    // Simulate network delay for premium SaaS feel
    setTimeout(() => {
      // Find in the simulated registered user list
      const foundUser = registeredUsers.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.pass === password
      );

      setIsLoading(false);

      if (foundUser) {
        onLoginSuccess(foundUser.email, foundUser.role, rememberMe);
      } else {
        setErrorMessage('Kredensial salah. Gunakan salah satu akun demo di bawah atau daftarkan akun baru.');
      }
    }, 1200);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!regName || !regEmail || !regPassword) {
      setErrorMessage('Mohon lengkapi seluruh field pendaftaran.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(regEmail)) {
      setErrorMessage('Format email pendaftaran tidak valid.');
      return;
    }

    if (regPassword.length < 5) {
      setErrorMessage('Kata sandi pendaftaran harus minimal 5 karakter.');
      return;
    }

    // Check if user already exists
    const userExists = registeredUsers.some(u => u.email.toLowerCase() === regEmail.toLowerCase());
    if (userExists) {
      setErrorMessage('Email sudah terdaftar di sistem WastEye.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      // Add to simulated users list
      const newUser = {
        email: regEmail,
        pass: regPassword,
        role: regRole
      };

      setRegisteredUsers(prev => [...prev, newUser]);
      setRegSuccess(true);
      setIsLoading(false);
      
      setTimeout(() => {
        setRegSuccess(false);
        setActiveTab('login');
        setEmail(regEmail);
        setPassword(regPassword);
        setRegName('');
        setRegEmail('');
        setRegPassword('');
      }, 1500);
    }, 1000);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setIsLoading(true);
    setErrorMessage('');
    
    setTimeout(() => {
      setIsLoading(false);
      setForgotSuccess(true);
      setTimeout(() => {
        setForgotSuccess(false);
        setActiveTab('login');
        setForgotEmail('');
      }, 2500);
    }, 1000);
  };

  const autofillCredential = (role: 'Super Admin' | 'Supervisor' | 'Operator') => {
    setErrorMessage('');
    if (role === 'Super Admin') {
      setEmail(demoAdminEmail);
    } else if (role === 'Supervisor') {
      setEmail(demoSupervisorEmail);
    } else {
      setEmail(demoOperatorEmail);
    }
    setPassword(demoPassword);
    
    // Add micro feedback
    const originalText = document.getElementById(`btn-${role}`);
    if (originalText) {
      const prevContent = originalText.innerHTML;
      originalText.innerHTML = '✓ Terisi';
      setTimeout(() => {
        if (originalText) {
          originalText.innerHTML = prevContent;
        }
      }, 1000);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center py-10 px-4 sm:px-6 lg:px-8 font-sans bg-white overflow-hidden" id="login-page">
      {/* Dynamic ambient blur blobs optimized for a premium look on a clean white background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] opacity-40" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[150px] opacity-35" />
        <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-green-400/5 rounded-full blur-[90px] opacity-30" />
      </div>

      {/* Main Container Card: Styled precisely with exact left/right split and gorgeous rounded corners */}
      <div className="relative z-10 w-full max-w-5xl bg-[#11321d] rounded-[32px] shadow-[0_24px_60px_rgba(15,35,22,0.12)] border border-slate-100 overflow-hidden transition-all duration-500">
        <div className="flex flex-col lg:flex-row min-h-[580px]">
          
          {/* LEFT SECTION (White Background, Beautiful Asymmetric Wave Fluid Separator & Custom Smart Waste Vector Illustration) */}
          <div className="relative lg:w-1/2 bg-white p-8 sm:p-12 flex flex-col justify-between overflow-hidden">
            
            {/* Fluid Asymmetric Wave Shape on Desktop (visible on large screens, wraps elegantly) */}
            <div className="hidden lg:block absolute top-0 right-0 h-full w-[120px] translate-x-[59px] z-10 pointer-events-none">
              <svg className="h-full w-full text-[#11321d] fill-current" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0,0 Q60,30 20,60 T0,100 L100,100 L100,0 Z" />
              </svg>
            </div>

            {/* Top Logo / Brand Info */}
            <div className="relative z-20 flex items-center gap-3 animate-fade-in">
              <div className="bg-[#1E4D2B] text-white p-2.5 rounded-xl shadow-md shadow-[#1E4D2B]/20">
                <Eye size={22} className="text-emerald-300" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight leading-none">
                    Wast<span className="text-[#1E4D2B]">Eye</span>
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-[9px] font-bold text-[#1E4D2B] uppercase tracking-wide border border-emerald-100">
                    v2.5
                  </span>
                </div>
                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-mono mt-0.5">
                  Kota Bandung DLH Portal
                </p>
              </div>
            </div>

            {/* Custom Modern Vector Illustration (Replacing Maranatha's Christmas tree with a beautiful, professional WastEye visual) */}
            <div className="relative z-10 my-8 flex items-center justify-center flex-1 animate-fade-in max-w-xs sm:max-w-md mx-auto">
              <div className="absolute w-[260px] h-[260px] bg-emerald-50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
              
              <svg viewBox="0 0 500 500" className="w-full max-h-[300px] relative z-20" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Floating Soft Ambient Bubbles */}
                <circle cx="90" cy="110" r="16" fill="#A7F3D0" opacity="0.6" />
                <circle cx="410" cy="150" r="22" fill="#D1FAE5" opacity="0.8" />
                <circle cx="390" cy="350" r="12" fill="#E0F2FE" opacity="0.7" />
                <circle cx="100" cy="390" r="25" fill="#F0FDF4" opacity="0.9" />

                {/* Ground platform with elegant shadow */}
                <ellipse cx="250" cy="400" rx="170" ry="30" fill="url(#ground-grad)" />
                <ellipse cx="250" cy="395" rx="150" ry="22" fill="#E6F4EA" />

                {/* Leafy Organic Shapes representing Clean Green Environment (Maranatha reference vibe but smart city) */}
                <path d="M120 400C120 300 170 240 210 240C250 240 250 300 250 400Z" fill="#34D399" opacity="0.3" />
                <path d="M290 400C290 320 330 260 360 260C390 260 400 320 400 400Z" fill="#059669" opacity="0.2" />

                {/* Clean Smart Tree in the Center (Maranatha Tree direct beautiful replacement) */}
                <g id="smart-tree">
                  {/* Trunk */}
                  <path d="M245 395 L255 395 L255 290 L245 290 Z" fill="#78350F" />
                  {/* Leaves layer 1 */}
                  <path d="M250 140 L340 280 L160 280 Z" fill="#10B981" />
                  {/* Leaves layer 2 */}
                  <path d="M250 170 L320 290 L180 290 Z" fill="#059669" />
                  {/* Leaves layer 3 */}
                  <path d="M250 200 L300 305 L200 305 Z" fill="#047857" />
                  
                  {/* Glowing smart data nodes on the tree (IoT concept) */}
                  <circle cx="250" cy="160" r="6" fill="#38BDF8" className="animate-ping" style={{ transformOrigin: '250px 160px' }} />
                  <circle cx="250" cy="160" r="5" fill="#38BDF8" />
                  
                  <circle cx="215" cy="245" r="5" fill="#F59E0B" />
                  <circle cx="285" cy="245" r="5" fill="#10B981" />
                  <circle cx="250" cy="225" r="5" fill="#EF4444" />
                  <circle cx="230" cy="275" r="5" fill="#38BDF8" />
                  <circle cx="270" cy="275" r="5" fill="#10B981" />
                </g>

                {/* IoT Signal Transmissions */}
                <path d="M 250 140 Q 200 90 140 130" stroke="#34D399" strokeWidth="2" strokeDasharray="5 5" className="animate-pulse" />
                <path d="M 250 140 Q 300 90 360 110" stroke="#38BDF8" strokeWidth="2" strokeDasharray="5 5" className="animate-pulse" />

                {/* Futuristic Smart Trash Bin with Level Sensor Gauge */}
                <g id="smart-bin" transform="translate(110, 270)">
                  {/* Bin body */}
                  <rect x="15" y="40" width="55" height="80" rx="10" fill="#374151" />
                  {/* Lid */}
                  <rect x="10" y="32" width="65" height="10" rx="4" fill="#4B5563" />
                  {/* Green Front Plate */}
                  <rect x="22" y="52" width="41" height="58" rx="6" fill="#1E4D2B" />
                  {/* Holographic Wi-Fi Signal Symbol */}
                  <circle cx="42" cy="72" r="10" fill="#10B981" opacity="0.2" />
                  <path d="M37 70 Q42 66 47 70" stroke="#10B981" strokeWidth="2" strokeLinecap="round" fill="none" />
                  <path d="M34 74 Q42 68 50 74" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                  {/* Digital Fill Level Gauge */}
                  <rect x="28" y="94" width="28" height="8" rx="3" fill="#1F2937" />
                  <rect x="30" y="96" width="20" height="4" rx="2" fill="#10B981" />
                </g>

                {/* Mini Smart Dispatching Agent Figure (Maranatha worker placement) */}
                <g id="operator-figure" transform="translate(320, 280)">
                  {/* Body & legs */}
                  <path d="M40 70 L48 115 M40 70 L32 115" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
                  <rect x="28" y="40" width="24" height="35" rx="8" fill="#0284C7" />
                  {/* Vest */}
                  <rect x="31" y="44" width="18" height="28" rx="4" fill="#F59E0B" />
                  <line x1="31" y1="52" x2="49" y2="52" stroke="#FFFFFF" strokeWidth="2" />
                  <line x1="31" y1="60" x2="49" y2="60" stroke="#FFFFFF" strokeWidth="2" />
                  {/* Head & Cap */}
                  <circle cx="40" cy="26" r="10" fill="#FDBA74" />
                  <path d="M32 20 Q40 14 48 20" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" fill="none" />
                  {/* Arm pointing to the smart bin */}
                  <path d="M32 48 Q10 40 5 45" stroke="#FDBA74" strokeWidth="4.5" strokeLinecap="round" fill="none" />
                </g>

                {/* Custom Gradient Definitions */}
                <defs>
                  <radialGradient id="ground-grad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0" />
                  </radialGradient>
                </defs>
              </svg>
            </div>

            {/* Left Section Footer / Copyright */}
            <div className="relative z-20 flex flex-col sm:flex-row justify-between items-center pt-4 border-t border-slate-100 text-[10px] text-slate-400 font-semibold gap-2">
              <span>© 2026 Universitas Kristen Maranatha & DLH Bandung</span>
              <span className="flex items-center gap-1">
                <Globe size={11} className="text-slate-300" />
                Powered by SmartCity NOC
              </span>
            </div>
          </div>

          {/* RIGHT SECTION (Deep Elegant Green Background with sleek translucent form elements) */}
          <div className="lg:w-1/2 p-8 sm:p-12 flex flex-col justify-between bg-gradient-to-br from-[#11321d] via-[#0d2717] to-[#07190e] text-white">
            
            {/* Form Header */}
            <div className="space-y-2 mb-6">
              <AnimatePresence mode="wait">
                {activeTab === 'login' && (
                  <motion.div
                    key="title-login"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.15 }}
                  >
                    <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans">
                      Masuk Sistem
                    </h2>
                    <p className="text-emerald-400/85 text-xs font-medium">
                      Sistem Pemantauan Volume TPS & Dispatching Armada Pintar
                    </p>
                  </motion.div>
                )}
                {activeTab === 'register' && (
                  <motion.div
                    key="title-register"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.15 }}
                  >
                    <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans">
                      Daftar Akun
                    </h2>
                    <p className="text-emerald-400/85 text-xs font-medium">
                      Daftarkan akun petugas baru di Dinas Lingkungan Hidup
                    </p>
                  </motion.div>
                )}
                {activeTab === 'forgot' && (
                  <motion.div
                    key="title-forgot"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.15 }}
                  >
                    <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans">
                      Pulihkan Sandi
                    </h2>
                    <p className="text-emerald-400/85 text-xs font-medium">
                      Atur ulang kata sandi email dinas Anda yang terdaftar
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Error Message banner styled to stand out elegantly */}
            {errorMessage && (
              <div className="flex gap-2.5 p-4 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-xs text-orange-200 animate-fade-in shadow-md mb-6" id="login-error-banner">
                <ShieldAlert size={16} className="shrink-0 text-orange-400 mt-0.5 animate-bounce" />
                <span className="font-semibold leading-relaxed">{errorMessage}</span>
              </div>
            )}

            {/* Interactive Forms with Smooth Height & Tab transitions */}
            <div className="flex-1 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {activeTab === 'login' && (
                  <motion.form
                    key="form-login"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleLoginSubmit}
                    className="space-y-5"
                    id="login-form"
                  >
                    {/* Username/Email Input */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-300 uppercase tracking-widest block font-mono">
                        Email Dinas Terdaftar
                      </label>
                      <div className="relative group">
                        <div className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-emerald-400 transition-colors">
                          <Mail size={16} />
                        </div>
                        <input
                          type="email"
                          required
                          placeholder="nama@dlh.bandung.go.id"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          id="login-email-input"
                          className="w-full pl-11 pr-4 py-3.5 rounded-full bg-black/25 focus:bg-black/40 border border-white/10 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10 text-xs text-white placeholder-slate-400/75 font-semibold transition-all focus:outline-hidden"
                        />
                      </div>
                    </div>

                    {/* Password Input */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="text-[11px] font-bold text-slate-300 uppercase tracking-widest block font-mono">
                          Kata Sandi
                        </label>
                      </div>
                      <div className="relative group">
                        <div className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-emerald-400 transition-colors">
                          <Lock size={16} />
                        </div>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          placeholder="Masukkan kata sandi Anda"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          id="login-password-input"
                          className="w-full pl-11 pr-11 py-3.5 rounded-full bg-black/25 focus:bg-black/40 border border-white/10 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10 text-xs text-white placeholder-slate-400/75 font-semibold transition-all focus:outline-hidden"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-3.5 text-slate-400 hover:text-white cursor-pointer focus:outline-hidden transition-colors"
                        >
                          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>

                    {/* Remember me & Forgot Password Row */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="remember-me"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="w-4 h-4 text-emerald-500 border-white/10 bg-black/20 rounded-md focus:ring-emerald-400 cursor-pointer accent-emerald-500"
                        />
                        <label htmlFor="remember-me" className="ml-2 text-xs text-slate-300 font-semibold select-none cursor-pointer hover:text-white transition-colors">
                          Ingat akun saya
                        </label>
                      </div>

                      <button
                        type="button"
                        onClick={() => { setActiveTab('forgot'); setErrorMessage(''); }}
                        className="text-xs font-bold text-emerald-400 hover:text-emerald-300 cursor-pointer hover:underline transition-colors"
                      >
                        Lupa Sandi?
                      </button>
                    </div>

                    {/* Main Action Button (Styled as a gorgeous turquoise/teal pill button like reference) */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-[#14b8a6] hover:bg-[#0d9488] text-slate-950 font-extrabold py-3.5 rounded-full text-xs sm:text-sm tracking-widest uppercase shadow-lg shadow-[#14b8a6]/20 hover:shadow-[#14b8a6]/35 hover:-translate-y-0.5 active:translate-y-0 transition-all flex justify-center items-center gap-2 cursor-pointer mt-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                          Memverifikasi...
                        </>
                      ) : (
                        <>
                          Masuk ke Dashboard
                          <ArrowRight size={14} className="stroke-[3]" />
                        </>
                      )}
                    </button>

                    {/* Register Redirection Link */}
                    <div className="text-center pt-3">
                      <p className="text-xs text-slate-400 font-semibold">
                        Belum memiliki akses?{' '}
                        <button
                          type="button"
                          onClick={() => { setActiveTab('register'); setErrorMessage(''); }}
                          className="text-[#14b8a6] hover:text-[#2dd4bf] font-bold hover:underline cursor-pointer transition-colors ml-1"
                        >
                          Daftar Sekarang
                        </button>
                      </p>
                    </div>
                  </motion.form>
                )}

                {activeTab === 'register' && (
                  <motion.form
                    key="form-register"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleRegisterSubmit}
                    className="space-y-4"
                    id="register-form"
                  >
                    {regSuccess ? (
                      <div className="text-center py-8 space-y-4 animate-fade-in">
                        <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/25">
                          <CheckCircle size={32} className="text-[#14b8a6] animate-bounce" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-extrabold text-white text-base">Pendaftaran Berhasil!</h4>
                          <p className="text-xs text-slate-300">Akun baru terdaftar. Mengalihkan Anda masuk...</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Name Field */}
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-widest block font-mono">
                            Nama Lengkap Pegawai
                          </label>
                          <div className="relative group">
                            <div className="absolute left-4 top-3 text-slate-400 group-focus-within:text-emerald-400 transition-colors">
                              <User size={15} />
                            </div>
                            <input
                              type="text"
                              required
                              placeholder="Hermawan Saputra"
                              value={regName}
                              onChange={(e) => setRegName(e.target.value)}
                              className="w-full pl-11 pr-4 py-3 rounded-full bg-black/25 focus:bg-black/40 border border-white/10 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10 text-xs text-white placeholder-slate-400/75 font-semibold transition-all focus:outline-hidden"
                            />
                          </div>
                        </div>

                        {/* Email Field */}
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-widest block font-mono">
                            Alamat Email Dinas
                          </label>
                          <div className="relative group">
                            <div className="absolute left-4 top-3 text-slate-400 group-focus-within:text-emerald-400 transition-colors">
                              <Mail size={15} />
                            </div>
                            <input
                              type="email"
                              required
                              placeholder="budi@dlh.bandung.go.id"
                              value={regEmail}
                              onChange={(e) => setRegEmail(e.target.value)}
                              className="w-full pl-11 pr-4 py-3 rounded-full bg-black/25 focus:bg-black/40 border border-white/10 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10 text-xs text-white placeholder-slate-400/75 font-semibold transition-all focus:outline-hidden"
                            />
                          </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-widest block font-mono">
                            Buat Kata Sandi
                          </label>
                          <div className="relative group">
                            <div className="absolute left-4 top-3 text-slate-400 group-focus-within:text-emerald-400 transition-colors">
                              <Lock size={15} />
                            </div>
                            <input
                              type="password"
                              required
                              placeholder="Minimal 5 karakter"
                              value={regPassword}
                              onChange={(e) => setRegPassword(e.target.value)}
                              className="w-full pl-11 pr-4 py-3 rounded-full bg-black/25 focus:bg-black/40 border border-white/10 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10 text-xs text-white placeholder-slate-400/75 font-semibold transition-all focus:outline-hidden"
                            />
                          </div>
                        </div>

                        {/* Role selector */}
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-widest block font-mono">
                            Pilih Role Jabatan
                          </label>
                          <select
                            value={regRole}
                            onChange={(e) => setRegRole(e.target.value as any)}
                            className="w-full px-4 py-3 rounded-full bg-black/25 focus:bg-black/40 border border-white/10 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10 text-xs text-white font-semibold transition-all focus:outline-hidden cursor-pointer"
                          >
                            <option value="Operator" className="text-slate-900 font-semibold">Operator Lapangan (TPS)</option>
                            <option value="Supervisor" className="text-slate-900 font-semibold">Supervisor Wilayah (Kecamatan)</option>
                            <option value="Super Admin" className="text-slate-900 font-semibold">Super Admin (DLH Kota)</option>
                          </select>
                        </div>

                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full bg-[#14b8a6] hover:bg-[#0d9488] text-slate-950 font-extrabold py-3.5 rounded-full text-xs sm:text-sm tracking-widest uppercase shadow-lg shadow-[#14b8a6]/20 hover:shadow-[#14b8a6]/35 hover:-translate-y-0.5 active:translate-y-0 transition-all flex justify-center items-center gap-2 cursor-pointer mt-2"
                        >
                          {isLoading ? (
                            <>
                              <div className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                              Mendaftarkan...
                            </>
                          ) : (
                            <>
                              Daftar Akun Baru
                              <Sparkles size={13} />
                            </>
                          )}
                        </button>

                        {/* Redirect to login */}
                        <div className="text-center pt-2">
                          <p className="text-xs text-slate-400 font-semibold">
                            Sudah punya akun?{' '}
                            <button
                              type="button"
                              onClick={() => { setActiveTab('login'); setErrorMessage(''); }}
                              className="text-[#14b8a6] hover:text-[#2dd4bf] font-bold hover:underline cursor-pointer transition-colors ml-1"
                            >
                              Masuk Sekarang
                            </button>
                          </p>
                        </div>
                      </>
                    )}
                  </motion.form>
                )}

                {activeTab === 'forgot' && (
                  <motion.form
                    key="form-forgot"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleForgotSubmit}
                    className="space-y-5"
                    id="forgot-form"
                  >
                    {forgotSuccess ? (
                      <div className="text-center py-8 space-y-4 animate-fade-in">
                        <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto border border-emerald-500/25">
                          <CheckCircle size={32} className="text-[#14b8a6] animate-bounce" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-extrabold text-white text-base">Tautan Terkirim!</h4>
                          <p className="text-xs text-slate-300">Tautan pemulihan sandi dikirim ke email dinas Anda.</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Email Input */}
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-slate-300 uppercase tracking-widest block font-mono">
                            Alamat Email Dinas
                          </label>
                          <div className="relative group">
                            <div className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-emerald-400 transition-colors">
                              <Mail size={15} />
                            </div>
                            <input
                              type="email"
                              required
                              placeholder="budi@dlh.bandung.go.id"
                              value={forgotEmail}
                              onChange={(e) => setForgotEmail(e.target.value)}
                              className="w-full pl-11 pr-4 py-3.5 rounded-full bg-black/25 focus:bg-black/40 border border-white/10 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-400/10 text-xs text-white placeholder-slate-400/75 font-semibold transition-all focus:outline-hidden"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={isLoading}
                          className="w-full bg-[#14b8a6] hover:bg-[#0d9488] text-slate-950 font-extrabold py-3.5 rounded-full text-xs sm:text-sm tracking-widest uppercase shadow-lg shadow-[#14b8a6]/20 hover:shadow-[#14b8a6]/35 hover:-translate-y-0.5 active:translate-y-0 transition-all flex justify-center items-center gap-2 cursor-pointer mt-2"
                        >
                          {isLoading ? (
                            <>
                              <div className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />
                              Mengirim...
                            </>
                          ) : (
                            <>
                              Kirim Tautan Reset
                              <ArrowRight size={14} className="stroke-[3]" />
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => { setActiveTab('login'); setErrorMessage(''); }}
                          className="w-full text-center text-xs font-bold text-emerald-400 hover:text-emerald-300 hover:underline cursor-pointer block transition-colors"
                        >
                          Kembali ke Halaman Masuk
                        </button>
                      </>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>



            {/* Quick Contact & Terms Footer */}
            <div className="flex justify-between items-center text-[9px] text-slate-400/80 font-semibold pt-6 mt-4 border-t border-white/5">
              <a href="#terms" className="hover:text-emerald-300 hover:underline">Syarat Layanan</a>
              <span className="flex items-center gap-1">
                <HelpCircle size={10} className="text-slate-500" />
                DLH Care: support@dlh.bandung.go.id
              </span>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
