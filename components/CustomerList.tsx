
import React, { useState } from 'react';
import { 
  TableProperties, ChevronDown, Check, ExternalLink, 
  FilterX, Search, Target, MapPin, User
} from 'lucide-react';
import { Company } from '../types';

interface CustomerListProps {
  companies: Company[];
  onSelectCompany: (company: Company) => void;
  onUpdateCompanyField: (id: string, field: keyof Company, value: any) => void;
  markets: string[];
  applications: string[];
  cities: string[];
  statuses: string[];
  callStatuses: string[];
  owners: string[];
  onAddNewOption: (type: string, value: string) => void;
  quickFilters: Partial<Record<keyof Company, string>>;
  setQuickFilters: (filters: Partial<Record<keyof Company, string>>) => void;
}

const getTagColor = (str: string) => {
  const colors = [
    { bg: 'bg-blue-50', text: 'text-blue-600' },
    { bg: 'bg-emerald-50', text: 'text-emerald-600' },
    { bg: 'bg-rose-50', text: 'text-rose-600' },
    { bg: 'bg-amber-50', text: 'text-amber-600' },
    { bg: 'bg-violet-50', text: 'text-violet-600' },
    { bg: 'bg-cyan-50', text: 'text-cyan-600' },
  ];
  if (!str) return colors[0];
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
};

