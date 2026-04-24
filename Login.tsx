import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { LogIn, ShieldCheck, AlertCircle } from 'lucide-react';
import { signInWithPopup, onAuthStateChanged } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { auth, googleProvider } from '../firebase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Login: React.FC = () => {
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate('/admin');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/admin');
    } catch (error) {
      console.error("Login failed:", error);
      setFeedback({ type: 'error', message: 'Registry authentication failed. Please use authorized firm credentials.' });
    }
  };

  return (
    <div className="min-h-screen bg-luxury-white flex flex-col">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center p-4 pt-48 pb-32 relative overflow-hidden">
        {/* Abstract legal background element */}
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none overflow-hidden">
           <span className="font-serif text-[600px] leading-none text-luxury-ink absolute -bottom-48 -right-48">§</span>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-md w-full bg-white rounded-sm luxury-shadow p-12 text-center border border-luxury-ink/5 relative z-10"
        >
          <div className="w-20 h-20 bg-luxury-ink flex items-center justify-center mx-auto mb-10 rounded-sm luxury-shadow">
            <ShieldCheck className="text-luxury-gold" size={40} />
          </div>
          
          <div className="mb-12">
            <h1 className="text-4xl font-serif font-bold text-luxury-ink mb-4 italic lowercase tracking-tight">Vault access</h1>
            <p className="text-luxury-ink/40 text-[10px] uppercase tracking-[0.3em] font-bold">Authorized personnel only</p>
            <div className="w-16 h-px bg-luxury-gold mx-auto mt-6"></div>
          </div>

          <p className="text-luxury-ink/60 mb-12 text-sm font-serif italic leading-relaxed">
            "To maintain the absolute confidentiality of our clients, access to the firm's global registry is restricted to verified administrators."
          </p>

          <button 
            onClick={handleLogin}
            className="w-full py-6 bg-luxury-ink text-white rounded-sm font-bold flex items-center justify-center space-x-4 hover:bg-luxury-gold hover:text-luxury-ink transition-all text-[11px] uppercase tracking-[0.3em] shadow-xl group"
          >
            <LogIn size={20} className="group-hover:scale-110 transition-transform" />
            <span>Identify with Google</span>
          </button>

          {feedback && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-4 bg-red-50 text-red-700 border border-red-100 flex items-center space-x-3 text-[10px] font-bold uppercase tracking-widest text-left"
            >
              <AlertCircle size={18} className="shrink-0" />
              <span>{feedback.message}</span>
            </motion.div>
          )}

          <div className="mt-12 pt-12 border-t border-luxury-ink/5">
            <p className="text-[9px] uppercase tracking-[0.2em] text-luxury-ink/30 font-bold">
              Law Firm Chambers &copy; international registry protocol
            </p>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Login;
