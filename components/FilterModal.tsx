
import React, { useState } from 'react';
import { X, Plus, Trash2, Filter, Save, ChevronDown } from 'lucide-react';
import { Company, SavedView, FilterCondition, FilterOperator } from '../types';

interface FilterModalProps {
  onClose: () => void;
  onSave: (view: SavedView) => void;
}

const FIELDS: { id: keyof Company; label: string }[] = [
  { id: 'name', label: 'Firma Adı' },
  { id: 'market', label: 'Market' },
  { id: 'application', label: 'Application' },
  { id: 'city', label: 'Şehir' },
  { id: 'status', label: 'Durum' },
  { id: 'callStatus', label: 'Arama Bilgisi' },
  { id: 'owner', label: 'Takip Eden Kişi' },
  { id: 'priority', label: 'Öncelik' }
];

const OPERATORS: { id: FilterOperator; label: string }[] = [
  { id: 'is', label: 'eşittir' },
  { id: 'is not', label: 'eşit değildir' },
  { id: 'contains', label: 'içerir' },
  { id: 'does not contain', label: 'içermez' },
  { id: 'starts with', label: 'başlar' },
  { id: 'ends with', label: 'biter' }
];

const FilterModal: React.FC<FilterModalProps> = ({ onClose, onSave }) => {
  const [viewName, setViewName] = useState('');
  const [conditions, setConditions] = useState<FilterCondition[]>([
    { id: '1', field: 'market', operator: 'is', value: '' }
  ]);

  const addCondition = () => {
    setConditions([...conditions, { id: Math.random().toString(), field: 'name', operator: 'contains', value: '' }]);
  };

  const removeCondition = (id: string) => {
    setConditions(conditions.filter(c => c.id !== id));
  };

  const updateCondition = (id: string, updates: Partial<FilterCondition>) => {
    setConditions(conditions.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const handleSave = () => {
    if (!viewName.trim()) return;
    onSave({
      id: Math.random().toString(),
      name: viewName,
      icon: 'table',
      conditions
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 animate-in fade-in">
      <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in duration-300">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
              <Filter size={24} />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">Gelişmiş Filtrele</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Özel bir veri görünümü oluşturun</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2.5 rounded-full hover:bg-slate-100 text-slate-400 transition-colors"><X size={24} /></button>
        </div>

        <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto no-scrollbar">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Görünüm Adı</label>
            <input 
              autoFocus
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-[14px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 transition-all"
              placeholder="Örn: Aktif İstanbul Müşterileri"
              value={viewName}
              onChange={e => setViewName(e.target.value)}
            />
          </div>

          <div className="space-y-4">
             <div className="flex items-center justify-between">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Filtre Koşulları</p>
                <button onClick={addCondition} className="text-[10px] font-black text-blue-600 flex items-center gap-1 hover:underline"><Plus size={14}/> KOŞUL EKLE</button>
             </div>
             
             <div className="space-y-3">
               {conditions.map((cond) => (
                 <div key={cond.id} className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-2xl animate-in slide-in-from-top-2">
                   <select 
                    className="bg-white px-3 py-2 rounded-xl text-xs font-bold text-slate-700 outline-none border border-slate-100"
                    value={cond.field}
                    onChange={e => updateCondition(cond.id, { field: e.target.value as any })}
                   >
                     {FIELDS.map(f => <option key={f.id} value={f.id}>{f.label}</option>)}
                   </select>
                   
                   <select 
                    className="bg-white px-3 py-2 rounded-xl text-xs font-bold text-blue-600 outline-none border border-slate-100"
                    value={cond.operator}
                    onChange={e => updateCondition(cond.id, { operator: e.target.value as any })}
                   >
                     {OPERATORS.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
                   </select>

                   <input 
                    className="flex-1 bg-white px-4 py-2 rounded-xl text-xs font-bold text-slate-700 outline-none border border-slate-100"
                    placeholder="Değer yazın..."
                    value={cond.value}
                    onChange={e => updateCondition(cond.id, { value: e.target.value })}
                   />

                   <button onClick={() => removeCondition(cond.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={16}/></button>
                 </div>
               ))}
             </div>
          </div>
        </div>

        <div className="p-8 bg-slate-50/50 border-t border-slate-100 flex justify-end gap-4">
           <button onClick={onClose} className="px-8 py-4 text-xs font-black text-slate-400 hover:text-slate-600 uppercase tracking-widest">İptal</button>
           <button 
            onClick={handleSave}
            disabled={!viewName.trim()}
            className="px-12 py-4 bg-blue-600 text-white rounded-2xl font-black text-xs hover:bg-blue-700 shadow-xl shadow-blue-500/20 transition-all uppercase tracking-widest disabled:opacity-50"
           >
             <div className="flex items-center gap-2"><Save size={16}/> GÖRÜNÜMÜ KAYDET</div>
           </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