const CustomerList: React.FC<CustomerListProps> = ({ 
  companies, onSelectCompany, onUpdateCompanyField, 
  markets, applications, cities, statuses, callStatuses, owners,
  onAddNewOption, quickFilters, setQuickFilters
}) => {
  
  const handleQuickFilterChange = (field: keyof Company, value: string) => {
    setQuickFilters({ ...quickFilters, [field]: value === quickFilters[field] ? undefined : value });
  };

  return (
    <div className="h-full flex flex-col bg-white overflow-hidden">
      {/* QUICK ACCESS BAR - ÜST BÖLÜM */}
      <div className="bg-[#f8fafc] border-b border-slate-200 px-6 py-3 flex items-center gap-4 shrink-0">
        <div className="flex items-center gap-2 pr-4 border-r border-slate-200 shrink-0">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">HIZLI FİLTRE</p>
           {Object.keys(quickFilters).length > 0 && (
             <button onClick={() => setQuickFilters({})} className="p-1 hover:bg-red-50 text-red-500 rounded transition-colors">
               <FilterX size={14} />
             </button>
           )}
        </div>
        
        <QuickFilterDropdown label="Market" options={markets} value={quickFilters.market} onChange={(v) => handleQuickFilterChange('market', v)} />
        <QuickFilterDropdown label="Application" options={applications} value={quickFilters.application} onChange={(v) => handleQuickFilterChange('application', v)} />
        <QuickFilterDropdown label="Durum" options={statuses} value={quickFilters.status} onChange={(v) => handleQuickFilterChange('status', v)} />
      </div>

      {/* ANA TABLO */}
      <div className="flex-1 overflow-auto bg-white no-scrollbar relative">
        <table className="w-full text-left border-separate border-spacing-0 table-fixed min-w-[2800px]">
          <thead className="sticky top-0 z-20">
            <tr className="bg-[#f8fafc]">
              <th className="w-12 px-6 py-4 border-b border-r border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">#</th>
              <th className="w-80 px-6 py-4 border-b border-r border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <div className="flex items-center gap-2"><TableProperties size={14} className="text-slate-300"/> FIRMA ADI</div>
              </th>
              <th className="w-48 px-6 py-4 border-b border-r border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">ARAMA BILGISI</th>
              <th className="w-56 px-6 py-4 border-b border-r border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">MARKET</th>
              <th className="w-64 px-6 py-4 border-b border-r border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">APPLICATION</th>
              <th className="w-40 px-6 py-4 border-b border-r border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">ŞEHİR</th>
              <th className="w-40 px-6 py-4 border-b border-r border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">İLÇE</th>
              <th className="w-64 px-6 py-4 border-b border-r border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">WEB</th>
              <th className="w-48 px-6 py-4 border-b border-r border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right pr-10">POTANSIYEL</th>
              <th className="w-56 px-6 py-4 border-b border-r border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">TAKIP EDEN</th>
              <th className="w-56 px-6 py-4 border-b border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">DURUM</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {companies.map((company, idx) => (
              <tr key={company.id} className="group hover:bg-slate-50/50 transition-all duration-75">
                <td className="px-6 py-3 text-[11px] font-bold text-slate-300 border-r border-slate-50">{idx + 1}</td>
                <td className="px-6 py-3 border-r border-slate-50">
                  <div className="flex items-center justify-between group/cell">
                    <span className="text-[13px] font-bold text-slate-800">{company.name}</span>
                    <button onClick={() => onSelectCompany(company)} className="opacity-0 group-hover/cell:opacity-100 text-blue-500 hover:bg-blue-50 p-1 rounded transition-all">
                      <ExternalLink size={14} />
                    </button>
                  </div>
                </td>
                <td className="px-2 py-2 border-r border-slate-50">
                   <AirtableSelect value={company.callStatus || 'Yapılacak'} options={callStatuses} onChange={(v) => onUpdateCompanyField(company.id, 'callStatus', v)} onAddNew={(v) => onAddNewOption('call', v)} isTag />
                </td>
                <td className="px-2 py-2 border-r border-slate-50">
                   <AirtableSelect value={company.market} options={markets} onChange={(v) => onUpdateCompanyField(company.id, 'market', v)} onAddNew={(v) => onAddNewOption('market', v)} isTag />
                </td>
                <td className="px-2 py-2 border-r border-slate-50">
                   <AirtableSelect value={company.application} options={applications} onChange={(v) => onUpdateCompanyField(company.id, 'application', v)} onAddNew={(v) => onAddNewOption('app', v)} isTag />
                </td>
                <td className="px-2 py-2 border-r border-slate-50">
                   <AirtableSelect value={company.city} options={cities} onChange={(v) => onUpdateCompanyField(company.id, 'city', v)} onAddNew={(v) => onAddNewOption('city', v)} />
                </td>
                <td className="px-6 py-3 border-r border-slate-50 text-[13px] text-slate-600">{company.district}</td>
                <td className="px-6 py-3 border-r border-slate-50">
                  <a href={company.web?.startsWith('http') ? company.web : `https://${company.web}`} target="_blank" rel="noreferrer" 
                    className="text-[13px] text-blue-600 hover:underline truncate block">
                    {company.web || '-'}
                  </a>
                </td>
                <td className="px-6 py-3 border-r border-slate-50 text-[13px] font-bold text-slate-700 text-right pr-10">
                  ${company.potentialValue?.toLocaleString() || '0'}
                </td>
                <td className="px-2 py-2 border-r border-slate-50">
                   <AirtableSelect value={company.owner} options={owners} onChange={(v) => onUpdateCompanyField(company.id, 'owner', v)} onAddNew={(v) => onAddNewOption('owner', v)} />
                </td>
                <td className="px-2 py-2">
                   <AirtableSelect value={company.status} options={statuses} onChange={(v) => onUpdateCompanyField(company.id, 'status', v)} onAddNew={(v) => onAddNewOption('status', v)} isTag />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AirtableSelect: React.FC<{ value: string; options: string[]; onChange: (v: string) => void; onAddNew: (v: string) => void; isTag?: boolean }> = ({ value, options, onChange, onAddNew, isTag }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const filtered = (options || []).filter(o => o.toLowerCase().includes(search.toLowerCase()));
  const isNew = search && !options.some(o => o.toLowerCase() === search.toLowerCase());
  const tagStyle = isTag && value ? getTagColor(value) : null;

  return (
    <div className="relative w-full h-full flex items-center group/select px-1">
      <div 
        onClick={() => setIsOpen(!isOpen)} 
        className={`w-full px-2 py-1.5 rounded flex justify-between items-center cursor-pointer border border-transparent group-hover/select:border-slate-200 transition-all min-h-[32px] ${tagStyle ? `${tagStyle.bg} ${tagStyle.text}` : 'hover:bg-slate-50'}`}
      >
        <span className={`text-[12px] font-bold truncate uppercase ${tagStyle ? '' : 'text-slate-700 font-medium'}`}>{value || 'Seç'}</span>
        <ChevronDown size={12} className="text-slate-300 shrink-0 opacity-0 group-hover/select:opacity-100" />
      </div>
      
      {isOpen && (
        <>
          <div className="fixed inset-0 z-[60]" onClick={() => setIsOpen(false)} />
          <div className="absolute z-[70] left-0 top-full mt-1 w-64 bg-white border border-slate-200 rounded-xl shadow-2xl p-1 animate-in zoom-in duration-100">
            <div className="p-2 border-b border-slate-50">
              <input autoFocus className="w-full px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-xs outline-none focus:ring-1 focus:ring-blue-500" placeholder="Ara veya yeni ekle..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="max-h-56 overflow-y-auto p-1 space-y-0.5 no-scrollbar">
              {filtered.map(opt => (
                <div key={opt} onClick={() => { onChange(opt); setIsOpen(false); setSearch(''); }} className={`px-3 py-2 text-xs font-bold rounded-lg cursor-pointer flex items-center justify-between group/opt ${value === opt ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                  {opt}
                  {value === opt && <Check size={12}/>}
                </div>
              ))}
              {isNew && (
                <div onClick={() => { onAddNew(search); onChange(search); setIsOpen(false); setSearch(''); }} className="px-3 py-2 text-xs font-bold text-emerald-600 bg-emerald-50 rounded-lg cursor-pointer border border-emerald-100 mt-1">
                   + "{search}" olarak ekle
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const QuickFilterDropdown: React.FC<{ label: string; options: string[]; value: string | undefined; onChange: (v: string) => void }> = ({ label, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isActive = !!value;

  return (
    <div className="relative shrink-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`px-3 py-1.5 rounded border text-[11px] font-black transition-all flex items-center gap-2 uppercase tracking-widest ${isActive ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}
      >
        {isActive ? value : label}
        <ChevronDown size={14} className={isActive ? 'text-white' : 'text-slate-300'} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute z-50 left-0 top-full mt-1 w-56 bg-white border border-slate-200 rounded-xl shadow-xl p-1 animate-in zoom-in duration-75">
             <div className="max-h-64 overflow-y-auto no-scrollbar">
               {options.map(opt => (
                 <div key={opt} onClick={() => { onChange(opt); setIsOpen(false); }} className={`px-3 py-2 text-xs font-bold rounded-lg cursor-pointer flex items-center justify-between group ${value === opt ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'}`}>
                   {opt}
                   {value === opt && <Check size={14} />}
                 </div>
               ))}
             </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CustomerList;
