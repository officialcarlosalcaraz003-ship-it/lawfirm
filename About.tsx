import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'motion/react';
import { Scale, Users, History, Globe, Shield, Landmark, Award } from 'lucide-react';
import LawyerTeam from '../components/LawyerTeam';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

const About: React.FC = () => {
  const [mainImage, setMainImage] = useState<string>('https://images.unsplash.com/photo-1505664194779-8beacee93744?auto=format&fit=crop&q=80&w=800&h=1000');

  useEffect(() => {
    const fetchAsset = async () => {
      try {
        const docRef = doc(db, 'settings', 'assets');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().aboutMainImage) {
          setMainImage(docSnap.data().aboutMainImage);
        }
      } catch (err) {
        console.error("Error fetching about main image:", err);
      }
    };
    fetchAsset();
  }, []);

  return (
    <div className="min-h-screen bg-luxury-white">
      <Navbar />
      
      {/* Header */}
      <section className="bg-luxury-ink pt-48 pb-32 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-12 text-center relative z-10">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold text-white mb-8 italic lowercase tracking-tight">Our legacy of excellence</h1>
            <p className="text-white/40 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed italic font-serif">
              "Founded on the principles of integrity and technical precision, Law Firm Chambers has evolved into a global leader in legal advocacy."
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-5 select-none pointer-events-none">
            <span className="font-serif text-[300px] leading-none text-white">§</span>
        </div>
      </section>

      {/* Firm Overview */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-luxury-gold font-bold uppercase tracking-[0.3em] mb-6 text-[10px]">Firm Overview</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-luxury-ink mb-10 leading-tight">A Modern Approach to Traditional Private Practice</h3>
              <p className="text-luxury-ink/60 text-lg leading-relaxed mb-8 font-serif">
                Law Firm Chambers was established with a singular vision: to bridge the gap between complex global legal requirements and compassionate, individualized service. We don't just process cases; we engineer solutions.
              </p>
              <p className="text-luxury-ink/60 text-lg leading-relaxed mb-12 font-serif">
                With a multi-disciplinary team of legal experts across three continents, we provide a seamless experience for our clients, ensuring that no matter the jurisdiction, their interests are protected with the highest level of scrutiny.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="p-8 border border-luxury-ink/10 rounded-sm">
                  <div className="text-4xl font-serif font-bold text-luxury-ink mb-2">1998</div>
                  <div className="text-[9px] uppercase tracking-widest font-bold text-luxury-ink/40">Year Founded</div>
                </div>
                <div className="p-8 border border-luxury-ink/10 rounded-sm">
                  <div className="text-4xl font-serif font-bold text-luxury-ink mb-2">15+</div>
                  <div className="text-[9px] uppercase tracking-widest font-bold text-luxury-ink/40">Partner Lawyers</div>
                </div>
              </div>
            </div>
            
            <div className="relative order-1 lg:order-2">
              <img 
                src={mainImage} 
                alt="Executive Boardroom - Strategic Legal Consultation" 
                className="rounded-sm shadow-2xl relative z-10 w-full h-auto object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute -z-10 top-10 -right-10 w-full h-full border border-luxury-gold/20 rounded-sm"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-32 bg-luxury-ink text-white">
        <div className="container mx-auto px-4 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
            <div className="p-16 bg-luxury-ink hover:bg-white/5 transition-colors">
              <div className="w-12 h-1 bg-luxury-gold mb-10"></div>
              <h3 className="text-3xl font-serif font-bold mb-8 italic">Our Mission</h3>
              <p className="text-white/50 text-lg leading-relaxed font-serif italic">
                To provide definitive, world-class legal representation that empowers our clients to achieve their objectives through strategic advocacy and unshakeable ethical standards.
              </p>
            </div>
            <div className="p-16 bg-luxury-ink hover:bg-white/5 transition-colors">
              <div className="w-12 h-1 bg-luxury-gold mb-10"></div>
              <h3 className="text-3xl font-serif font-bold mb-8 italic">Our Vision</h3>
              <p className="text-white/50 text-lg leading-relaxed font-serif italic">
                To be the preeminent global law firm recognized for innovation in legal strategy, excellence in execution, and a profound commitment to the advancement of justice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 bg-luxury-white">
        <div className="container mx-auto px-4 md:px-12">
          <div className="text-center mb-20">
            <h2 className="text-luxury-gold font-bold uppercase tracking-[0.3em] mb-4 text-[10px]">Our Values</h2>
            <h3 className="text-4xl md:text-6xl font-serif font-bold text-luxury-ink">The principles that guide us</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Integrity', text: 'We hold ourselves to the highest ethical benchmarks, ensuring transparency and honesty in every interaction.', icon: <Scale size={32} /> },
              { title: 'Confidentiality', text: 'Protecting your privacy is not just a duty; it is the cornerstone of our practice.', icon: <Shield size={32} /> },
              { title: 'Excellence', text: 'We settle for nothing less than perfection in our legal research, documentation, and advocacy.', icon: <Award size={32} /> }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-12 rounded-sm border border-luxury-ink/5 text-center group hover:border-luxury-gold transition-colors luxury-shadow">
                <div className="text-luxury-gold mb-8 flex justify-center transform group-hover:scale-110 transition-transform">{value.icon}</div>
                <h4 className="text-2xl font-serif font-bold text-luxury-ink mb-4 italic">{value.title}</h4>
                <p className="text-luxury-ink/50 leading-relaxed text-sm font-serif">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lawyers Section */}
      <LawyerTeam />

      <Footer />
    </div>
  );
};

export default About;
