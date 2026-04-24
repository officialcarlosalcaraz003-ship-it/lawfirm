import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, Shield } from 'lucide-react';
import { doc, getDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError } from '../firebase';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Loader2 } from 'lucide-react';

interface ContactSettings {
  whatsappNumber: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [whatsappNumber, setWhatsappNumber] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactImage, setContactImage] = useState<string>('https://images.unsplash.com/photo-1572910358163-e4372bcc30c7?auto=format&fit=crop&q=80&w=1200&h=800');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const contactRef = doc(db, 'settings', 'contact');
        const contactSnap = await getDoc(contactRef);
        if (contactSnap.exists()) {
          setWhatsappNumber(contactSnap.data().whatsappNumber);
        } else {
          setWhatsappNumber('2348000000000');
        }

        const assetRef = doc(db, 'settings', 'assets');
        const assetSnap = await getDoc(assetRef);
        if (assetSnap.exists() && assetSnap.data().contactMainImage) {
          setContactImage(assetSnap.data().contactMainImage);
        }
      } catch (error) {
        console.error("Error fetching settings:", error);
      }
    };
    fetchSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppRedirect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;

    setIsSubmitting(true);

    try {
      // 1. Save to Firestore first for administrative record
      await addDoc(collection(db, 'inquiries'), {
        ...formData,
        status: 'pending',
        createdAt: serverTimestamp(),
        source: 'web_form'
      });

      // 2. Prepare WhatsApp redirect
      const encodedMessage = encodeURIComponent(
        `Law Firm Inquiry\n\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\nMessage: ${formData.message}`
      );
      
      const cleanNumber = whatsappNumber.replace(/\D/g, '');
      const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
      
      // 3. Open WhatsApp and reset form
      window.open(whatsappUrl, '_blank');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error: any) {
      console.error("Error submitting inquiry:", error);
      handleFirestoreError(error, 'create', 'inquiries');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-luxury-white">
      <Navbar />
      
      {/* Header */}
      <section className="bg-luxury-ink pt-48 pb-32 relative overflow-hidden">
        {contactImage && (
          <div className="absolute inset-0 opacity-20 transition-opacity duration-1000">
             <img src={contactImage} alt="Legal background" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        )}
        <div className="container mx-auto px-4 md:px-12 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold text-white mb-8 italic lowercase tracking-tight">Connect with Us</h1>
            <p className="text-white/40 max-w-3xl mx-auto text-lg md:text-xl italic font-serif leading-relaxed">
               "Initiate a confidential dialogue with our elite legal specialists across our global branches."
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-5 select-none pointer-events-none">
            <span className="font-serif text-[300px] leading-none text-white">§</span>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-16">
                <h2 className="text-luxury-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Global Registry</h2>
                <h3 className="text-4xl font-serif font-bold text-luxury-ink mb-10 leading-tight">Secure Communication</h3>
                <div className="w-20 h-px bg-luxury-ink/20"></div>
              </div>

              <div className="space-y-12">
                {/* USA Branch */}
                <div className="flex items-start space-x-8">
                  <div className="p-4 bg-luxury-ink rounded-sm text-luxury-gold flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-widest font-bold text-luxury-ink mb-2">USA Branch</h4>
                    <p className="text-luxury-ink font-serif font-bold mb-1">Lewis Parker Law Firm, PLLC</p>
                    <p className="text-[10px] text-luxury-gold uppercase tracking-widest mb-3">Bar Card: 24049222</p>
                    <p className="text-luxury-ink/50 text-base font-serif italic leading-relaxed">
                      801 Travis St., Ste 2101 Houston, TX 77002
                    </p>
                    <p className="text-luxury-ink/50 text-base font-serif italic mt-2">+1 269-447-5700</p>
                    <p className="text-luxury-ink/50 text-base font-serif italic">info@lawfirmchambars.com</p>
                    <a href="https://www.lawfirmchambars.com" target="_blank" rel="noopener noreferrer" className="text-[10px] text-luxury-gold uppercase tracking-widest hover:underline mt-2 inline-block">Visit Website</a>
                  </div>
                </div>

                {/* UK Branch */}
                <div className="flex items-start space-x-8">
                  <div className="p-4 bg-luxury-ink rounded-sm text-luxury-gold flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-widest font-bold text-luxury-ink mb-2">UK Branch</h4>
                    <p className="text-luxury-ink/50 text-base font-serif italic leading-relaxed">
                      54 Doughty Street Londres, WC1N 2LS DX: 223 Chancery Lane
                    </p>
                    <p className="text-luxury-ink/50 text-base font-serif italic mt-2">+44 737-742-3538</p>
                    <p className="text-luxury-ink/50 text-base font-serif italic">info@lawfirmchambars.com</p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start space-x-8">
                  <div className="p-4 bg-luxury-ink rounded-sm text-luxury-gold flex-shrink-0">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-widest font-bold text-luxury-ink mb-2">Operational Hours</h4>
                    <ul className="text-luxury-ink/50 text-base font-serif italic space-y-1">
                      <li>Monday – Friday: 9.00 AM – 5.00 PM</li>
                      <li>Saturday: 10.00 AM – 2.00 PM</li>
                      <li>Sunday: Closed</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="mt-20 p-10 bg-luxury-white border border-luxury-ink/5 rounded-sm luxury-shadow">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-luxury-ink/40 mb-6">Security notice</h4>
                <p className="text-xs text-luxury-ink/60 font-serif italic leading-relaxed uppercase tracking-wider">
                  All digital communications are processed through our secure internal servers to ensure maximum confidentiality for our clients.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-12 rounded-sm luxury-shadow luxury-border"
            >
              <div className="mb-12">
                <h3 className="text-2xl font-serif font-bold text-luxury-ink mb-2 italic">Request Counsel</h3>
                <p className="text-[10px] uppercase tracking-widest text-luxury-ink/40 font-bold">Please provide your details for immediate triage.</p>
              </div>

              <form onSubmit={handleWhatsAppRedirect} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-ink/60 mb-3" htmlFor="name">Full Name</label>
                    <input 
                      required
                      type="text" 
                      id="name" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-4 bg-luxury-white border-b border-luxury-ink/10 focus:border-luxury-gold outline-none transition-all font-serif text-luxury-ink"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-ink/60 mb-3" htmlFor="email">Email Address</label>
                    <input 
                      required
                      type="email" 
                      id="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-4 bg-luxury-white border-b border-luxury-ink/10 focus:border-luxury-gold outline-none transition-all font-serif text-luxury-ink"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-ink/60 mb-3" htmlFor="subject">Subject of Inquiry</label>
                  <select 
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-4 bg-luxury-white border-b border-luxury-ink/10 focus:border-luxury-gold outline-none transition-all font-serif text-luxury-ink"
                  >
                    <option value="">Select a service</option>
                    <option value="Corporate Law">Corporate Law</option>
                    <option value="Criminal Defense">Criminal Defense</option>
                    <option value="Family Law">Family Law</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Other">Other Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-ink/60 mb-3" htmlFor="message">Detailed Message</label>
                  <textarea 
                    required
                    id="message" 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-4 bg-luxury-white border-b border-luxury-ink/10 focus:border-luxury-gold outline-none transition-all font-serif text-luxury-ink resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-6 bg-luxury-ink text-white font-bold rounded-sm transition-all flex items-center justify-center space-x-3 text-[11px] uppercase tracking-[0.3em] shadow-xl ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-luxury-gold hover:text-luxury-ink'
                  }`}
                >
                  {isSubmitting ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <MessageCircle size={18} />
                  )}
                  <span>{isSubmitting ? 'Securing Inquiry...' : 'Send Secure via WhatsApp'}</span>
                </button>
                
                <div className="mt-8 pt-8 border-t border-luxury-ink/5 flex items-center justify-center space-x-2 text-[9px] uppercase tracking-widest font-bold text-luxury-ink/30 italic">
                  <Shield size={14} />
                  <span>End-to-End Encryption Protocol</span>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
