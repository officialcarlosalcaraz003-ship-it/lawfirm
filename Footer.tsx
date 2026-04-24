import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="h-24 md:h-20 bg-luxury-ink border-t border-white/5 flex flex-col md:flex-row items-center justify-center md:justify-between px-4 md:px-12 py-4 gap-4">
      <div className="text-[10px] text-white/30 uppercase tracking-[0.2em] text-center md:text-left">
        © {new Date().getFullYear()} LAW FIRM CHAMBERS. All Rights Reserved.
      </div>
      <div className="hidden md:flex gap-6 text-[10px] text-white/30 font-semibold uppercase tracking-widest">
        <a href="#" className="hover:text-luxury-gold transition-colors">Disclaimer</a>
        <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-luxury-gold transition-colors">Terms of Service</a>
      </div>
    </footer>
  );
};

export default Footer;
