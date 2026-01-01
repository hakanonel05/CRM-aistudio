
import React, { useState } from 'react';
import { X, Save, User, Mail, Phone, Briefcase } from 'lucide-react';
import { Contact } from '../types';

interface PersonModalProps {
  onClose: () => void;
  onSave: (person: Contact) => void;
}

const PersonModal: React.FC<PersonModalProps> = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState<Partial<Contact>>({
    name: '',
    position: '',
    email: '',
    phone: '',
    linkedIn: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData as Contact,
      id: 'p-' + Date.now()
    });
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="text-xl font-bold text-slate-800">Yeni Kişi Ekle</h3>
            <p className="text-xs text-slate-500">Şirket için yeni iletişim kişisi oluşturun.</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 text-slate-400 transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ad Soyad</label>
            <div className="relative">
              <input required className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ünvan / Pozisyon</label>
            <div className="relative">
              <input className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                value={formData.position} onChange={e => setFormData({...formData, position: e.target.value})} />
              <Briefcase size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">E-Posta</label>
              <div className="relative">
                <input type="email" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Telefon</label>
              <div className="relative">
                <input className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-6 py-2.5 text-xs font-bold text-slate-400 uppercase tracking-widest">İptal</button>
            <button type="submit" className="px-10 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-xs hover:bg-blue-700 shadow-xl shadow-blue-500/20 uppercase tracking-widest flex items-center gap-2">
              <Save size={16} /> Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PersonModal;
