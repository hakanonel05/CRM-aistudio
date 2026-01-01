
import React, { useState } from 'react';
import { Plus, Check } from 'lucide-react';

interface DynamicSelectProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  onAddNew: (newValue: string) => void;
  placeholder?: string;
}

const DynamicSelect: React.FC<DynamicSelectProps> = ({ label, options, value, onChange, onAddNew, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOptions = options.filter(opt => 
    opt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isNewValue = searchTerm && !options.some(opt => opt.toLowerCase() === searchTerm.toLowerCase());

  return (
    <div className="space-y-1 relative">
      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</label>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm cursor-pointer flex justify-between items-center hover:border-blue-400 transition-colors"
      >
        <span className={value ? 'text-slate-800' : 'text-slate-400'}>
          {value || placeholder || 'Seçiniz...'}
        </span>
        <div className="w-2 h-2 border-r-2 border-b-2 border-slate-400 rotate-45 mb-1" />
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-2 border-b border-slate-100">
            <input 
              autoFocus
              type="text"
              placeholder="Ara veya yeni ekle..."
              className="w-full px-3 py-1.5 text-sm bg-slate-50 border-none focus:ring-0 rounded-md"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <div className="max-h-48 overflow-y-auto p-1">
            {filteredOptions.map((opt) => (
              <div 
                key={opt}
                onClick={() => { onChange(opt); setIsOpen(false); setSearchTerm(''); }}
                className="px-3 py-2 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg flex items-center justify-between cursor-pointer transition-colors"
              >
                {opt}
                {value === opt && <Check size={14} className="text-blue-600" />}
              </div>
            ))}
            {isNewValue && (
              <div 
                onClick={() => { onAddNew(searchTerm); onChange(searchTerm); setIsOpen(false); setSearchTerm(''); }}
                className="px-3 py-2 text-sm text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg flex items-center gap-2 cursor-pointer transition-colors font-semibold"
              >
                <Plus size={14} /> "{searchTerm}" olarak ekle
              </div>
            )}
            {!isNewValue && filteredOptions.length === 0 && (
              <div className="px-3 py-4 text-xs text-slate-400 text-center italic">Sonuç bulunamadı</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DynamicSelect;
