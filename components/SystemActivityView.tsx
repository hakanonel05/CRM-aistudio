
import React from 'react';
import { History, User, FileEdit, Trash2, PlusCircle, ArrowRightLeft } from 'lucide-react';
import { SystemLog } from '../types';

interface SystemActivityViewProps {
  logs: SystemLog[];
}

const SystemActivityView: React.FC<SystemActivityViewProps> = ({ logs }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'create': return <PlusCircle size={18} className="text-emerald-500" />;
      case 'update': return <FileEdit size={18} className="text-blue-500" />;
      case 'delete': return <Trash2 size={18} className="text-red-500" />;
      case 'move': return <ArrowRightLeft size={18} className="text-amber-500" />;
      default: return <History size={18} className="text-slate-400" />;
    }
  };

  return (
    <div className="p-8 space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-lg">
          <History size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Sistem Aktivite Kayıtları</h2>
          <p className="text-sm text-slate-500">Kullanıcıların gerçekleştirdiği tüm işlemlerin dökümü</p>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-50">
          {logs.length === 0 ? (
            <div className="p-20 text-center text-slate-400 italic">Henüz bir aktivite kaydı bulunmuyor.</div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="p-6 flex items-start gap-4 hover:bg-slate-50/50 transition-colors group">
                <div className="mt-1 p-2.5 bg-slate-50 rounded-xl group-hover:bg-white transition-colors shadow-sm">
                  {getIcon(log.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-bold text-slate-800">
                      <span className="text-blue-600">{log.user}</span> {log.action}
                    </p>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{log.date}</span>
                  </div>
                  <p className="text-xs text-slate-500">Hedef: <span className="font-semibold text-slate-700">{log.target}</span></p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SystemActivityView;
