import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import PracticeAreas from '../components/PracticeAreas';
import Footer from '../components/Footer';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Clock, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

const Home: React.FC = () => {
  const [aboutImage, setAboutImage] = useState<string>('https://images.unsplash.com/photo-1453942315636-bc297ad329ec?auto=format&fit=crop&q=80&w=800&h=1000');

  useEffect(() => {
    const fetchAsset = async () => {
      try {
        const docRef = doc(db, 'settings', 'assets');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists() && docSnap.data().homeAboutImage) {
          setAboutImage(docSnap.data().homeAboutImage);
        }
      } catch (err) {
        console.error("Error fetching home about image:", err);
      }
    };
    fetchAsset();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Intro Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-luxury-gold font-bold uppercase tracking-[0.3em] mb-6 text-[10px]">International Legal Excellence</h2>
              <h3 className="text-4xl md:text-6xl font-serif font-bold text-luxury-ink mb-10 leading-[1.1]">
                Defending your rights with <span className="text-luxury-gold italic">unwavering commitment</span>
              </h3>
              <p className="text-luxury-ink/60 text-lg leading-relaxed mb-10 font-serif">
                Law Firm Chambers stands as a pillar of legal sophistication. We combine decades of experience with a modern, forward-thinking approach to ensure our clients receive the highest standard of legal representation.
              </p>
              <div className="space-y-6 mb-12">
                {[
                  'Excellence in International Corporate Law',
                  'Strategic Criminal Defense Advocacy',
                  'High-Net-Worth Family & Estate Planning',
                  'Comprehensive Real Estate Legal Solutions'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-4">
                    <div className="w-1.5 h-1.5 bg-luxury-gold rounded-full"></div>
                    <span className="text-[11px] uppercase tracking-widest font-bold text-luxury-ink/80">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" className="inline-block px-10 py-4 bg-luxury-ink text-white text-[11px] uppercase tracking-widest font-bold hover:bg-luxury-gold hover:text-luxury-ink transition-all rounded-sm">
                Learn More About Our Firm
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <img 
                src={aboutImage} 
                alt="Principal Attorney in a Professional Legal Consultation Setting" 
                className="rounded-sm shadow-[0_20px_60px_rgba(10,17,40,0.1)] z-10 relative w-full h-auto object-cover aspect-[4/5] md:aspect-auto"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute -bottom-10 -right-10 bg-luxury-ink p-10 rounded-sm shadow-2xl z-20 hidden md:block">
                <div className="text-white text-center">
                  <div className="text-5xl font-serif font-bold text-luxury-gold">25+</div>
                  <div className="text-[9px] uppercase tracking-[0.3em] font-bold mt-2 opacity-50">Years of Registry</div>
                </div>
              </div>
              <div className="absolute top-10 -left-10 w-full h-full border border-luxury-gold/30 rounded-sm -z-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      <PracticeAreas />

      {/* Why Choose Us Section */}
      <section className="py-32 bg-white text-luxury-ink overflow-hidden relative border-t border-luxury-ink/5">
        <div className="container mx-auto px-4 md:px-12">
          <div className="text-center mb-24">
            <h2 className="text-luxury-gold font-bold uppercase tracking-[0.3em] mb-4 text-[10px]">Our Values</h2>
            <h3 className="text-4xl md:text-6xl font-serif font-bold mb-8 italic lowercase tracking-tight">Why choose our firm</h3>
            <div className="w-24 h-px bg-luxury-ink/20 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { icon: <Award size={40} />, title: 'Proven Track Record', text: 'Over 500 successful cases across international jurisdictions.' },
              { icon: <Clock size={40} />, title: 'Priority Support', text: 'Dedicated legal support for urgent high-stakes matters.' },
              { icon: <Star size={40} />, title: 'Client Centricity', text: 'Personalized legal strategies tailored to your specific objectives.' }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="text-center border-r border-luxury-ink/5 last:border-r-0 px-8"
              >
                <div className="mb-8 inline-block text-luxury-gold">
                  {feature.icon}
                </div>
                <h4 className="text-2xl font-serif font-bold mb-4">{feature.title}</h4>
                <p className="text-luxury-ink/50 leading-relaxed text-sm max-w-xs mx-auto font-serif italic">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-luxury-ink relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none">
          <h4 className="text-[300px] font-serif font-bold leading-none text-white absolute -bottom-20 -left-20">§</h4>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-7xl font-serif font-bold text-white mb-12 leading-tight">Ready to discuss <span className="text-luxury-gold italic">your</span> case?</h2>
          <Link 
            to="/contact" 
            className="inline-block px-12 py-6 bg-white text-luxury-ink rounded-sm text-[11px] uppercase tracking-[0.3em] font-bold hover:bg-luxury-gold transition-all shadow-2xl"
          >
            Get a Free Initial consultation
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
