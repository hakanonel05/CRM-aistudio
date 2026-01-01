
import React, { useState, useEffect } from 'react';
import { X, Search, AlertTriangle, Plus, Trash2, Box, Info } from 'lucide-react';
import { Company, LeadStatus } from '../types';
import DynamicSelect from './DynamicSelect';

interface CompanyModalProps {
  company?: Company | null;
  existingCompanies: Company[];
  onClose: () => void;
  onSave: (company: Company) => void;
  markets: string[];
  applications: string[];
  products: string[];
  competitors: string[];
  partners: string[];
}

const ABB_PRODUCTS_LIST = ['ACS180', 'ACS380', 'ACS480', 'ACH580', 'ACS580', 'ACS880', 'PLC', 'Servo', 'Diğer'];

const CompanyModal: React.FC<CompanyModalProps> = ({ 
  company, existingCompanies, onClose, onSave, 
  markets: initialMarkets, applications: initialApps, competitors: initialCompetitors, partners: initialPartners 
}) => {
  const [formData, setFormData] = useState<Partial<Company>>({
    name: '', market: '', application: '', city: '', district: '', phone: '', email: '', web: '',
    status: LeadStatus.BEKLEMEDE, owner: 'Caner Özcan', lastContact: new Date().toISOString().split('T')[0],
    potentialValue: 0, products: [], competitors: [], partners: [], tags: [], description: '', notes: '',
    priority: 'Orta'
  });

  const [markets, setMarkets] = useState(initialMarkets);
  const [apps, setApps] = useState(initialApps);
  const [comps, setComps] = useState(initialCompetitors);
  const [parts, setParts] = useState(initialPartners);

  useEffect(() => {
    if (company) setFormData({ ...company });
  }, [company]);

  const toggleProduct = (prod: string) => {
    const current = formData.products || [];
    setFormData({ ...formData, products: current.includes(prod) ? current.filter(p => p !== prod) : [...current, prod] });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData as Company, id: company?.id || Math.random().toString(36).substr(2, 9) });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 overflow-hidden">
      <div className="bg-white w-full max-w-5xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col max-h-[95vh] animate-in zoom-in duration-300">
        
        {/* Başlık Paneli */}
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
              <Plus size={28} />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Yeni Şirket Kaydı</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Sisteme detaylı veri girişi yapın</p>
            </div>
          </div>
          <button onClick={onClose} className="p-3 rounded-full hover:bg-slate-100 text-slate-400 transition-colors"><X size={24} /></button>
        </div>

        {/* Form Alanı */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-10 space-y-12 no-scrollbar">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Sol Sütun: Temel ve Ticari */}
            <div className="space-y-8">
              <SectionHeader title="TEMEL BİLGİLER" />
              
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Şirket Resmi Adı</label>
                <input required className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all"
                  placeholder="Örn: Anadolu Makina Ltd. Şti." value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <DynamicSelect label="Market / Sektör" options={markets} value={formData.market || ''} 
                  onChange={v => setFormData({...formData, market: v})} onAddNew={v => setMarkets([...markets, v])} />
                <DynamicSelect label="Uygulama Tipi" options={apps} value={formData.application || ''} 
                  onChange={v => setFormData({...formData, application: v})} onAddNew={v => setApps([...apps, v])} />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <DynamicSelect label="Şehir" options={['İstanbul', 'Adana', 'Ankara', 'Bursa', 'İzmir', 'Gaziantep', 'Kocaeli']} value={formData.city || ''} 
                  onChange={v => setFormData({...formData, city: v})} onAddNew={() => {}} />
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">İlçe</label>
                  <input className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none"
                    placeholder="Merkez, Seyhan vb." value={formData.district} onChange={e => setFormData({...formData, district: e.target.value})} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kurumsal Web Sitesi</label>
                <input className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none"
                  placeholder="www.firma.com" value={formData.web} onChange={e => setFormData({...formData, web: e.target.value})} />
              </div>

              <SectionHeader title="FİNANSAL & TİCARİ" />
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Potansiyel Değer ($)</label>
                  <input type="number" className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-emerald-600 outline-none"
                    value={formData.potentialValue} onChange={e => setFormData({...formData, potentialValue: Number(e.target.value)})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Öncelik Durumu</label>
                  <select className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none"
                    value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value as any})}>
                    <option value="Düşük">Düşük</option>
                    <option value="Orta">Orta</option>
                    <option value="Yüksek">Yüksek</option>
                    <option value="Kritik">Kritik</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Sağ Sütun: Teknik ve Bağlantılar */}
            <div className="space-y-8">
              <SectionHeader title="TEKNİK DETAYLAR (ABB)" />
              <div className="p-6 bg-blue-50/30 border border-blue-50 rounded-[32px]">
                <div className="grid grid-cols-3 gap-y-4 gap-x-2">
                  {ABB_PRODUCTS_LIST.map(prod => (
                    <label key={prod} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${formData.products?.includes(prod) ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-500/20' : 'bg-white border-slate-200 group-hover:border-blue-400'}`}>
                        {formData.products?.includes(prod) && <Check className="text-white" size={12} strokeWidth={4} />}
                      </div>
                      <input type="checkbox" className="hidden" checked={formData.products?.includes(prod)} onChange={() => toggleProduct(prod)} />
                      <span className={`text-[11px] font-black transition-colors ${formData.products?.includes(prod) ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`}>{prod}</span>
                    </label>
                  ))}
                </div>
              </div>

              <SectionHeader title="RAKİP & PARTNER BİLGİSİ" />
              <div className="space-y-6">
                <DynamicSelect label="Ana Rakip" options={comps} value={formData.competitors?.[0] || ''} 
                  onChange={v => setFormData({...formData, competitors: [v]})} onAddNew={v => setComps([...comps, v])} />
                <DynamicSelect label="Çalışılan Partner" options={parts} value={formData.partners?.[0] || ''} 
                  onChange={v => setFormData({...formData, partners: [v]})} onAddNew={v => setParts([...parts, v])} />
              </div>

              <SectionHeader title="DİĞER NOTLAR" />
              <div className="space-y-2">
                <textarea rows={4} className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-[32px] text-[13px] font-medium text-slate-700 outline-none resize-none focus:bg-white transition-all"
                  placeholder="Şirket hakkında özel notlar, ziyaretlerden kalan kritik bilgiler..." value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
              </div>
            </div>
          </div>

          {/* Aksiyon Paneli */}
          <div className="flex justify-between items-center pt-10 border-t border-slate-100 shrink-0">
             <button type="button" onClick={onClose} className="px-10 py-4 text-xs font-black text-slate-400 hover:text-red-500 uppercase tracking-widest transition-colors">Vazgeç</button>
             <button type="submit" className="px-20 py-4 bg-blue-600 text-white rounded-[24px] font-black text-xs hover:bg-blue-700 shadow-2xl shadow-blue-500/30 transition-all uppercase tracking-widest">
               ŞİRKETİ KAYDET
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const SectionHeader = ({ title }: { title: string }) => (
  <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] flex items-center gap-3">
    {title} <div className="h-px flex-1 bg-slate-50" />
  </h4>
);

const Check = ({ className, size, strokeWidth }: any) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export default CompanyModal;
