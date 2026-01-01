
import React from 'react';
import { Search, Bell, Plus, FileInput } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onImportClick: () => void;
  onAddCompany: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, searchQuery, setSearchQuery, onImportClick, onAddCompany }) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 flex items-center justify-between px-8 shrink-0">
      <div className="flex flex-col">
        <h2 className="text-lg font-bold text-slate-800 leading-tight">{title}</h2>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" size={18} />
          <input 
            type="text" 
            placeholder="Müşteri, etiket, ürün ara..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm w-80 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 border-l border-slate-200 ml-2 pl-4">
          <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 relative transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
          </button>
          
          <div className="flex items-center gap-2 px-3 py-1.5 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors">
             <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs">
                CÖ
             </div>
             <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-slate-700">Caner Özcan</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Yönetici</p>
             </div>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-4">
          <button 
            onClick={onImportClick}
            className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <FileInput size={16} />
            İçe Aktar
          </button>
          <button 
            onClick={onAddCompany}
            className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-sm shadow-blue-500/20 transition-all font-bold"
          >
            <Plus size={16} />
            Şirket Ekle
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
