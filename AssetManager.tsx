import React, { useState, useEffect, useRef } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError } from '../../firebase';
import { motion } from 'motion/react';
import { Upload, Image as ImageIcon, Save, CheckCircle2, AlertCircle, Trash2 } from 'lucide-react';

interface VisualAssets {
  heroImage?: string;
  homeAboutImage?: string;
  aboutMainImage?: string;
  practiceAreasMainImage?: string;
  contactMainImage?: string;
}

const AssetManager: React.FC = () => {
  const [assets, setAssets] = useState<VisualAssets>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeKey, setActiveKey] = useState<keyof VisualAssets | null>(null);

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    try {
      const docRef = doc(db, 'settings', 'assets');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setAssets(docSnap.data());
      }
    } catch (error) {
      console.error("Error fetching assets:", error);
    } finally {
      setLoading(false);
    }
  };

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          // Max dimensions for web optimization
          const MAX_WIDTH = 1600;
          const MAX_HEIGHT = 1600;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Compress quality to 0.7 to keep file size low while maintaining visual fidelity
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          resolve(dataUrl);
        };
        img.onerror = reject;
      };
      reader.onerror = reject;
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeKey) return;

    setFeedback({ type: 'success', message: 'Optimizing high-resolution asset...' });

    try {
      const optimizedImage = await compressImage(file);
      
      // Calculate final size in KB
      const sizeInKB = Math.round((optimizedImage.length * 3) / 4 / 1024);
      
      if (sizeInKB > 900) {
        setFeedback({ type: 'error', message: `Asset remains too large (${sizeInKB}KB). Please try a standard resolution image.` });
        return;
      }

      setAssets(prev => ({ ...prev, [activeKey]: optimizedImage }));
      setFeedback({ type: 'success', message: 'Asset optimized and staged for deployment.' });
    } catch (error) {
      console.error("Optimization failed:", error);
      setFeedback({ type: 'error', message: 'Failed to process visual asset.' });
    }
  };

  const triggerUpload = (key: keyof VisualAssets) => {
    setActiveKey(key);
    fileInputRef.current?.click();
  };

  const handleSave = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      await setDoc(doc(db, 'settings', 'assets'), assets);
      setFeedback({ type: 'success', message: 'Visual identity protocol updated.' });
    } catch (error: any) {
      handleFirestoreError(error, 'write', 'settings/assets');
      setFeedback({ type: 'error', message: 'Failed to update visual archives.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-20 text-center animate-pulse text-luxury-gold italic">Accessing visual archives...</div>;
  }

  const assetTypes: { key: keyof VisualAssets; label: string; desc: string }[] = [
    { key: 'heroImage', label: 'Primary Hero Identity', desc: 'Main image displayed on home entrance' },
    { key: 'homeAboutImage', label: 'Home Narrative Portrait', desc: 'Used in the home summary section' },
    { key: 'aboutMainImage', label: 'Institutional Heritage', desc: 'Primary image for About page' },
    { key: 'practiceAreasMainImage', label: 'Strategic Domain Visual', desc: 'Main background for Practice Areas' },
    { key: 'contactMainImage', label: 'Client Gateway Vision', desc: 'Main visual for contact section' }
  ];

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-4xl font-serif font-bold text-luxury-ink mb-2 italic">Visual Asset Management</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-ink/40">Manage firm visual identity and imagery</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {assetTypes.map((item) => (
          <div key={item.key} className="bg-white p-8 rounded-sm luxury-shadow luxury-border flex flex-col">
            <h4 className="text-[11px] uppercase tracking-widest font-bold text-luxury-ink mb-2">{item.label}</h4>
            <p className="text-[10px] text-luxury-ink/40 mb-6 italic">{item.desc}</p>
            
            <div 
              onClick={() => triggerUpload(item.key)}
              className="relative aspect-video bg-luxury-white border border-luxury-ink/5 rounded-sm overflow-hidden group cursor-pointer"
            >
              {assets[item.key] ? (
                <img src={assets[item.key]} alt={item.label} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-luxury-ink/20">
                  <ImageIcon size={48} className="mb-2" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">No Asset Uploaded</span>
                </div>
              )}
              <div className="absolute inset-0 bg-luxury-ink/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Upload className="text-white" size={32} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
        accept="image/*" 
      />

      {feedback && (
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className={`p-6 rounded-sm flex items-center space-x-3 text-[11px] font-bold uppercase tracking-widest ${
            feedback.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'
          }`}
        >
          {feedback.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <span>{feedback.message}</span>
        </motion.div>
      )}

      <div className="flex justify-end pt-8">
        <button 
          onClick={handleSave}
          disabled={saving}
          className="bg-luxury-ink text-white px-12 py-5 rounded-sm text-[11px] font-bold uppercase tracking-widest hover:bg-luxury-gold hover:text-luxury-ink transition-all shadow-2xl flex items-center space-x-3"
        >
          {saving ? <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div> : <Save size={18} />}
          <span>{saving ? 'Syncing...' : 'Deploy Visual Protocol'}</span>
        </button>
      </div>
    </div>
  );
};

export default AssetManager;
