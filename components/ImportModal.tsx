
import React, { useState, useMemo } from 'react';
import { X, FileText, Calendar, Upload, Download, ArrowLeft, AlertTriangle, CheckCircle2, AlertCircle, RotateCcw, UserMinus, UserPlus, Building2, Search, ChevronRight } from 'lucide-react';
import { Company, LeadStatus } from '../types';

interface ImportModalProps {
  companies: Company[];
  onClose: () => void;
  onImportDone?: (newCompanies: Company[]) => void;
}

const calculateSimilarity = (s1: string, s2: string): number => {
  const longer = s1.toLowerCase().trim();
  const shorter = s2.toLowerCase().trim();
  if (longer === shorter) return 1.0;
  const longerLength = Math.max(longer.length, shorter.length);
  if (longerLength === 0) return 1.0;
  
  const editDistance = (str1: string, str2: string) => {
    const costs = [];
    for (let i = 0; i <= str1.length; i++) {
      let lastValue = i;
      for (let j = 0; j <= str2.length; j++) {
        if (i === 0) costs[j] = j;
        else if (j > 0) {
          let newValue = costs[j - 1];
          if (str1.charAt(i - 1) !== str2.charAt(j - 1))
            newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
          costs[j - 1] = lastValue;
          lastValue = newValue;
        }
      }
      if (i > 0) costs[str2.length] = lastValue;
    }
    return costs[str2.length];
  };

  const distance = editDistance(longer, shorter);
  return (longerLength - distance) / longerLength;
};

