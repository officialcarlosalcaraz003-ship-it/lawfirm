import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { motion } from 'motion/react';

interface Lawyer {
  id: string;
  name: string;
  title: string;
  photo: string;
  bio: string;
  practiceAreas: string[];
}

const LawyerTeam: React.FC = () => {
  const [lawyers, setLawyers] = useState<Lawyer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLawyers = async () => {
      try {
        const q = query(collection(db, 'lawyers'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Lawyer[];
        setLawyers(data);
      } catch (err) {
        console.error("Error fetching lawyers:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLawyers();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-luxury-gold"></div>
      </div>
    );
  }

  if (lawyers.length === 0) {
    return null;
  }

  return (
    <section className="py-24 bg-luxury-white">
      <div className="container mx-auto px-4 md:px-12">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-luxury-gold mb-4 inline-block">The Advocacy</span>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-luxury-ink italic lowercase tracking-tight">Our Elite Counsel</h2>
            <div className="w-24 h-1 bg-luxury-gold mt-8"></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {lawyers.map((lawyer, idx) => (
            <motion.div 
              key={lawyer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-sm mb-8 luxury-shadow aspect-[4/5]">
                <img 
                  src={lawyer.photo} 
                  alt={`${lawyer.name} - ${lawyer.role} Profile`} 
                  className="w-full aspect-[3/4] object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-luxury-ink to-transparent p-8 pt-20 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                    {lawyer.practiceAreas.map((area, i) => (
                      <span key={i} className="text-[8px] bg-luxury-gold/20 text-luxury-gold px-2 py-1 rounded-sm uppercase tracking-widest font-bold backdrop-blur-md">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-2xl font-serif font-bold text-luxury-ink italic">{lawyer.name}</h4>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-luxury-gold mt-1">{lawyer.title}</p>
                </div>
                
                <p className="text-luxury-ink/60 text-sm italic font-serif leading-relaxed">
                   "{lawyer.bio}"
                </p>
                
                <div className="pt-4 flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 duration-500">
                   <div className="h-px flex-grow bg-luxury-gold/20"></div>
                   <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-luxury-ink opacity-40">Contact via firm</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LawyerTeam;
