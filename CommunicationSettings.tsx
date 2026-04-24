import React, { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError } from '../../firebase';
import { motion } from 'motion/react';
import { Settings, Save, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';

const CommunicationSettings: React.FC = () => {
  const [saving, setSaving] = useState(false);
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [initialNumber, setInitialNumber] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const docRef = doc(db, 'settings', 'contact');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const num = docSnap.data().whatsappNumber;
        setWhatsappNumber(num);
        setInitialNumber(num);
      }
    } catch (error) {
      console.error("Error fetching settings:", error);
    }
  };

  const validatePhoneNumber = (num: string) => {
    const clean = num.replace(/\D/g, '');
    return clean.length >= 10 && clean.length <= 15;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePhoneNumber(whatsappNumber)) {
      setFeedback({ type: 'error', message: 'Please enter a valid international number (e.g., 2348012345678)' });
      return;
    }

    setSaving(true);
    setFeedback(null);

    try {
      await setDoc(doc(db, 'settings', 'contact'), {
        whatsappNumber: whatsappNumber.replace(/\D/g, '')
      });
      setInitialNumber(whatsappNumber.replace(/\D/g, ''));
      setFeedback({ type: 'success', message: 'WhatsApp number updated in firm records.' });
    } catch (error: any) {
      console.error("Save failed:", error);
      handleFirestoreError(error, 'write', 'settings/contact');
      setFeedback({ type: 'error', message: 'Failed to update protocol.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-4xl font-serif font-bold text-luxury-ink mb-2 italic">Communication Protocol</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-ink/40">Secure global gateway management</p>
      </div>

      <div className="bg-white p-12 rounded-sm luxury-shadow luxury-border">
        <form onSubmit={handleSave} className="space-y-12">
          <div>
            <label className="block text-[11px] font-bold text-luxury-ink/50 uppercase tracking-[0.2em] mb-6">
              Primary WhatsApp Hotline
            </label>
            <div className="relative">
              <input 
                type="text" 
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="w-full px-6 py-6 bg-luxury-white border border-luxury-ink/10 rounded-sm focus:border-luxury-gold outline-none transition-all text-xl md:text-2xl font-mono text-luxury-ink"
                placeholder="2348012345678"
              />
            </div>
            <div className="mt-4 flex justify-between items-center text-[10px] font-semibold uppercase tracking-wider text-luxury-ink/40">
              <span>Exclude symbols and spaces</span>
              <span>Current Registry Number: <span className="text-luxury-gold">{initialNumber || 'Empty'}</span></span>
            </div>
          </div>

          {feedback && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-4 rounded-sm flex items-center space-x-3 text-[11px] font-bold uppercase tracking-widest ${
                feedback.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'
              }`}
            >
              {feedback.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              <span>{feedback.message}</span>
            </motion.div>
          )}

          <div className="pt-8 flex justify-end">
            <button 
              type="submit"
              disabled={saving || whatsappNumber === initialNumber}
              className={`px-12 py-5 rounded-sm font-bold flex items-center space-x-3 transition-all text-[11px] uppercase tracking-widest ${
                saving || whatsappNumber === initialNumber
                  ? 'bg-luxury-ink/10 text-luxury-ink/30 cursor-not-allowed'
                  : 'bg-luxury-ink text-white hover:bg-luxury-gold hover:text-luxury-ink shadow-xl'
              }`}
            >
              {saving ? (
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
              ) : (
                <>
                  <Save size={18} />
                  <span>Update Firmware</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <div className="p-8 bg-luxury-ink text-white/50 border border-white/5 rounded-sm luxury-shadow">
        <h4 className="text-[10px] uppercase tracking-widest font-bold text-luxury-gold mb-4">Integration Preview</h4>
        <p className="text-sm font-serif italic mb-4">
          Incoming client messages will be triaged and encrypted before being routed to this terminal.
        </p>
        <code className="block bg-black/30 p-4 rounded-sm text-xs font-mono break-all text-white/80">
          https://wa.me/{whatsappNumber || '[PORT-RESERVED]'}?text=...
        </code>
      </div>
    </div>
  );
};

export default CommunicationSettings;
