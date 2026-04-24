import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

const Hero: React.FC = () => {
  const [heroImage, setHeroImage] = useState<string>('https://images.unsplash.com/photo-1589829545810-1e52960107c1?auto=format&fit=crop&q=80&w=800&h=1000');

  useEffect(() => {
    const fetchAsset = async () => {
      try {
        const docRef = doc(db, 'settings', 'assets');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().heroImage) {
          setHeroImage(docSnap.data().heroImage);
        }
      } catch (err) {
        console.error("Error fetching hero image:", err);
      }
    };
    fetchAsset();
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-luxury-white">
      <div className="container mx-auto px-4 md:px-12 flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2 z-10 pt-20 pb-10 md:pb-0">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-luxury-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4">
              ESTABLISHED 1998
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-luxury-ink leading-[1.1] md:leading-[1.05] mb-8">
              Integrity.<br/>Expertise.<br/><span className="italic text-luxury-gold">Results.</span>
            </h1>
            <p className="text-lg md:text-xl text-luxury-ink/60 mb-10 leading-relaxed font-serif max-w-sm">
              A premium international law firm providing sophisticated legal counsel to corporations and private clients globally.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="px-10 py-5 bg-luxury-ink text-white rounded-sm font-bold text-[11px] tracking-widest uppercase hover:bg-luxury-ink/90 transition-all flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>Schedule Consultation</span>
                <ChevronRight size={16} />
              </Link>
            </div>
          </motion.div>
          
          <div className="mt-20 flex items-center gap-12 opacity-40">
            <div className="text-[10px] font-bold tracking-tighter text-luxury-ink uppercase">Fortune 500 Partner</div>
            <div className="text-[10px] font-bold tracking-tighter text-luxury-ink uppercase">Global Legal Awards 2023</div>
          </div>
        </div>

        <div className="w-full md:w-1/2 relative h-[500px] md:h-[700px]">
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="w-full h-full relative"
          >
            <img 
              src={heroImage} 
              alt="Law Firm Institutional Office - Professional Environment" 
              className="w-full h-full object-cover rounded-sm shadow-2xl transition-opacity duration-1000"
              referrerPolicy="no-referrer"
              fetchPriority="high"
            />
            {/* Overlay Section */}
            <div className="absolute inset-0 bg-luxury-ink/10"></div>
            {/* Decorative Section */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border-l border-b border-luxury-gold/50 pointer-events-none"></div>
            <div className="absolute top-10 right-10 flex flex-col items-end opacity-20 pointer-events-none">
                <span className="font-serif text-[120px] leading-none text-luxury-gold">§</span>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative vertical line */}
      <div className="absolute left-10 bottom-0 h-32 w-px bg-luxury-gold/30 hidden lg:block"></div>
    </section>
  );
};

export default Hero;
