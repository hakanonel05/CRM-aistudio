
import React from 'react';
import { Bell, Calendar, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Company, Visit } from '../types';

interface FollowUpListProps {
  companies: Company[];
  visits: Visit[];
  onSelectCompany: (c: Company) => void;
}

const FollowUpList: React.FC<FollowUpListProps> = ({ companies, visits, onSelectCompany }) => {
  // Logic: any company with a followUp object where completed is NOT true.
  const companyFollowUps = companies.filter(c => c.followUp && c.followUp.date && !c.followUp.completed);
  const visitFollowUps = visits.filter(v => v.followUp && v.followUp.date && !v.followUp.completed);

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl shadow-sm">
          <Bell size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Takip Bekleyenler</h2>
          <p className="text-sm text-slate-500">Zamanı gelen müşteri ve ziyaret takipleri</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2">Müşteri Takipleri ({companyFollowUps.length})</h3>
        {companyFollowUps.length === 0 ? (
          <p className="p-12 text-center bg-white rounded-[32px] border border-dashed border-slate-200 text-slate-400 text-sm">Bekleyen müşteri takibi yok.</p>
        ) : (
          companyFollowUps.map(c => (
            <div key={c.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between hover:border-amber-200 transition-all group animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-xl shadow-inner">
                  {c.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-base">{c.name}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-1.5 text-xs text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100">
                      <Calendar size={12} /> {c.followUp?.date}
                    </div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Not: {c.followUp?.note}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => onSelectCompany(c)}
                  className="px-5 py-2.5 text-xs font-bold text-slate-600 bg-slate-50 rounded-xl hover:bg-blue-600 hover:text-white transition-all flex items-center gap-2 uppercase tracking-widest shadow-sm"
                >
                  Detaya Git <ChevronRight size={14} />
                </button>
                <button className="p-2.5 text-slate-300 hover:text-emerald-500 transition-all transform hover:scale-110" title="Tamamla">
                  <CheckCircle2 size={28} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="space-y-4 mt-12">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-2">Ziyaret Takipleri ({visitFollowUps.length})</h3>
        {visitFollowUps.length === 0 ? (
          <p className="p-12 text-center bg-white rounded-[32px] border border-dashed border-slate-200 text-slate-400 text-sm">Bekleyen ziyaret takibi yok.</p>
        ) : (
          visitFollowUps.map(v => (
            <div key={v.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between hover:border-emerald-200 transition-all group animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner">
                  <Calendar size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-base">{v.companyName}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100">
                      <Calendar size={12} /> {v.followUp?.date}
                    </div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Not: {v.followUp?.note}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2.5 text-slate-300 hover:text-emerald-500 transition-all transform hover:scale-110">
                  <CheckCircle2 size={28} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FollowUpList;
