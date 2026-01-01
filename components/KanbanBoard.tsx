
import React, { useState } from 'react';
import { Company, LeadStatus } from '../types';
import { Mail, Phone, MoreVertical, Plus, Bell, Edit2, Trash2, Eye } from 'lucide-react';

interface KanbanBoardProps {
  companies: Company[];
  onMoveCompany: (companyId: string, newStatus: LeadStatus) => void;
  onSelectCompany: (company: Company) => void;
  onEditCompany: (company: Company) => void;
  onDeleteCompany: (id: string) => void;
}

const columns: { status: LeadStatus; label: string; color: string; bgColor: string }[] = [
  { status: LeadStatus.BEKLEMEDE, label: 'Beklemede', color: 'text-amber-600', bgColor: 'bg-amber-50' },
  { status: LeadStatus.ILETISIMDE, label: 'İletişimde', color: 'text-blue-600', bgColor: 'bg-blue-50' },
  { status: LeadStatus.TEKLIF_VERILDI, label: 'Teklif Verildi', color: 'text-purple-600', bgColor: 'bg-purple-50' },
  { status: LeadStatus.CALISIYOR, label: 'Çalışıyor', color: 'text-emerald-600', bgColor: 'bg-emerald-50' },
  { status: LeadStatus.KAZANILDI, label: 'Kazanıldı', color: 'text-teal-600', bgColor: 'bg-teal-50' },
  { status: LeadStatus.KAYBEDILDI, label: 'Kaybedildi', color: 'text-red-600', bgColor: 'bg-red-50' },
];

const KanbanBoard: React.FC<KanbanBoardProps> = ({ companies, onMoveCompany, onSelectCompany, onEditCompany, onDeleteCompany }) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const onDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('companyId', id);
  };

  const onDragOver = (e: React.DragEvent) => e.preventDefault();

  const onDrop = (e: React.DragEvent, status: LeadStatus) => {
    const companyId = e.dataTransfer.getData('companyId');
    onMoveCompany(companyId, status);
  };

  return (
    <div className="p-8 h-full overflow-x-auto" onClick={() => setActiveMenu(null)}>
      <div className="flex gap-6 h-full min-w-max pb-4">
        {columns.map((col) => {
          const columnCompanies = companies.filter(c => c.status === col.status);
          return (
            <div key={col.status} onDragOver={onDragOver} onDrop={(e) => onDrop(e, col.status)}
              className="w-72 flex flex-col h-full bg-slate-50/80 rounded-[32px] border border-slate-100 p-4 shrink-0">
              <div className={`flex items-center justify-between mb-4 px-3 py-2.5 rounded-2xl border-b-2 border-white/50 ${col.bgColor} shadow-sm`}>
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${col.color.replace('text-', 'bg-')}`} />
                  <h4 className={`text-xs font-bold uppercase tracking-widest ${col.color}`}>{col.label}</h4>
                </div>
                <span className="bg-white/80 px-2 py-0.5 rounded-lg text-[10px] font-bold text-slate-500">{columnCompanies.length}</span>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto pr-1 no-scrollbar">
                {columnCompanies.map((company) => (
                  <div key={company.id} draggable onDragStart={(e) => onDragStart(e, company.id)}
                    className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all cursor-grab active:cursor-grabbing group relative animate-in fade-in slide-in-from-bottom-2">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2" onClick={() => onSelectCompany(company)}>
                         <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs shadow-sm">
                           {company.name.charAt(0)}
                         </div>
                         <h5 className="text-xs font-bold text-slate-800 line-clamp-1 group-hover:text-blue-600 transition-colors">{company.name}</h5>
                      </div>
                      <div className="relative">
                        <button onClick={(e) => { e.stopPropagation(); setActiveMenu(activeMenu === company.id ? null : company.id); }}
                          className="text-slate-300 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-50"><MoreVertical size={14} /></button>
                        
                        {activeMenu === company.id && (
                          <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-slate-100 rounded-xl shadow-2xl z-20 py-1.5 animate-in fade-in zoom-in duration-100">
                             <MenuBtn icon={<Eye size={14}/>} label="Görüntüle" onClick={() => onSelectCompany(company)} />
                             <MenuBtn icon={<Edit2 size={14}/>} label="Düzenle" onClick={() => onEditCompany(company)} />
                             <div className="h-px bg-slate-50 my-1 mx-2" />
                             <MenuBtn icon={<Trash2 size={14}/>} label="Sil" color="text-red-500" onClick={() => onDeleteCompany(company.id)} />
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-500 mb-4 line-clamp-2 px-1 leading-relaxed">{company.application}</p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                       <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 text-[9px] font-bold rounded-lg uppercase tracking-tighter">{company.market}</span>
                       {company.followUp && (
                         <span className="px-1.5 py-0.5 bg-amber-50 text-amber-600 text-[9px] font-bold rounded-lg flex items-center gap-1">
                           <Bell size={10} /> {company.followUp.date}
                         </span>
                       )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                       <div className="flex gap-1.5">
                          <button className="p-1.5 rounded-lg bg-slate-50 text-slate-400 hover:bg-blue-100 hover:text-blue-600 transition-colors"><Phone size={12} /></button>
                          <button className="p-1.5 rounded-lg bg-slate-50 text-slate-400 hover:bg-blue-100 hover:text-blue-600 transition-colors"><Mail size={12} /></button>
                       </div>
                       <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 border-2 border-white shadow-sm flex items-center justify-center text-[9px] font-bold text-white uppercase">
                          {company.owner.split(' ').map(n => n[0]).join('')}
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const MenuBtn: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void; color?: string }> = ({ icon, label, onClick, color = 'text-slate-600' }) => (
  <button onClick={(e) => { e.stopPropagation(); onClick(); }}
    className={`w-full flex items-center gap-2 px-3 py-1.5 text-[11px] font-bold hover:bg-slate-50 transition-colors ${color} uppercase tracking-tighter`}>
    {icon} {label}
  </button>
);

export default KanbanBoard;
