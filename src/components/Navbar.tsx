import React, { useState, useEffect } from 'react';
import { Eye, Menu, X, LogIn, LayoutDashboard, User, ChevronDown, LogOut } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

export default function Navbar({ 
  currentTab, 
  setCurrentTab, 
  isLoggedIn, 
  onLogout 
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  // Scroll detection for sticky transparent transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'monitoring', label: 'Peta & Monitoring TPS' },
    { id: 'berita', label: 'Berita' },
    { id: 'faq', label: 'FAQ' },
    { id: 'kontak', label: 'Kontak' },
  ];

  const handleNavClick = (tabId: string) => {
    if (tabId === 'peta') {
      setCurrentTab('monitoring');
    } else {
      setCurrentTab(tabId);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white shadow-md border-b border-gray-200 py-3' 
        : 'bg-white/85 backdrop-blur-md border-b border-gray-100/50 py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          
          {/* Logo Brand */}
          <div className="flex items-center">
            <button 
              onClick={() => handleNavClick('home')} 
              className="flex items-center gap-2.5 cursor-pointer group focus:outline-hidden"
              id="brand-logo-btn"
            >
              <div className="bg-primary text-white p-2.5 rounded-xl shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
                <Eye size={20} className="animate-pulse-slow" />
              </div>
              <div className="text-left">
                <span className="font-display font-extrabold text-xl tracking-tight text-slate-900 block leading-none">
                  Wast<span className="text-primary">Eye</span>
                </span>
                <span className="text-[10px] font-mono text-slate-500 block mt-0.5 tracking-wider uppercase">
                  Bandung Digital Service
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer relative group ${
                    isActive 
                      ? 'text-primary' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Buttons & Profile */}
          <div className="hidden lg:flex items-center gap-4">
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-gray-200 px-3 py-1.5 rounded-xl text-sm font-medium transition-all cursor-pointer"
                >
                  <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold font-mono text-xs">
                    W
                  </div>
                  <span className="text-slate-700 font-bold text-xs">Akun Saya</span>
                  <ChevronDown size={14} className="text-slate-400" />
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 animate-fade-in z-50">
                    <div className="px-3 py-2 border-b border-gray-100">
                      <p className="text-xs font-bold text-slate-900">Petugas WastEye</p>
                      <p className="text-[10px] text-slate-400 truncate">Dinas Lingkungan Hidup</p>
                    </div>
                    <button
                      onClick={() => {
                        handleNavClick('dashboard');
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-all flex items-center gap-2 mt-1"
                    >
                      <LayoutDashboard size={14} className="text-primary" />
                      Dashboard Portal
                    </button>
                    <button
                      onClick={() => {
                        onLogout();
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-danger hover:bg-red-50 rounded-xl transition-all flex items-center gap-2 mt-0.5"
                    >
                      <LogOut size={14} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => handleNavClick('login')}
                id="nav-login-btn"
                className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md shadow-primary/10 hover:-translate-y-0.5 cursor-pointer"
              >
                <LogIn size={15} />
                Portal DLH
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200/60 bg-white shadow-xl animate-fade-in absolute top-16 left-0 w-full z-40">
          <div className="px-4 pt-3 pb-4 space-y-1">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`mobile-nav-link-${item.id}`}
                  className={`block w-full text-left px-4 py-2.5 rounded-lg text-base font-semibold transition-all ${
                    isActive 
                      ? 'text-primary bg-primary/5' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            
            <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
              {isLoggedIn ? (
                <>
                  <button
                    onClick={() => handleNavClick('dashboard')}
                    className="flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl text-base font-bold shadow-md shadow-primary/10"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 border border-gray-200 text-danger px-4 py-2.5 rounded-xl text-base font-bold"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleNavClick('login')}
                  className="flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl text-base font-bold shadow-md shadow-primary/10"
                >
                  <LogIn size={18} />
                  Login Portal DLH
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
