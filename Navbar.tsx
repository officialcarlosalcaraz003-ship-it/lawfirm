import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Gavel, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../firebase';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Practice Areas', path: '/practice-areas' },
    { name: 'Contact', path: '/contact' },
    { name: user ? 'Admin' : 'Login', path: user ? '/admin' : '/login' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav 
      className={`fixed w-full z-40 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-3 h-16' : 'bg-white/95 border-b border-luxury-ink/10 h-20'
      } flex items-center px-4 md:px-12 lg:px-24`}
    >
      <div className="container mx-auto flex justify-between items-center sm:px-4 md:px-0">
        <Link 
          to="/" 
          className="flex items-center space-x-2 text-2xl font-serif font-bold tracking-tight text-luxury-ink"
        >
          <div className="w-8 h-8 bg-luxury-ink flex items-center justify-center rounded-sm">
             <span className="text-luxury-gold font-serif font-bold text-lg">L</span>
          </div>
          <span className="uppercase text-xl tracking-tight">LAW FIRM <span className="text-luxury-gold">CHAMBERS</span></span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors hover:text-luxury-gold ${
                location.pathname === link.path 
                  ? 'text-luxury-ink border-b-2 border-luxury-gold' 
                  : 'text-luxury-ink/70'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-luxury-ink text-white px-6 py-2 ml-4 rounded-sm text-[11px] uppercase tracking-widest font-bold hover:bg-luxury-gold hover:text-luxury-ink transition-all shadow-md"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={toggleMenu}
          className="md:hidden p-2 text-luxury-ink"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-luxury-ink z-50 md:hidden flex flex-col items-center justify-center space-y-8"
          >
            <button 
              onClick={toggleMenu}
              className="absolute top-6 right-6 text-white"
            >
              <X size={32} />
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={toggleMenu}
                className="text-2xl text-white font-serif hover:text-luxury-gold transition-colors italic lowercase tracking-tight"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={toggleMenu}
              className="px-8 py-3 bg-luxury-gold text-luxury-ink font-bold uppercase tracking-widest text-xs rounded-sm"
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
