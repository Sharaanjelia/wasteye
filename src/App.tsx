import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PublicHome from './components/PublicHome';
import PublicAbout from './components/PublicAbout';
import PublicMonitoring from './components/PublicMonitoring';
import TPSDetailView from './components/TPSDetailView';
import PublicNews from './components/PublicNews';
import PublicFAQ from './components/PublicFAQ';
import PublicContact from './components/PublicContact';
import LoginView from './components/LoginView';
import AdminDashboard from './components/AdminDashboard';

import { 
  initialTPSList, 
  mockNews, 
  mockFAQs, 
  initialNotifications 
} from './data/mockData';
import { TPS, NotificationItem } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [operatorEmail, setOperatorEmail] = useState<string>('');
  const [selectedTpsId, setSelectedTpsId] = useState<string | null>(null);

  // Synchronized state pools
  const [tpsList, setTpsList] = useState<TPS[]>(initialTPSList);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);

  const [adminRole, setAdminRole] = useState<'Super Admin' | 'Supervisor' | 'Operator'>('Operator');

  // On mount: restore session from localStorage if "Ingat akun saya" was checked
  useEffect(() => {
    try {
      const savedSession = localStorage.getItem('MOPS_session') || localStorage.getItem('Most_session');
      if (savedSession) {
        const session = JSON.parse(savedSession);
        if (session.email && session.role) {
          setIsLoggedIn(true);
          setOperatorEmail(session.email);
          setAdminRole(session.role);
          setCurrentTab('dashboard');
        }
      }
    } catch {
      // If parsing fails, clear corrupted data
      localStorage.removeItem('MOPS_session');
      localStorage.removeItem('Most_session');
    }
  }, []);

  // Authentication routing handlers
  const handleLoginSuccess = (email: string, role: 'Super Admin' | 'Supervisor' | 'Operator', remember?: boolean) => {
    setIsLoggedIn(true);
    setOperatorEmail(email);
    setAdminRole(role);
    setCurrentTab('dashboard');

    // Save session to localStorage if "Ingat akun saya" was checked
    if (remember) {
      localStorage.setItem('MOPS_session', JSON.stringify({ email, role }));
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setOperatorEmail('');
    setCurrentTab('home');
    // Clear saved session on logout
    localStorage.removeItem('MOPS_session');
    localStorage.removeItem('Most_session');
  };

  const handleSelectTps = (id: string) => {
    setSelectedTpsId(id);
    setCurrentTab('monitoring');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find selected TPS details
  const currentSelectedTps = tpsList.find(t => t.id === selectedTpsId);

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-800" id="app-root-container">
      
      {/* Conditionally render public header only if not in dashboard */}
      {currentTab !== 'dashboard' && (
        <Navbar 
          currentTab={currentTab}
          setCurrentTab={(tab) => {
            setCurrentTab(tab);
            setSelectedTpsId(null); // Reset detail selector on menu change
          }}
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
        />
      )}

      {/* Main Body Router */}
      <main className="flex-grow">
        {currentTab === 'home' && (
          <PublicHome 
            tpsList={tpsList}
            newsList={mockNews}
            setCurrentTab={setCurrentTab}
            setSelectedTpsId={setSelectedTpsId}
          />
        )}

        {currentTab === 'tentang' && (
          <PublicAbout setCurrentTab={setCurrentTab} />
        )}

        {currentTab === 'monitoring' && (
          currentSelectedTps ? (
            <TPSDetailView 
              tps={currentSelectedTps}
              onBack={() => setSelectedTpsId(null)}
            />
          ) : (
            <PublicMonitoring 
              tpsList={tpsList}
              onSelectTps={handleSelectTps}
            />
          )
        )}

        {currentTab === 'berita' && (
          <PublicNews 
            newsList={mockNews}
          />
        )}

        {currentTab === 'faq' && (
          <PublicFAQ 
            faqList={mockFAQs}
          />
        )}

        {currentTab === 'kontak' && (
          <PublicContact />
        )}

        {currentTab === 'login' && (
          <LoginView 
            onLoginSuccess={handleLoginSuccess}
          />
        )}

        {currentTab === 'dashboard' && (
          <AdminDashboard 
            tpsList={tpsList}
            setTpsList={setTpsList}
            notifications={notifications}
            setNotifications={setNotifications}
            adminEmail={operatorEmail}
            adminRole={adminRole}
            onLogout={handleLogout}
          />
        )}
      </main>

      {/* Conditionally render public footer only if not in dashboard */}
      {currentTab !== 'dashboard' && (
        <Footer 
          setCurrentTab={(tab) => {
            setCurrentTab(tab);
            setSelectedTpsId(null);
          }}
        />
      )}

    </div>
  );
}
