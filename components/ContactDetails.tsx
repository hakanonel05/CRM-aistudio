
import React, { useState } from 'react';
import { ArrowLeft, Mail, Phone, Calendar, MessageSquare, ChevronDown, Globe, MapPin, MoreVertical, Box, Users, Pencil, Plus, X } from 'lucide-react';
import { Company, Activity, Contact } from '../types';

interface ContactDetailsProps {
  company: Company;
  activities: Activity[];
  onBack: () => void;
  onEdit: () => void;
  onAddActivity: (content: string, type: Activity['type']) => void;
  onSelectPerson: (person: Contact) => void;
  onAddPerson: () => void;
}

const ContactDetails: React.FC<ContactDetailsProps> = ({ 
  company, activities, onBack, onEdit, onAddActivity, onSelectPerson, onAddPerson 
}) => {
  const [activeTab, setActiveTab] = useState('Activity');
  const [noteContent, setNoteContent] = useState('');

  const tabs = ['Activity', 'Notes', 'Emails', 'Calls', 'Tasks', 'Meetings'];

  const handleSendNote = () => {
    if (!noteContent.trim()) return;
    // Eğer Calls tabındaysak type 'call' olsun, değilse 'note' varsayılanı
    const type = activeTab === 'Calls' ? 'call' : (activeTab === 'Activity' ? 'note' : activeTab.toLowerCase().slice(0, -1) as Activity['type']);
    onAddActivity(noteContent, type);
    setNoteContent('');
  };

  const filteredActivities = activities.filter(a => {
    if (activeTab === 'Activity') return true;
    if (activeTab === 'Notes') return a.type === 'note';
    return a.type === activeTab.toLowerCase().slice(0, -1);
  });

  return (
    <div className="flex h-full bg-white overflow-hidden">
      <div className="w-[340px] bg-white border-r border-slate-100 overflow-y-auto flex flex-col shrink-0 no-scrollbar">
        <div className="p-6">
          <button onClick={onBack} className="flex items-center gap-2 text-[11px] font-black text-[#00a651] hover:opacity-80 mb-8 transition-colors uppercase tracking-[0.1em]"><ArrowLeft size={18} /> MÜŞTERİLER</button>
          <div className="flex flex-col items-center text-center">
            <div className="w-28 h-28 rounded-[40px] bg-gradient-to-b from-[#1a73e8] to-[#2c3eaf] flex items-center justify-center text-white text-3xl font-black mb-6 shadow-2xl shadow-blue-500/20">{company.name.slice(0, 2).toUpperCase()}</div>
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-[22px] font-black text-slate-800 leading-tight">{company.name}</h3>
              <button onClick={onEdit} className="p-1 hover:bg-slate-50 rounded text-slate-300 transition-colors"><Pencil size={18} /></button>
            </div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-8">{company.owner.toUpperCase()} @ {company.market.toUpperCase()}</p>
            <div className="grid grid-cols-4 gap-3 w-full max-w-[280px] mb-10">
              <ActionButton icon={<MessageSquare size={20} />} />
              <ActionButton icon={<Mail size={20} />} />
              <ActionButton icon={<Phone size={20} />} onClick={() => setActiveTab('Calls')} />
              <ActionButton icon={<Calendar size={20} />} />
            </div>
          </div>

          <div className="space-y-6 px-2">
            <div className="flex items-center gap-2 text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4"><ChevronDown size={14} /> ŞİRKET BİLGİLERİ</div>
            <div className="space-y-5">
              <InfoItem label="ARAMA DURUMU" value={company.callStatus || 'Aranacak'} />
              <InfoItem label="WEB" value={company.web || '-'} icon={<Globe size={13} className="text-slate-300"/>} />
              <InfoItem label="DEĞER" value={`$${(company.potentialValue || 0).toLocaleString()}`} icon={<span className="text-emerald-500 font-bold text-lg leading-none ml-1">$</span>} />
              <InfoItem label="PAZAR" value={company.market} />
              <InfoItem label="LOKASYON" value={`${company.city} / ${company.district}`} icon={<MapPin size={13} className="text-slate-300"/>} />
              <InfoItem label="DURUM" value={company.status} />
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0 bg-slate-50/30">
        <div className="bg-white border-b border-slate-100 px-8 py-2 shrink-0">
          <div className="flex items-center gap-10 overflow-x-auto no-scrollbar">
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`py-5 text-[11px] font-black uppercase tracking-widest transition-all relative whitespace-nowrap ${activeTab === tab ? 'text-blue-600' : 'text-slate-400 hover:text-slate-800'}`}>
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full" />}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6 max-w-4xl mx-auto w-full no-scrollbar pb-32">
          <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl p-4 flex flex-col gap-2 group focus-within:ring-4 focus-within:ring-blue-500/5 transition-all overflow-hidden">
            <div className="flex items-center gap-4 p-2">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300"><Plus size={24} /></div>
              <input className="flex-1 px-2 py-2 text-sm text-slate-700 bg-transparent border-none focus:outline-none font-medium" placeholder={`${activeTab} kaydı ekle...`} value={noteContent} onChange={e => setNoteContent(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSendNote()} />
              <button onClick={handleSendNote} className="px-8 py-3 bg-slate-900 text-white text-[10px] font-black rounded-2xl hover:bg-black transition-all uppercase tracking-widest shadow-lg shadow-black/10">KAYDET</button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredActivities.map((activity, idx) => (
              <div key={idx} className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-6 relative group hover:shadow-lg transition-all animate-in fade-in slide-in-from-bottom-2">
                 <div className="flex items-start gap-5">
                    <div className={`p-4 rounded-[20px] shadow-sm ${activity.type === 'call' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                      {activity.type === 'call' ? <Phone size={22} /> : <MessageSquare size={22} />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="text-[13px] font-black text-slate-800 uppercase tracking-tight">{activity.title}</h5>
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{activity.date}</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium">{activity.content}</p>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-[300px] bg-white border-l border-slate-100 overflow-y-auto hidden xl:flex flex-col shrink-0 no-scrollbar">
        <div className="p-8 space-y-8">
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Users size={16} className="text-blue-500" /> KİŞİLER ({company.contacts?.length || 0})</h4>
              <button onClick={onAddPerson} className="w-8 h-8 flex items-center justify-center bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all"><Plus size={16}/></button>
            </div>
            <div className="space-y-4">
              {company.contacts?.map((contact) => (
                <div key={contact.id} onClick={() => onSelectPerson(contact)} className="p-4 bg-slate-50/50 rounded-[24px] border border-transparent flex items-center justify-between group cursor-pointer hover:bg-white hover:shadow-xl hover:border-blue-100 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors font-black">{contact.name.charAt(0)}</div>
                    <div><p className="text-xs font-black text-slate-700 group-hover:text-blue-600">{contact.name}</p><p className="text-[10px] text-slate-400 line-clamp-1 uppercase font-bold tracking-tighter">{contact.position}</p></div>
                  </div>
                  <MoreVertical size={14} className="text-slate-300" />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const ActionButton: React.FC<{ icon: React.ReactNode; onClick?: () => void }> = ({ icon, onClick }) => (
  <button onClick={onClick} className="aspect-square rounded-[20px] bg-white text-slate-400 border border-slate-50 flex items-center justify-center shadow-lg hover:bg-blue-50 hover:text-blue-600 transition-all cursor-pointer">{icon}</button>
);

const InfoItem: React.FC<{ label: string; value: string; icon?: React.ReactNode }> = ({ label, value, icon }) => (
  <div className="space-y-1.5 group">
    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{label}</p>
    <div className="flex items-center gap-1.5 min-h-[1.2rem]"><span className="text-[13px] font-black text-slate-700 group-hover:text-blue-600 transition-colors leading-tight">{value}</span>{icon && <div className="shrink-0">{icon}</div>}</div>
  </div>
);

export default ContactDetails;
