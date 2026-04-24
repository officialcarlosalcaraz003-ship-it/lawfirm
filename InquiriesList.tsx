import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Calendar, Trash2, CheckCircle, Clock, Eye, Edit2, X, Save, XCircle, AlertCircle } from 'lucide-react';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'pending' | 'completed' | 'rejected';
  createdAt: any;
}

const InquiriesList: React.FC = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [inquiryToDelete, setInquiryToDelete] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Inquiry>>({});

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Inquiry[];
      setInquiries(data);
    } catch (err) {
      console.error("Error fetching inquiries:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenView = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    setIsEditing(false);
  };

  const handleOpenEdit = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    setEditForm(inquiry);
    setIsEditing(true);
  };

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'inquiries', id), { status: newStatus });
      setInquiries(prev => prev.map(item => item.id === id ? { ...item, status: newStatus as any } : item));
      if (selectedInquiry?.id === id) {
        setSelectedInquiry(prev => prev ? { ...prev, status: newStatus as any } : null);
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const handleSaveEdit = async () => {
    if (!selectedInquiry) return;
    try {
      await updateDoc(doc(db, 'inquiries', selectedInquiry.id), editForm);
      setInquiries(prev => prev.map(item => item.id === selectedInquiry.id ? { ...item, ...editForm } as Inquiry : item));
      setSelectedInquiry(prev => ({ ...prev, ...editForm } as Inquiry));
      setIsEditing(false);
    } catch (err) {
      console.error("Error saving inquiry:", err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'inquiries', id));
      setInquiries(prev => prev.filter(item => item.id !== id));
      if (selectedInquiry?.id === id) setSelectedInquiry(null);
      setInquiryToDelete(null);
    } catch (err) {
      console.error("Error deleting inquiry:", err);
      alert("Failed to delete the record. Please check your connection.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-luxury-gold"></div>
        <p className="text-[10px] uppercase tracking-widest font-bold text-luxury-ink/40">Loading Registry...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-4xl font-serif font-bold text-luxury-ink mb-2 italic">Client Registry</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-ink/40">Secure incoming inquiries & lead management</p>
      </div>

      <div className="bg-white rounded-sm luxury-shadow luxury-border overflow-hidden">
        {/* Mobile View: Cards */}
        <div className="block md:hidden">
          {inquiries.length > 0 ? (
            <div className="divide-y divide-luxury-ink/5">
              {inquiries.map((inquiry) => (
                <div key={inquiry.id} className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-2 text-[10px] font-bold text-luxury-ink/40">
                      <Calendar size={12} className="text-luxury-gold" />
                      <span>{inquiry.createdAt?.toDate().toLocaleDateString() || 'N/A'}</span>
                    </div>
                    <div className={`px-2 py-1 rounded-sm text-[8px] uppercase tracking-widest font-bold ${
                      inquiry.status === 'completed' 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                        : inquiry.status === 'rejected'
                        ? 'bg-rose-50 text-rose-700 border border-rose-100'
                        : 'bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20'
                    }`}>
                      {inquiry.status === 'completed' ? 'Approved' : inquiry.status}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-base font-serif font-bold text-luxury-ink">{inquiry.name}</div>
                    <div className="text-[10px] text-luxury-ink/40 uppercase tracking-wider font-semibold">{inquiry.email}</div>
                  </div>

                  <div className="text-[10px] bg-luxury-ink/5 text-luxury-ink/60 px-3 py-1 rounded-sm uppercase tracking-widest font-bold inline-block">
                    {inquiry.subject}
                  </div>

                  <div className="flex items-center justify-start space-x-6 pt-2 border-t border-luxury-ink/5">
                    {inquiry.status === 'pending' && (
                      <>
                        <button 
                          onClick={() => handleStatusUpdate(inquiry.id, 'completed')}
                          className="text-emerald-600 flex items-center space-x-1"
                        >
                          <CheckCircle size={16} />
                          <span className="text-[9px] font-bold uppercase tracking-widest">Approve</span>
                        </button>
                        <button 
                          onClick={() => handleStatusUpdate(inquiry.id, 'rejected')}
                          className="text-rose-600 flex items-center space-x-1"
                        >
                          <XCircle size={16} />
                          <span className="text-[9px] font-bold uppercase tracking-widest">Reject</span>
                        </button>
                      </>
                    )}
                    <button 
                      onClick={() => handleOpenView(inquiry)}
                      className="text-luxury-ink/60 flex items-center space-x-1"
                    >
                      <Eye size={16} />
                      <span className="text-[9px] font-bold uppercase tracking-widest">View</span>
                    </button>
                    <button 
                      onClick={() => handleOpenEdit(inquiry)}
                      className="text-luxury-gold flex items-center space-x-1"
                    >
                      <Edit2 size={16} />
                      <span className="text-[9px] font-bold uppercase tracking-widest">Edit</span>
                    </button>
                    <button 
                      onClick={() => setInquiryToDelete(inquiry.id)}
                      className="text-rose-600 flex items-center space-x-1"
                    >
                      <Trash2 size={16} />
                      <span className="text-[9px] font-bold uppercase tracking-widest">Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center text-luxury-ink/30 italic font-serif">
              Registry is empty.
            </div>
          )}
        </div>

        {/* Desktop View: Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-luxury-ink text-white">
                <th className="p-6 text-[10px] uppercase tracking-widest font-bold border-b border-white/10">Timestamp</th>
                <th className="p-6 text-[10px] uppercase tracking-widest font-bold border-b border-white/10">Prospect</th>
                <th className="p-6 text-[10px] uppercase tracking-widest font-bold border-b border-white/10">Subject</th>
                <th className="p-6 text-[10px] uppercase tracking-widest font-bold border-b border-white/10">Status</th>
                <th className="p-6 text-[10px] uppercase tracking-widest font-bold border-b border-white/10 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {inquiries.length > 0 ? inquiries.map((inquiry) => (
                  <motion.tr 
                    key={inquiry.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="border-b border-luxury-ink/5 hover:bg-luxury-white transition-colors group"
                  >
                    <td className="p-6">
                      <div className="flex items-center space-x-2 text-[10px] font-bold text-luxury-ink/40">
                        <Calendar size={14} className="text-luxury-gold" />
                        <span>{inquiry.createdAt?.toDate().toLocaleDateString() || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div>
                        <div className="text-sm font-serif font-bold text-luxury-ink">{inquiry.name}</div>
                        <div className="text-[10px] text-luxury-ink/40 uppercase tracking-wider font-semibold">{inquiry.email}</div>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="text-[10px] bg-luxury-ink/5 text-luxury-ink/60 px-3 py-1 rounded-sm uppercase tracking-widest font-bold">
                        {inquiry.subject}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-sm text-[9px] uppercase tracking-widest font-bold ${
                        inquiry.status === 'completed' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                          : inquiry.status === 'rejected'
                          ? 'bg-rose-50 text-rose-700 border border-rose-100'
                          : 'bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20'
                      }`}>
                        {inquiry.status === 'pending' && <Clock size={10} />}
                        {inquiry.status === 'completed' && <CheckCircle size={10} />}
                        {inquiry.status === 'rejected' && <XCircle size={10} />}
                        <span>{inquiry.status === 'completed' ? 'Approved' : inquiry.status}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center justify-end space-x-4 opacity-60 hover:opacity-100 transition-opacity">
                        {inquiry.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => handleStatusUpdate(inquiry.id, 'completed')}
                              className="text-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer"
                              title="Approve Inquiry"
                            >
                              <CheckCircle size={18} />
                            </button>
                            <button 
                              onClick={() => handleStatusUpdate(inquiry.id, 'rejected')}
                              className="text-rose-600 hover:text-rose-700 transition-colors cursor-pointer"
                              title="Reject Inquiry"
                            >
                              <XCircle size={18} />
                            </button>
                          </>
                        )}
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleOpenView(inquiry); }}
                          className="text-luxury-ink/60 hover:text-luxury-ink transition-colors cursor-pointer"
                          title="View Details"
                        >
                          <Eye size={18} />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleOpenEdit(inquiry); }}
                          className="text-luxury-ink/60 hover:text-luxury-gold transition-colors cursor-pointer"
                          title="Edit Record"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setInquiryToDelete(inquiry.id); }}
                          className="text-luxury-ink/60 hover:text-rose-600 transition-colors cursor-pointer"
                          title="Purge Record"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                )) : (
                  <tr>
                    <td colSpan={5} className="p-20 text-center text-luxury-ink/30 italic font-serif ">
                      The global registry is currently empty.
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail/Edit Modal */}
      <AnimatePresence>
        {selectedInquiry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedInquiry(null)}
              className="absolute inset-0 bg-luxury-ink/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-2xl overflow-hidden shadow-2xl rounded-sm"
            >
              <div className="bg-luxury-ink p-8 flex justify-between items-center text-white">
                <div>
                  <h3 className="text-xl font-serif font-bold italic">
                    {isEditing ? 'Sanitize Client Record' : 'Client Dossier'}
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-white/50 mt-1">
                    ID: {selectedInquiry.id}
                  </p>
                </div>
                <button onClick={() => setSelectedInquiry(null)} className="hover:text-luxury-gold transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="p-8 max-h-[70vh] overflow-y-auto">
                {isEditing ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-ink mb-2">Legal Name</label>
                        <input 
                          type="text" 
                          value={editForm.name} 
                          onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                          className="w-full bg-luxury-white border border-luxury-ink/5 p-4 rounded-sm text-sm focus:outline-none focus:border-luxury-gold transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-ink mb-2">Comms Channel</label>
                        <input 
                          type="email" 
                          value={editForm.email} 
                          onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                          className="w-full bg-luxury-white border border-luxury-ink/5 p-4 rounded-sm text-sm focus:outline-none focus:border-luxury-gold transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-ink mb-2">Subject Matter</label>
                      <input 
                        type="text" 
                        value={editForm.subject} 
                        onChange={(e) => setEditForm({...editForm, subject: e.target.value})}
                        className="w-full bg-luxury-white border border-luxury-ink/5 p-4 rounded-sm text-sm focus:outline-none focus:border-luxury-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-ink mb-2">Case Particulars</label>
                      <textarea 
                        rows={6}
                        value={editForm.message} 
                        onChange={(e) => setEditForm({...editForm, message: e.target.value})}
                        className="w-full bg-luxury-white border border-luxury-ink/5 p-4 rounded-sm text-sm focus:outline-none focus:border-luxury-gold transition-colors resize-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="grid grid-cols-2 gap-8 pb-8 border-b border-luxury-ink/5">
                      <div>
                        <span className="block text-[10px] uppercase tracking-widest font-bold text-luxury-gold mb-1">Originator</span>
                        <p className="text-lg font-serif font-bold text-luxury-ink">{selectedInquiry.name}</p>
                        <p className="text-[11px] text-luxury-ink/40 font-mono">{selectedInquiry.email}</p>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-widest font-bold text-luxury-gold mb-1">State & Status</span>
                        <div className="flex items-center space-x-2 mt-2">
                           <div className={`px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest border ${
                              selectedInquiry.status === 'completed' 
                                ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                                : selectedInquiry.status === 'rejected'
                                ? 'bg-rose-50 text-rose-600 border-rose-100'
                                : 'bg-luxury-gold/10 text-luxury-gold border-luxury-gold/20'
                            }`}>
                              {selectedInquiry.status === 'completed' ? 'Approved' : selectedInquiry.status}
                           </div>
                        </div>
                      </div>
                    </div>

                    {!isEditing && selectedInquiry.status === 'pending' && (
                      <div className="p-6 bg-luxury-white border border-luxury-gold/20 rounded-sm flex items-center justify-between">
                        <div className="flex items-center space-x-3 text-luxury-ink">
                          <AlertCircle size={20} className="text-luxury-gold" />
                          <span className="text-[11px] font-bold uppercase tracking-widest">Awaiting Executive Decision</span>
                        </div>
                        <div className="flex space-x-3">
                          <button 
                            onClick={() => handleStatusUpdate(selectedInquiry.id, 'completed')}
                            className="bg-emerald-600 text-white px-6 py-2 rounded-sm text-[9px] font-bold uppercase tracking-widest hover:bg-emerald-700 transition-colors"
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(selectedInquiry.id, 'rejected')}
                            className="bg-rose-600 text-white px-6 py-2 rounded-sm text-[9px] font-bold uppercase tracking-widest hover:bg-rose-700 transition-colors"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    )}
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest font-bold text-luxury-gold mb-4">Subject Matter</span>
                      <div className="p-4 bg-luxury-white rounded-sm text-sm font-semibold text-luxury-ink">
                        {selectedInquiry.subject}
                      </div>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest font-bold text-luxury-gold mb-4">Case Statement</span>
                      <div className="p-6 bg-luxury-white rounded-sm text-sm text-luxury-ink/80 leading-relaxed italic border-l-2 border-luxury-gold">
                        "{selectedInquiry.message}"
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-8 border-t border-luxury-ink/5 flex justify-end space-x-4">
                {isEditing ? (
                  <>
                    <button 
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-3 rounded-sm text-[10px] font-bold uppercase tracking-widest text-luxury-ink/40 hover:text-luxury-ink"
                    >
                      Abort
                    </button>
                    <button 
                      onClick={handleSaveEdit}
                      className="bg-luxury-ink text-white px-8 py-3 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-luxury-gold hover:text-luxury-ink transition-colors flex items-center space-x-2"
                    >
                      <Save size={14} />
                      <span>Sync Record</span>
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => handleOpenEdit(selectedInquiry)}
                    className="bg-luxury-gold text-white px-8 py-3 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-luxury-ink transition-colors flex items-center space-x-2"
                  >
                    <Edit2 size={14} />
                    <span>Engage Editor</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Custom Confirmation Modal */}
      <AnimatePresence>
        {inquiryToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInquiryToDelete(null)}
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
                  <h3 className="text-xl font-serif font-bold italic text-luxury-ink mb-2">Confirm Data Purge</h3>
                  <p className="text-[11px] text-luxury-ink/60 uppercase tracking-widest font-bold leading-relaxed">
                    You are about to permanently remove this client record from the global firm registry.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 w-full pt-4">
                  <button 
                    onClick={() => setInquiryToDelete(null)}
                    className="px-6 py-4 rounded-sm text-[10px] font-bold uppercase tracking-widest text-luxury-ink/40 hover:text-luxury-ink transition-colors border border-luxury-ink/5"
                  >
                    Abort
                  </button>
                  <button 
                    onClick={() => handleDelete(inquiryToDelete)}
                    className="bg-rose-600 text-white px-6 py-4 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-rose-700 transition-all shadow-lg"
                  >
                    Confirm Purge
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

export default InquiriesList;
