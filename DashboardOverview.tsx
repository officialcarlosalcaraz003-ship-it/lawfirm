import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, getDocs, where } from 'firebase/firestore';
import { db } from '../../firebase';
import { motion } from 'motion/react';
import { Users, MessageSquare, TrendingUp, ShieldCheck } from 'lucide-react';

const DashboardOverview: React.FC = () => {
  const [stats, setStats] = useState({
    totalInquiries: 0,
    recentInquiries: 0,
    securityIncidents: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const q = query(collection(db, 'inquiries'));
        const querySnapshot = await getDocs(q);
        setStats({
          totalInquiries: querySnapshot.size,
          recentInquiries: querySnapshot.size, // For now keeping it simple
          securityIncidents: 0
        });
      } catch (err) {
        console.error("Error fetching admin stats:", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-4xl font-serif font-bold text-luxury-ink mb-2 italic">Executive Summary</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-ink/40">Real-time firm metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-10 rounded-sm luxury-shadow luxury-border relative overflow-hidden"
        >
          <div className="relative z-10">
            <Users className="text-luxury-gold mb-6" size={32} />
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-luxury-ink/40 mb-2">Total Prospects</h4>
            <div className="text-5xl font-serif font-bold text-luxury-ink">{stats.totalInquiries}</div>
          </div>
          <div className="absolute -bottom-4 -right-4 opacity-5">
            <Users size={120} />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-10 rounded-sm luxury-shadow luxury-border relative overflow-hidden"
        >
          <div className="relative z-10">
            <MessageSquare className="text-luxury-gold mb-6" size={32} />
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-luxury-ink/40 mb-2">Active Consultations</h4>
            <div className="text-5xl font-serif font-bold text-luxury-ink">{stats.recentInquiries}</div>
          </div>
          <div className="absolute -bottom-4 -right-4 opacity-5">
            <MessageSquare size={120} />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-luxury-ink p-10 rounded-sm luxury-shadow relative overflow-hidden"
        >
          <div className="relative z-10">
            <ShieldCheck className="text-luxury-gold mb-6" size={32} />
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-white/40 mb-2">Security Shield</h4>
            <div className="text-5xl font-serif font-bold text-white">Active</div>
          </div>
          <div className="absolute -bottom-4 -right-4 opacity-5 text-white">
            <ShieldCheck size={120} />
          </div>
        </motion.div>
      </div>

      <div className="bg-white p-12 rounded-sm luxury-shadow luxury-border">
        <h3 className="text-2xl font-serif font-bold text-luxury-ink mb-10 flex items-center space-x-3">
          <TrendingUp className="text-luxury-gold" size={24} />
          <span>Growth Intelligence</span>
        </h3>
        <div className="h-64 flex items-end space-x-4">
          {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
            <div key={i} className="flex-grow bg-luxury-ink/5 relative group">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 1, delay: i * 0.1 }}
                className="bg-luxury-gold absolute bottom-0 left-0 w-full group-hover:bg-luxury-ink transition-colors"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-6 text-[9px] uppercase tracking-widest font-bold text-luxury-ink/30 px-2">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
