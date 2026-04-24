import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, ShieldAlert, Users, Landmark, Scale, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const practices = [
  {
    title: 'Corporate Law',
    description: 'Bespoke legal solutions for international mergers, acquisitions, and corporate governance.',
    icon: <Briefcase className="w-12 h-12 text-amber-500" />,
    path: '/practice-areas'
  },
  {
    title: 'Criminal Defense',
    description: 'Strategic representation for complex white-collar crimes and high-stakes criminal litigation.',
    icon: <ShieldAlert className="w-12 h-12 text-amber-500" />,
    path: '/practice-areas'
  },
  {
    title: 'Family Law',
    description: 'Compassionate yet firm guidance through divorce, custody, and high-net-worth estate planning.',
    icon: <Users className="w-12 h-12 text-amber-500" />,
    path: '/practice-areas'
  },
  {
    title: 'Real Estate',
    description: 'Comprehensive legal oversight for commercial property developments and luxury residential transactions.',
    icon: <Landmark className="w-12 h-12 text-amber-500" />,
    path: '/practice-areas'
  },
  {
    title: 'Commercial Litigation',
    description: 'Aggressive advocacy in high-value commercial disputes and international arbitration.',
    icon: <Scale className="w-12 h-12 text-amber-500" />,
    path: '/practice-areas'
  },
  {
    title: 'Employment Law',
    description: 'Protective strategies for executive contracts, compliance, and workplace dynamics.',
    icon: <FileText className="w-12 h-12 text-amber-500" />,
    path: '/practice-areas'
  }
];

const PracticeAreas: React.FC = () => {
  return (
    <section className="py-24 bg-luxury-ink relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="mb-16">
          <h2 className="text-white/50 uppercase tracking-[0.2em] text-[11px] font-bold mb-4">PRACTICE SPECIALTIES</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Expertise Across Jurisdictions</h3>
          <div className="w-20 h-1 bg-luxury-gold"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {practices.map((practice, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="p-8 border border-white/10 hover:border-luxury-gold/50 bg-white/5 group transition-all duration-300"
            >
              <div className="w-10 h-1 bg-luxury-gold mb-6"></div>
              <h4 className="text-2xl font-serif font-bold text-white mb-4">{practice.title}</h4>
              <p className="text-white/40 text-xs leading-relaxed mb-6">
                {practice.description}
              </p>
              <Link 
                to={practice.path} 
                className="text-luxury-gold text-[10px] font-bold uppercase tracking-widest hover:text-white inline-flex items-center group/link"
              >
                <span>Discover More</span>
                <span className="ml-2 transform group-hover/link:translate-x-1 duration-300">→</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative vertical line */}
      <div className="absolute right-0 top-0 h-full w-px bg-white/5 hidden lg:block"></div>
      <div className="absolute bottom-0 right-0 p-8 opacity-10 select-none pointer-events-none">
        <span className="font-serif text-[180px] leading-none text-white">§</span>
      </div>
    </section>
  );
};

export default PracticeAreas;