const ImportModal: React.FC<ImportModalProps> = ({ companies, onClose, onImportDone }) => {
  const [step, setStep] = useState(1); // 1: Tip Seçimi, 1.5: Şirket Seçimi (Ziyaret için), 2: Dosya Yükle, 3: Önizleme
  const [importType, setImportType] = useState<'company' | 'visit' | null>(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [companySearch, setCompanySearch] = useState('');
  
  const [importedData, setImportedData] = useState<Company[]>([]);
  const [conflicts, setConflicts] = useState<{ importedId: string, match: Company, score: number }[]>([]);
  const [errors, setErrors] = useState<{ row: number, message: string }[]>([]);
  const [excludedIds, setExcludedIds] = useState<Set<string>>(new Set());

  const filteredCompanies = useMemo(() => 
    companies.filter(c => c.name.toLowerCase().includes(companySearch.toLowerCase())), 
    [companies, companySearch]
  );

  const handleSimulatedUpload = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const mockImported: Company[] = [
        { id: 'imp_1', name: 'Cedit Makina', market: 'Metal', application: 'Baskı', city: 'Adana', district: 'Seyhan', status: LeadStatus.BEKLEMEDE, owner: 'Sistem', lastContact: '', phone: '', email: '', tags: [], products: [], competitors: [], partners: [] },
        { id: 'imp_2', name: 'Zirve Gıda Ltd.', market: 'F&B', application: 'Paketleme', city: 'Kayseri', district: 'Merkez', status: LeadStatus.BEKLEMEDE, owner: 'Sistem', lastContact: '', phone: '', email: '', tags: [], products: [], competitors: [], partners: [] },
        { id: 'imp_3', name: '', market: 'Enerji', application: 'Panel', city: 'Ankara', district: 'Çankaya', status: LeadStatus.BEKLEMEDE, owner: 'Sistem', lastContact: '', phone: '', email: '', tags: [], products: [], competitors: [], partners: [] },
      ];

      const foundConflicts: any[] = [];
      const foundErrors: any[] = [];
      const autoExcluded = new Set<string>();

      mockImported.forEach((imp, index) => {
        if (!imp.name && importType === 'company') {
          foundErrors.push({ row: index + 1356, message: 'Eksik zorunlu alan - Firma Adı' });
          autoExcluded.add(imp.id);
          return;
        }

        if (importType === 'company') {
          companies.forEach(existing => {
            const score = calculateSimilarity(imp.name, existing.name);
            if (score > 0.7) foundConflicts.push({ importedId: imp.id, match: existing, score });
          });
        }
      });

      setImportedData(mockImported);
      setConflicts(foundConflicts);
      setErrors(foundErrors);
      setExcludedIds(autoExcluded);
      setIsProcessing(false);
      setStep(3);
    }, 1500);
  };

  const toggleExclude = (id: string) => {
    const next = new Set(excludedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExcludedIds(next);
  };

  const finalImportCount = importedData.filter(d => !excludedIds.has(d.id)).length;

  const renderStep1 = () => (
    <div className="p-10 space-y-10">
      <div className="text-center">
        <h3 className="text-2xl font-black text-slate-800 mb-2 uppercase">Veri İçe Aktar</h3>
        <p className="text-sm text-slate-400 font-medium italic">Sistemi beslemek için veri tipini seçin</p>
      </div>
      <div className="grid grid-cols-2 gap-8">
        <button onClick={() => { setImportType('company'); setStep(2); }} className="group p-10 rounded-[40px] border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 transition-all text-center flex flex-col items-center shadow-sm">
          <div className="w-20 h-20 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><FileText size={40} /></div>
          <h4 className="font-bold text-slate-800 text-sm uppercase">Şirket Verileri</h4>
          <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-widest">Excel / CSV Şirket Listesi</p>
        </button>
        <button onClick={() => { setImportType('visit'); setStep(1.5); }} className="group p-10 rounded-[40px] border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all text-center flex flex-col items-center shadow-sm">
          <div className="w-20 h-20 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Calendar size={40} /></div>
          <h4 className="font-bold text-slate-800 text-sm uppercase">Ziyaret Raporları</h4>
          <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-widest">Önce Şirket Seçilmeli</p>
        </button>
      </div>
    </div>
  );

  const renderStep1_5 = () => (
    <div className="p-10 space-y-8 flex flex-col h-[70vh]">
      <div className="flex items-center gap-4">
        <button onClick={() => setStep(1)} className="p-2.5 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"><ArrowLeft size={24}/></button>
        <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">1. Şirket Seçimi</h3>
      </div>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
        <input type="text" placeholder="Ziyaretin ait olduğu şirketi bulun..." className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm" value={companySearch} onChange={e => setCompanySearch(e.target.value)} />
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 pr-2">
        {filteredCompanies.map(c => (
          <button key={c.id} onClick={() => { setSelectedCompanyId(c.id); setStep(2); }} className="w-full p-4 bg-white border border-slate-100 rounded-2xl flex items-center justify-between hover:border-emerald-300 hover:bg-emerald-50 transition-all group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-white transition-colors"><Building2 size={20}/></div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-700">{c.name}</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold">{c.city}</p>
              </div>
            </div>
            <ChevronRight size={18} className="text-slate-300 group-hover:text-emerald-500" />
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="p-10 space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => setStep(importType === 'visit' ? 1.5 : 1)} className="p-2.5 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"><ArrowLeft size={24}/></button>
        <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">2. Dosya Yükleme</h3>
      </div>
      {importType === 'visit' && selectedCompanyId && (
        <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-3xl flex items-center gap-4">
          <div className="p-2.5 bg-white rounded-xl text-emerald-600 shadow-sm"><Building2 size={20} /></div>
          <div>
            <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Seçili Şirket</p>
            <p className="text-sm font-black text-emerald-800">{companies.find(c => c.id === selectedCompanyId)?.name}</p>
          </div>
        </div>
      )}
      <div onClick={handleSimulatedUpload} className={`w-full h-64 border-2 border-dashed border-slate-200 rounded-[48px] flex flex-col items-center justify-center gap-4 group cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all ${isProcessing ? 'animate-pulse' : ''}`}>
        {isProcessing ? (
          <div className="flex flex-col items-center gap-4">
             <RotateCcw className="animate-spin text-blue-500" size={40} />
             <p className="text-sm font-black text-blue-600 uppercase tracking-widest">Okunuyor...</p>
          </div>
        ) : (
          <>
            <div className="w-16 h-16 rounded-3xl bg-slate-50 text-slate-300 flex items-center justify-center group-hover:bg-blue-100 group-hover:text-blue-500 transition-all"><Upload size={32} /></div>
            <div className="text-center px-6">
              <p className="text-base font-black text-slate-700">Analiz Başlatmak İçin Dosya Seçin</p>
              <p className="text-[11px] text-slate-400 mt-2 font-bold uppercase tracking-widest">Excel / CSV Desteklenir</p>
            </div>
          </>
        )}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="p-10 space-y-6 max-h-[85vh] overflow-y-auto no-scrollbar">
      <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
        <div className="p-2.5 bg-emerald-500 text-white rounded-2xl"><FileText size={24}/></div>
        <h3 className="text-lg font-black text-slate-800">Veri İçe Aktarma Önizlemesi</h3>
      </div>

      <div className="bg-[#f0fff4] border border-[#dcfce7] rounded-[32px] p-6 flex items-center gap-4 shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#22c55e] shadow-sm"><CheckCircle2 size={24} /></div>
        <div>
          <h4 className="text-sm font-bold text-[#166534]">Dosya Başarıyla Okundu</h4>
          <p className="text-xs font-bold text-[#22c55e]">{importedData.length} kayıt tespit edildi</p>
        </div>
      </div>

      {errors.length > 0 && (
        <div className="bg-[#fff5f5] border border-[#fee2e2] rounded-[32px] p-6 space-y-3">
          <div className="flex items-center gap-2 text-[#c53030] font-black text-xs uppercase tracking-widest"><AlertCircle size={18} /> Hatalar ({errors.length})</div>
          {errors.map((err, i) => <p key={i} className="text-[11px] text-[#c53030] font-bold">• Satır {err.row}: {err.message}</p>)}
        </div>
      )}

      {conflicts.length > 0 && (
        <div className="bg-[#fffbeb] border border-[#fef3c7] rounded-[32px] p-6 space-y-4 shadow-sm border-l-4 border-l-amber-400">
          <div className="flex items-center gap-2 text-[#b45309] font-black text-xs uppercase tracking-widest"><AlertTriangle size={18} /> Benzerlik Uyarıları ({conflicts.length})</div>
          <div className="max-h-64 overflow-y-auto no-scrollbar space-y-2 pr-2">
            {conflicts.map((conf, i) => {
              const impComp = importedData.find(d => d.id === conf.importedId)!;
              const isExcluded = excludedIds.has(impComp.id);
              return (
                <div key={i} className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${isExcluded ? 'bg-slate-100 border-slate-200 opacity-50' : 'bg-white border-[#fde68a] shadow-sm'}`}>
                  <p className="text-[11px] font-bold text-slate-700 flex-1">
                    "<span className="text-blue-600">{impComp.name}</span>" mevcut "<span className="text-amber-600">{conf.match.name}</span>" ile %{Math.round(conf.score * 100)} benzer
                  </p>
                  <button onClick={() => toggleExclude(impComp.id)} className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 ${isExcluded ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {isExcluded ? <><UserPlus size={12}/> Ekle</> : <><UserMinus size={12}/> Yoksay</>}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex gap-4 pt-6">
        <button onClick={() => setStep(2)} className="flex-1 py-4 text-xs font-black text-slate-500 bg-slate-50 rounded-[24px] uppercase tracking-widest hover:bg-slate-100">Geri</button>
        <button onClick={onClose} className="flex-[2] py-4 text-xs font-black text-white bg-[#00a651] rounded-[24px] shadow-xl shadow-emerald-500/20 uppercase tracking-widest hover:bg-[#008c44] transition-all">
          {finalImportCount} Kaydı Sisteme Aktar
        </button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 animate-in fade-in">
      <div className="bg-white w-full max-w-2xl rounded-[48px] shadow-2xl relative overflow-hidden animate-in slide-in-from-bottom-8">
        <button onClick={onClose} className="absolute top-8 right-8 p-2.5 rounded-full hover:bg-slate-100 text-slate-400 transition-colors z-20"><X size={24} /></button>
        {step === 1 && renderStep1()}
        {step === 1.5 && renderStep1_5()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </div>
    </div>
  );
};

export default ImportModal;
