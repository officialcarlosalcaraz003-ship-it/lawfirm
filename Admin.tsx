import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LogOut, 
  ShieldCheck, 
  MessageCircle, 
  LayoutDashboard,
  Settings,
  Mail,
  ChevronRight,
  Menu,
  X,
  Image as ImageIcon
} from 'lucide-react';
import { 
  onAuthStateChanged, 
  signOut,
  User 
} from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Sub-components
import DashboardOverview from '../components/admin/DashboardOverview';
import InquiriesList from '../components/admin/InquiriesList';
import CommunicationSettings from '../components/admin/CommunicationSettings';
import LawyerProfiles from '../components/admin/LawyerProfiles';
import AssetManager from '../components/admin/AssetManager';

type AdminTab = 'dashboard' | 'inquiries' | 'lawyers' | 'assets' | 'settings';

const Admin: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (!currentUser) {
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-luxury-white">
        <div className="flex flex-col items-center space-y-6">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-luxury-gold"></div>
          <p className="text-luxury-ink/40 text-[10px] uppercase tracking-widest font-bold">Verifying Registry Access...</p>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: 'dashboard', label: 'Executive Overview', icon: <LayoutDashboard size={18} /> },
    { id: 'inquiries', label: 'Client Registry', icon: <Mail size={18} /> },
    { id: 'lawyers', label: 'Counsel Profiles', icon: <ShieldCheck size={18} /> },
    { id: 'assets', label: 'Visual Archives', icon: <ImageIcon size={18} /> },
    { id: 'settings', label: 'Comm. Protocol', icon: <Settings size={18} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-luxury-white">
      <Navbar />
      
      <div className="flex flex-grow pt-20">
        {/* Mobile Sub-Nav */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-luxury-ink/10 flex md:hidden justify-around items-center h-16 z-40 px-2 lg:px-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as AdminTab)}
              className={`flex flex-col items-center justify-center space-y-1 transition-all ${
                activeTab === item.id ? 'text-luxury-gold' : 'text-luxury-ink/40'
              }`}
            >
              {item.icon}
              <span className="text-[8px] uppercase tracking-tighter font-bold">{item.label.split(' ')[0]}</span>
            </button>
          ))}
        </div>

        {/* Admin Sidebar */}
        <motion.aside 
          initial={false}
          animate={{ width: isSidebarOpen ? 280 : 80 }}
          className="bg-luxury-ink text-white fixed h-[calc(100vh-80px)] z-30 transition-all border-r border-white/5 overflow-hidden hidden md:flex flex-col"
        >
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <AnimatePresence>
              {isSidebarOpen && (
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-gold"
                >
                  Firm Terminal
                </motion.span>
              )}
            </AnimatePresence>
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-white/50 hover:text-luxury-gold">
              {isSidebarOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

          <nav className="flex-grow py-8 px-4 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as AdminTab)}
                className={`w-full flex items-center space-x-4 p-4 rounded-sm transition-all group ${
                  activeTab === item.id 
                    ? 'bg-luxury-gold text-luxury-ink font-bold' 
                    : 'text-white/40 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className={`${activeTab === item.id ? 'text-luxury-ink' : 'text-luxury-gold'}`}>{item.icon}</span>
                {isSidebarOpen && (
                  <span className="text-[11px] uppercase tracking-widest truncate">{item.label}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="p-6 border-t border-white/5">
            <button 
              onClick={handleLogout}
              className={`flex items-center space-x-4 transition-colors ${
                isSidebarOpen ? 'text-red-400 hover:text-red-300' : 'text-red-400/50 hover:text-red-400'
              }`}
            >
              <LogOut size={18} />
              {isSidebarOpen && <span className="text-[11px] uppercase tracking-widest font-bold">Terminate Session</span>}
            </button>
          </div>
        </motion.aside>

        {/* Main Content Area */}
        <main className={`flex-grow transition-all ${isSidebarOpen ? 'md:ml-[280px]' : 'md:ml-[80px]'} p-4 sm:p-8 md:p-16 mb-20 md:mb-0`}>
          <div className="max-w-6xl mx-auto">
            {/* Header / Breadcrumb */}
            <div className="mb-10 md:mb-16 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
              <div className="w-full sm:w-auto">
                <nav className="flex items-center space-x-2 text-[9px] uppercase tracking-widest font-bold text-luxury-ink/30 mb-4">
                  <span>Authorized</span>
                  <ChevronRight size={10} />
                  <span className="text-luxury-gold">Current Protocol</span>
                </nav>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-luxury-gold/20 flex-shrink-0">
                    <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} alt="Admin" className="w-full h-full object-cover" />
                  </div>
                  <div className="truncate">
                    <h3 className="text-base md:text-lg font-serif font-bold text-luxury-ink italic truncate">{user.displayName || 'Authorized Counsel'}</h3>
                    <p className="text-[9px] uppercase tracking-widest font-bold text-luxury-ink/40">Status: Secure Line</p>
                  </div>
                </div>
              </div>
              <div className="hidden sm:flex flex-col items-end">
                 <ShieldCheck className="text-luxury-gold mb-2" size={24} />
                 <span className="text-[10px] font-bold text-luxury-ink/20 uppercase tracking-widest">Encrypted Terminal v2.4</span>
              </div>
            </div>

            {/* Content Transition */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {activeTab === 'dashboard' && <DashboardOverview />}
              {activeTab === 'inquiries' && <InquiriesList />}
              {activeTab === 'lawyers' && <LawyerProfiles />}
              {activeTab === 'assets' && <AssetManager />}
              {activeTab === 'settings' && <CommunicationSettings />}
            </motion.div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Admin;
