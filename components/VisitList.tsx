
import React from 'react';
import { Calendar, Clock, Bell, Tag, MoreHorizontal } from 'lucide-react';
import { Visit } from '../types';

interface VisitListProps {
  visits: Visit[];
  onAddVisit: () => void;
}

const VisitList: React.FC<VisitListProps> = ({ visits, onAddVisit }) => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Saha Ziyaretleri</h2>
          <p className="text-sm text-slate-500">Müşterilere yapılan tüm ziyaret raporları</p>
        </div>
        <button 
          onClick={onAddVisit}
          className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700 shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2"
        >
          Yeni Ziyaret Kaydı
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {visits.map((visit) => (
          <div key={visit.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 hover:shadow-xl hover:border-emerald-200 transition-all group border-l-4 border-l-emerald-500">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-sm">
                  <Calendar size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 line-clamp-1">{visit.companyName}</h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock size={12} /> {visit.date}
                  </p>
                </div>
              </div>
              <button className="text-slate-300 hover:text-slate-600 transition-colors">
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl mb-4 text-xs text-slate-600 leading-relaxed italic border border-slate-100">
              "{visit.notes}"
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4 px-1">
              {visit.tags?.map(tag => (
                <span key={tag} className="px-2 py-0.5 bg-white border border-slate-200 text-slate-500 text-[9px] font-bold rounded flex items-center gap-1">
                  <Tag size={8}/> {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                  {visit.visitor.split(' ').map(n => n[0]).join('')}
                </div>
                <span className="text-[11px] font-medium text-slate-500">{visit.visitor}</span>
              </div>
              
              {visit.followUp && (
                <div className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">
                  <Bell size={12} /> {visit.followUp.date}
                </div>
              )}
            </div>
          </div>
        ))}

        {visits.length === 0 && (
          <div className="col-span-full py-20 text-center flex flex-col items-center gap-4 bg-white rounded-[32px] border border-dashed border-slate-200">
            <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
              <Calendar size={32} />
            </div>
            <p className="text-slate-400 font-medium italic">Sonuç bulunamadı.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VisitList;
