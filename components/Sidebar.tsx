
import React from 'react';
import { 
  LayoutDashboard, Users, Trello, CalendarCheck, 
  BellRing, Settings, Menu, History,
  TableProperties, Plus, Trash2
} from 'lucide-react';
import { ViewType, SavedView } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  savedViews: SavedView[];
  activeSavedViewId: string | null;
  onSelectSavedView: (id: string) => void;
  onAddSavedView: () => void;
  onDeleteSavedView: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  currentView, setView, savedViews, activeSavedViewId, 
  onSelectSavedView, onAddSavedView, onDeleteSavedView 
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'customers', label: 'Müşteriler', icon: Users },
    { id: 'kanban', label: 'Kanban', icon: Trello },
    { id: 'visits', label: 'Ziyaretler', icon: CalendarCheck },
    { id: 'followup', label: 'Follow-up', icon: BellRing },
    { id: 'activity-log', label: 'Aktivite', icon: History },
  ];

  return (
    <div className="w-64 h-screen bg-[#f9fafb] border-r border-slate-200 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3 shrink-0">
        <div className="bg-red-600 p-1.5 rounded-lg shadow-lg">
          <Menu className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">E1 CRM</h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto no-scrollbar">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">Ana Menü</p>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id && !activeSavedViewId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => { setView(item.id as ViewType); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 border cursor-pointer ${
                isActive ? 'bg-white shadow-sm border-slate-100 text-blue-600 font-bold' : 'border-transparent text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-blue-600' : 'text-slate-400'} />
              <span className="text-sm tracking-tight">{item.label}</span>
            </button>
          );
        })}

        <div className="pt-8 pb-2">
           <div className="flex items-center justify-between px-2 mb-2">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Görünümler</p>
             <button 
              type="button"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onAddSavedView(); }} 
              className="p-1.5 hover:bg-blue-100 text-blue-600 rounded-lg bg-blue-50/50 border border-blue-100 transition-all flex items-center justify-center cursor-pointer shadow-sm"
              title="Yeni Görünüm Filtresi Oluştur"
             >
               <Plus size={14} />
             </button>
           </div>
           
           <div className="space-y-1">
             {savedViews.map((view) => (
               <div key={view.id} className="group relative flex items-center">
                 <button
                    type="button"
                    onClick={() => onSelectSavedView(view.id)}
                    className={`flex-1 flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 truncate cursor-pointer border ${
                      activeSavedViewId === view.id ? 'bg-white shadow-sm border-slate-100 text-blue-600 font-bold' : 'border-transparent text-slate-600 hover:bg-slate-100'
                    }`}
                 >
                   <TableProperties size={18} className={activeSavedViewId === view.id ? 'text-blue-600 shrink-0' : 'text-slate-400 shrink-0'} />
                   <span className="text-sm tracking-tight truncate pr-8">{view.name}</span>
                 </button>
                 
                 <button 
                   type="button"
                   onClick={(e) => { 
                     e.preventDefault();
                     e.stopPropagation(); 
                     onDeleteSavedView(view.id); 
                   }}
                   className="absolute right-2 p-2 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all rounded-lg cursor-pointer z-30"
                   title="Bu görünümü sil"
                 >
                   <Trash2 size={14} />
                 </button>
               </div>
             ))}
           </div>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-100 bg-white">
        <button type="button" className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors text-sm font-medium cursor-pointer">
          <Settings size={18} className="text-slate-400" />
          <span>Ayarlar</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
