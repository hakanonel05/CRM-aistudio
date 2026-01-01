
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, Calendar, Bell, TrendingUp, ChevronRight, 
  Plus, CheckCircle2, Circle, Trash2, ListTodo, AlertCircle, Database
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie
} from 'recharts';
import { Company, Visit } from '../types';

interface DashboardProps {
  companies: Company[];
  visits: Visit[];
  onGoToFollowUp: () => void;
  onGenerateTestData?: () => void;
}

interface Task {
  id: string;
  text: string;
  completed: boolean;
  date: string;
}

const Dashboard: React.FC<DashboardProps> = ({ companies, visits, onGoToFollowUp, onGenerateTestData }) => {
  // To-Do List State
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('e1_crm_tasks');
    return saved ? JSON.parse(saved) : [
      { id: '1', text: 'Alptekin Makine için revize teklifi hazırla', completed: false, date: '2024-03-24' },
      { id: '2', text: 'Yeni gelen leadleri CRM\'e işle', completed: true, date: '2024-03-24' }
    ];
  });

  const [newTaskText, setNewTaskText] = useState('');

  useEffect(() => {
    localStorage.setItem('e1_crm_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Takip Bildirim Kontrolü
  const pendingFollowUpsCount = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const cFollows = companies.filter(c => c.followUp && !c.followUp.completed && c.followUp.date <= today).length;
    const vFollows = visits.filter(v => v.followUp && !v.followUp.completed && v.followUp.date <= today).length;
    return cFollows + vFollows;
  }, [companies, visits]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    const newTask: Task = {
      id: Date.now().toString(),
      text: newTaskText.trim(),
      completed: false,
      date: new Date().toISOString().split('T')[0]
    };
    setTasks([newTask, ...tasks]);
    setNewTaskText('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Stats
  const stats = [
    { label: 'Toplam Müşteri', value: companies.length, icon: Users, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Toplam Ziyaret', value: visits.length, icon: Calendar, color: 'bg-blue-50 text-blue-600' },
    { label: 'Müşteri Follow-up', value: companies.filter(c => c.followUp && !c.followUp.completed).length, icon: Bell, color: 'bg-amber-50 text-amber-600' },
    { label: 'Ziyaret Follow-up', value: visits.filter(v => v.followUp && !v.followUp.completed).length, icon: TrendingUp, color: 'bg-purple-50 text-purple-600' },
  ];

  const statusData = [
    { name: 'Beklemede', value: companies.filter(c => c.status === 'Beklemede').length, color: '#f59e0b' },
    { name: 'İletişimde', value: companies.filter(c => c.status === 'İletişimde').length, color: '#3b82f6' },
    { name: 'Çalışıyor', value: companies.filter(c => c.status === 'Çalışıyor').length, color: '#10b981' },
  ];

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      {/* Dashboard Top Bar with Follow-up Notification */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">CRM ÖZETİ</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-0.5 italic">Günlük performans ve bekleyen işlemler</p>
        </div>
        
        <div className="flex items-center gap-3">
          {onGenerateTestData && (
            <button 
              onClick={onGenerateTestData}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/20 group"
            >
              <Database size={16} className="group-hover:rotate-12 transition-transform" />
              Test Verisi Üret
            </button>
          )}

          <button 
            onClick={onGoToFollowUp}
            className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border group ${
              pendingFollowUpsCount > 0 
              ? 'bg-amber-50 border-amber-200 text-amber-600 shadow-xl shadow-amber-500/10 ring-2 ring-amber-500/10' 
              : 'bg-white border-slate-200 text-slate-400 hover:bg-slate-50'
            }`}
          >
            <div className="relative">
               <Bell size={18} className={pendingFollowUpsCount > 0 ? 'animate-bounce text-amber-500' : ''} />
               {pendingFollowUpsCount > 0 && <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-orange-500 text-white rounded-full flex items-center justify-center text-[9px] border-2 border-white">{pendingFollowUpsCount}</span>}
            </div>
            TAKİP BEKLEYENLER
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-lg transition-all group">
            <div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-3xl font-black text-slate-800 group-hover:text-blue-600 transition-colors">{stat.value}</h3>
            </div>
            <div className={`p-4 rounded-2xl ${stat.color} group-hover:scale-110 transition-transform`}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left: Recent Customers (3 columns) */}
        <div className="lg:col-span-3 bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
            <h3 className="font-black text-slate-800 text-sm uppercase tracking-tight">Son Eklenen Müşteriler</h3>
            <button className="text-blue-600 text-[10px] font-black hover:underline flex items-center gap-1 uppercase tracking-widest">
              TÜMÜ <ChevronRight size={14} />
            </button>
          </div>
          <div className="p-2 flex-1 overflow-y-auto max-h-[400px] no-scrollbar">
             {companies.length > 0 ? companies.slice(0, 8).map((cust, i) => (
               <div key={cust.id} className="flex items-center justify-between p-4 hover:bg-blue-50/50 rounded-2xl transition-all cursor-pointer group border-b border-slate-50 last:border-0">
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-white group-hover:text-blue-500 transition-all font-black text-lg shadow-inner">
                     {cust.name.charAt(0)}
                   </div>
                   <div>
                     <p className="font-bold text-slate-800 text-sm group-hover:text-blue-600">{cust.name}</p>
                     <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{cust.market}</p>
                   </div>
                 </div>
                 <span className={`px-3 py-1 text-[9px] font-black uppercase rounded-lg border ${
                   cust.status === 'Çalışıyor' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                   cust.status === 'İletişimde' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                 }`}>
                   {cust.status}
                 </span>
               </div>
             )) : (
               <div className="py-20 text-center text-slate-300 font-bold uppercase text-[10px] tracking-widest italic">Veri bulunamadı. Lütfen test verisi üretin.</div>
             )}
          </div>
        </div>

        {/* Right: Modern To-Do List (2 columns) */}
        <div className="lg:col-span-2 bg-white rounded-[32px] border border-slate-100 shadow-xl overflow-hidden flex flex-col min-h-[400px]">
          <div className="p-6 border-b border-slate-50 bg-slate-900 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
               <div className="p-2 bg-white/10 rounded-xl">
                 <ListTodo size={20} className="text-blue-400" />
               </div>
               <div>
                 <h3 className="font-black text-sm uppercase tracking-widest">To-Do List</h3>
                 <p className="text-[9px] text-white/40 font-bold uppercase tracking-tighter">Günün Görevlerini Planla</p>
               </div>
            </div>
            <span className="bg-blue-500 px-2 py-0.5 rounded-lg text-[9px] font-black">{tasks.filter(t => !t.completed).length} BEKLEYEN</span>
          </div>
          
          <div className="p-4 bg-slate-50 shrink-0">
            <form onSubmit={addTask} className="relative">
              <input 
                type="text" 
                placeholder="Yeni bir görev yazın..." 
                className="w-full pl-4 pr-12 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-slate-300"
                value={newTaskText}
                onChange={e => setNewTaskText(e.target.value)}
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30">
                <Plus size={16} />
              </button>
            </form>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar pb-8 bg-slate-50/50">
             {tasks.map((task) => (
               <div key={task.id} className={`group flex items-center gap-3 p-4 bg-white rounded-[24px] border transition-all animate-in slide-in-from-right-2 ${task.completed ? 'border-slate-100 opacity-60' : 'border-slate-100 shadow-sm hover:border-blue-200 hover:shadow-md'}`}>
                 <button 
                  onClick={() => toggleTask(task.id)}
                  className={`p-1 rounded-full transition-colors ${task.completed ? 'text-emerald-500' : 'text-slate-300 hover:text-blue-500'}`}
                 >
                   {task.completed ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                 </button>
                 <span className={`flex-1 text-xs font-bold transition-all ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                   {task.text}
                 </span>
                 <button 
                  onClick={() => deleteTask(task.id)}
                  className="p-2 text-slate-200 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                 >
                   <Trash2 size={16} />
                 </button>
               </div>
             ))}
             {tasks.length === 0 && (
               <div className="flex flex-col items-center justify-center py-12 text-slate-300">
                  <AlertCircle size={48} className="mb-2 opacity-10" />
                  <p className="text-[10px] font-black uppercase tracking-widest italic">Henüz bir görev eklenmemiş.</p>
               </div>
             )}
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
          <h3 className="font-black text-slate-800 mb-6 uppercase tracking-widest text-xs flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" /> Durum Dağılımı
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            {statusData.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-tighter">{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
           <h3 className="font-black text-slate-800 mb-6 uppercase tracking-widest text-xs flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500" /> Market Analizi
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={companies.reduce((acc: any[], curr) => {
                  const idx = acc.findIndex(a => a.name === curr.market);
                  if (idx > -1) acc[idx].value++;
                  else acc.push({ name: curr.market, value: 1 });
                  return acc;
                }, []).sort((a,b) => b.value - a.value).slice(0, 5)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={140} tick={{ fontSize: 9, fontWeight: 'bold', fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f8fafc' }} />
                <Bar dataKey="value" radius={[0, 12, 12, 0]} barSize={24}>
                  {companies.length > 0 ? companies.reduce((acc: any[], curr) => {
                    const idx = acc.findIndex(a => a.name === curr.market);
                    if (idx > -1) acc[idx].value++;
                    else acc.push({ name: curr.market, value: 1 });
                    return acc;
                  }, []).sort((a,b) => b.value - a.value).slice(0, 5).map((_, index) => (
                    <Cell key={`cell-${index}`} fill={['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'][index % 5]} />
                  )) : null}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
