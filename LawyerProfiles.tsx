import React, { useState, useEffect, useRef } from 'react';
import { collection, query, orderBy, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError } from '../../firebase';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, Edit2, X, Check, Search, UserPlus, Upload, Image as ImageIcon, AlertCircle } from 'lucide-react';

interface Lawyer {
  id: string;
  name: string;
  title: string;
  photo: string;
  bio: string;
  practiceAreas: string[];
  createdAt: any;
}

const LawyerProfiles: React.FC = () => {
  const [lawyers, setLawyers] = useState<Lawyer[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLawyer, setEditingLawyer] = useState<Lawyer | null>(null);
  const [lawyerToDelete, setLawyerToDelete] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    title: '',
    photo: '',
    bio: '',
    practiceAreas: ''
  });

  useEffect(() => {
    fetchLawyers();
  }, []);

  const fetchLawyers = async () => {
    setLoading(true);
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

  const handleOpenModal = (lawyer?: Lawyer) => {
    setUploadError(null);
    if (lawyer) {
      setEditingLawyer(lawyer);
      setFormData({
        name: lawyer.name,
        title: lawyer.title,
        photo: lawyer.photo,
        bio: lawyer.bio,
        practiceAreas: lawyer.practiceAreas.join(', ')
      });
    } else {
      setEditingLawyer(null);
      setFormData({ name: '', title: '', photo: '', bio: '', practiceAreas: '' });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingLawyer(null);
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
          
          // Max dimensions for headshots
          const MAX_WIDTH = 1200;
          const MAX_HEIGHT = 1200;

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
          
          // Compress for professional profiles
          const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
          resolve(dataUrl);
        };
        img.onerror = reject;
      };
      reader.onerror = reject;
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setIsUploading(true);

    try {
      const optimizedImage = await compressImage(file);
      
      // Verification check after optimization
      const sizeInKB = Math.round((optimizedImage.length * 3) / 4 / 1024);
      
      if (sizeInKB > 900) {
        setUploadError(`Headshot still exceeds target size (${sizeInKB}KB).`);
        setIsUploading(false);
        return;
      }

      setFormData(prev => ({ ...prev, photo: optimizedImage }));
      setIsUploading(false);
    } catch (err) {
      console.error("Optimization failed:", err);
      setUploadError("Image processing failed.");
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.photo) {
      setUploadError("Please upload a professional portrait.");
      return;
    }

    const lawyerData = {
      ...formData,
      practiceAreas: formData.practiceAreas.split(',').map(s => s.trim()).filter(s => s !== ''),
      createdAt: editingLawyer ? editingLawyer.createdAt : serverTimestamp()
    };

    try {
      if (editingLawyer) {
        await updateDoc(doc(db, 'lawyers', editingLawyer.id), lawyerData);
      } else {
        await addDoc(collection(db, 'lawyers'), lawyerData);
      }
      fetchLawyers();
      handleCloseModal();
    } catch (err: any) {
      console.error("Error saving lawyer:", err);
      handleFirestoreError(err, editingLawyer ? 'update' : 'create', 'lawyers');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'lawyers', id));
      setLawyers(prev => prev.filter(l => l.id !== id));
      setLawyerToDelete(null);
    } catch (err: any) {
      console.error("Error deleting lawyer:", err);
      handleFirestoreError(err, 'delete', 'lawyers');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-luxury-gold"></div>
        <p className="text-[10px] uppercase tracking-widest font-bold text-luxury-ink/40">Accessing Personnel Files...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 md:gap-0">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-luxury-ink mb-2 italic">Personnel Registry</h2>
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-ink/40">Authorized counsel profiles</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="w-full sm:w-auto bg-luxury-ink text-white px-8 py-4 rounded-sm flex items-center justify-center space-x-3 hover:bg-luxury-gold hover:text-luxury-ink transition-all shadow-xl group"
        >
          <Plus size={18} className="group-hover:rotate-90 transition-transform" />
          <span className="text-[10px] uppercase tracking-widest font-bold">Add New Counsel</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {lawyers.map((lawyer) => (
            <motion.div 
              key={lawyer.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-sm luxury-shadow luxury-border overflow-hidden group"
            >
              <div className="h-64 relative overflow-hidden">
                <img 
                  src={lawyer.photo} 
                  alt={lawyer.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-luxury-ink to-transparent p-6 pt-12">
                  <h3 className="text-xl font-serif font-bold text-white italic">{lawyer.name}</h3>
                  <p className="text-[9px] uppercase tracking-widest font-bold text-luxury-gold">{lawyer.title}</p>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2 opacity-80 group-hover:opacity-100 transition-opacity z-20">
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleOpenModal(lawyer); }}
                    className="p-2 bg-white text-luxury-ink hover:bg-luxury-gold transition-colors rounded-sm shadow-xl cursor-pointer"
                    title="Modify Protocol"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setLawyerToDelete(lawyer.id); }}
                    className="p-2 bg-white text-rose-600 hover:bg-rose-600 hover:text-white transition-colors rounded-sm shadow-xl cursor-pointer"
                    title="Revoke Access"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-[11px] text-luxury-ink/60 line-clamp-3 italic font-serif">
                  "{lawyer.bio}"
                </p>
                <div className="flex flex-wrap gap-2">
                  {lawyer.practiceAreas.map((area, i) => (
                    <span key={i} className="text-[8px] bg-luxury-ink/5 text-luxury-ink/60 px-2 py-1 rounded-sm uppercase tracking-widest font-bold">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="absolute inset-0 bg-luxury-ink/80 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-2xl bg-white rounded-sm luxury-shadow overflow-hidden"
          >
            <div className="bg-luxury-ink p-8 text-white flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-serif font-bold italic">{editingLawyer ? 'Edit Counsel Profile' : 'New Counsel Profile'}</h3>
                <p className="text-[9px] uppercase tracking-widest text-luxury-gold font-bold">Registry Protocol v4.0</p>
              </div>
              <button onClick={handleCloseModal} className="text-white/50 hover:text-luxury-gold transition-colors text-white">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-10 space-y-8 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Photo Preview & Click-to-Upload Area */}
                <div className="lg:col-span-1">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="relative w-full aspect-[4/5] bg-luxury-white border-2 border-dashed border-luxury-ink/10 rounded-sm flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-luxury-gold hover:bg-luxury-gold/5 transition-all group overflow-hidden"
                  >
                    {formData.photo ? (
                      <img src={formData.photo} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <div className="w-12 h-12 rounded-full bg-luxury-ink/5 flex items-center justify-center group-hover:bg-luxury-gold group-hover:text-luxury-ink transition-colors">
                          <Upload size={20} className="text-luxury-ink" />
                        </div>
                        <p className="text-[9px] uppercase tracking-widest font-bold text-luxury-ink/40 text-center px-4">Portrait Upload (Max 600KB)</p>
                      </>
                    )}
                    {isUploading && (
                      <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-luxury-gold"></div>
                      </div>
                    )}
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                    accept="image/*"
                  />
                </div>

                <div className="lg:col-span-2 space-y-8">
                  <div className="grid grid-cols-1 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-ink/40">Full Legal Name</label>
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-luxury-white border border-luxury-ink/10 rounded-sm focus:border-luxury-gold outline-none transition-all font-serif italic"
                        placeholder="Barr. Jane Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-ink/40">Professional Title</label>
                      <input 
                        required
                        type="text" 
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-3 bg-luxury-white border border-luxury-ink/10 rounded-sm focus:border-luxury-gold outline-none transition-all font-serif italic"
                        placeholder="Senior Managing Partner"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {uploadError && (
                <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-4 rounded-sm border border-red-100 animate-pulse">
                  <AlertCircle size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">{uploadError}</span>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-ink/40">Professional Biography</label>
                <textarea 
                  required
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-luxury-white border border-luxury-ink/10 rounded-sm focus:border-luxury-gold outline-none transition-all font-serif italic text-sm"
                  placeholder="Expertise in global litigation and corporate strategy..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-luxury-ink/40">Practice Areas (Comma separated)</label>
                <input 
                  required
                  type="text" 
                  value={formData.practiceAreas}
                  onChange={(e) => setFormData({ ...formData, practiceAreas: e.target.value })}
                  className="w-full px-4 py-3 bg-luxury-white border border-luxury-ink/10 rounded-sm focus:border-luxury-gold outline-none transition-all font-serif italic"
                  placeholder="Corporate, Criminal, Family"
                />
              </div>

              <div className="pt-8 grid grid-cols-2 gap-4">
                <button 
                  type="button"
                  onClick={handleCloseModal}
                  className="py-4 border border-luxury-ink text-luxury-ink text-[10px] uppercase tracking-widest font-bold hover:bg-luxury-ink hover:text-white transition-all rounded-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={isUploading}
                  className={`py-4 bg-luxury-ink text-white text-[10px] uppercase tracking-widest font-bold hover:bg-luxury-gold hover:text-luxury-ink transition-all rounded-sm shadow-xl ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {editingLawyer ? 'Update Records' : 'Secure Profile'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
      {/* Custom Delete Confirmation */}
      <AnimatePresence>
        {lawyerToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLawyerToDelete(null)}
              className="absolute inset-0 bg-luxury-ink/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white p-10 max-w-md w-full rounded-sm shadow-2xl border border-rose-100"
            >
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-rose-600">
                  <AlertCircle size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold italic text-luxury-ink mb-2">Revoke Counsel Access</h3>
                  <p className="text-[11px] text-luxury-ink/60 uppercase tracking-widest font-bold leading-relaxed">
                    This will permanently remove the lawyer profile and all associated data from the firm directory.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 w-full pt-4">
                  <button 
                    onClick={() => setLawyerToDelete(null)}
                    className="px-6 py-4 rounded-sm text-[10px] font-bold uppercase tracking-widest text-luxury-ink/40 hover:text-luxury-ink transition-colors border border-luxury-ink/5"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => handleDelete(lawyerToDelete)}
                    className="bg-rose-600 text-white px-6 py-4 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-rose-700 transition-all shadow-lg"
                  >
                    Confirm Removal
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LawyerProfiles;
