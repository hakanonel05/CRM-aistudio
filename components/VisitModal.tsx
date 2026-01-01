
import React, { useState } from 'react';
import { X, Save, Bell, Tag } from 'lucide-react';
import { Visit, Company } from '../types';

interface VisitModalProps {
  companies: Company[];
  onClose: () => void;
  onSave: (visit: Visit) => void;
}

const VisitModal: React.FC<VisitModalProps> = ({ companies, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    companyId: '',
    date: new Date().toISOString().split('T')[0],
    notes: '',
    visitor: 'Caner Özcan',
    followUpDate: '',
    tags: [] as string[]
  });
  const [tagInput, setTagInput] = useState('');
  const [hasFollowUp, setHasFollowUp] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const company = companies.find(c => c.id === formData.companyId);
    if (!company) return;

    onSave({
      id: Math.random().toString(36).substr(2, 9),
      companyId: company.id,
      companyName: company.name,
      date: formData.date,
      notes: formData.notes,
      visitor: formData.visitor,
      tags: formData.tags,
      followUp: hasFollowUp && formData.followUpDate ? {
        date: formData.followUpDate,
        note: 'Ziyaret sonrası takip',
        completed: false
      } : undefined
    });
  };

  const addTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!formData.tags.includes(tagInput.trim())) {
        setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
      }
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-800">Yeni Ziyaret Kaydı</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-400"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[80vh] overflow-y-auto no-scrollbar">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Müşteri Seçin</label>
            <select required className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
              value={formData.companyId} onChange={e => setFormData({...formData, companyId: e.target.value})}>
              <option value="">Seçiniz...</option>
              {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ziyaret Tarihi</label>
            <input type="date" required className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
              value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ziyaret Notları</label>
            <textarea required rows={4} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
              placeholder="Görüşme detaylarını buraya yazın..." value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5"><Tag size={12}/> Etiketler</label>
            <input 
              type="text" 
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none"
              placeholder="Etiket yazıp Enter'a basın..."
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={addTag}
            />
            <div className="flex flex-wrap gap-2 pt-1">
              {formData.tags.map(tag => (
                <span key={tag} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded flex items-center gap-1 border border-emerald-100">
                  #{tag} <X size={10} className="cursor-pointer" onClick={() => removeTag(tag)} />
                </span>
              ))}
            </div>
          </div>

          <section className="space-y-4 pt-4 border-t border-slate-100">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                checked={hasFollowUp} onChange={e => setHasFollowUp(e.target.checked)} />
              <span className="text-sm font-bold text-slate-700 group-hover:text-emerald-600 transition-colors uppercase tracking-tighter">Follow-up olarak işaretle</span>
            </label>
            
            {hasFollowUp && (
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 animate-in fade-in slide-in-from-top-2">
                <label className="text-[10px] font-bold text-amber-700 uppercase block mb-1">Takip Tarihi</label>
                <input type="date" className="w-full px-4 py-2 bg-white border border-amber-200 rounded-xl text-sm outline-none"
                  value={formData.followUpDate} onChange={e => setFormData({...formData, followUpDate: e.target.value})} />
              </div>
            )}
          </section>

          <div className="flex justify-end gap-3 pt-4 shrink-0">
            <button type="button" onClick={onClose} className="px-6 py-2 text-sm font-bold text-slate-400 uppercase tracking-widest">İptal</button>
            <button type="submit" className="px-8 py-2 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700 shadow-xl shadow-emerald-500/20 uppercase tracking-widest">Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VisitModal;
