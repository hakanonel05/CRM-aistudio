
import React, { useState } from 'react';
import { 
  ArrowLeft, Mail, Phone, Calendar, MessageSquare, 
  MoreVertical, Edit3, Globe, Linkedin,
  CheckCircle2, Clock, SkipForward, ChevronDown, Save, User, MapPin, DollarSign, Box, Users
} from 'lucide-react';
import { Contact, Company, Activity } from '../types';

interface PersonDetailsProps {
  person: Contact;
  company: Company;
  activities: Activity[];
  onBack: () => void;
  onGoToCompany: () => void;
  onUpdatePerson: (updated: Contact) => void;
  onAddActivity: (content: string, type: Activity['type']) => void;
}

const PersonDetails: React.FC<PersonDetailsProps> = ({ 
  person, company, activities, onBack, onGoToCompany, onUpdatePerson, onAddActivity 
}) => {
  const [activeTab, setActiveTab] = useState('Activity');
  const [noteContent, setNoteContent] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editedPerson, setEditedPerson] = useState<Contact>(person);

  const tabs = ['Activity', 'Notes', 'Emails', 'Calls', 'Tasks', 'Meetings'];
  
  const filteredActivities = activities.filter(a => {
    if (activeTab === 'Activity') return true;
    const tabLower = activeTab.toLowerCase().slice(0, -1);
    return a.type === tabLower || (activeTab === 'Notes' && a.type === 'note');
  });

  const handleSend = () => {
    if (!noteContent.trim()) return;
    const type = activeTab === 'Activity' ? 'note' : activeTab.toLowerCase().slice(0, -1) as Activity['type'];
    onAddActivity(noteContent, type === 'note' ? 'note' : type);
    setNoteContent('');
  };

  return (
    <div className="flex h-full bg-slate-50 overflow-hidden flex-col md:flex-row">
      {/* Sidebar: Person Profile */}
      <div className="w-full md:w-80 bg-white border-r border-slate-200 overflow-y-auto flex flex-col shrink-0 no-scrollbar">
        <div className="p-6 border-b border-slate-100">
          <button onClick={onBack} className="flex items-center gap-2 text-xs font-bold text-emerald-600 hover:text-emerald-700 mb-6 transition-colors uppercase tracking-widest">
            <ArrowLeft size={14} /> Geri Dön
          </button>

          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4 group">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-3xl font-bold shadow-xl border-4 border-white overflow-hidden">
                {person.photo ? <img src={person.photo} alt={person.name} className="w-full h-full object-cover"/> : person.name.charAt(0)}
              </div>
              <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full"></div>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800">{person.name}</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">{person.position}</p>
            <button onClick={onGoToCompany} className="text-xs text-blue-600 font-bold mt-1 hover:underline uppercase tracking-tight">
              {company.name}
            </button>

            <div className="flex gap-2 mt-6">
              <QuickBtn icon={<Edit3 size={16}/>} label="Not" onClick={() => setActiveTab('Notes')}/>
              <QuickBtn icon={<Mail size={16}/>} label="E-posta" onClick={() => setActiveTab('Emails')}/>
              <QuickBtn icon={<Phone size={16}/>} label="Ara" onClick={() => setActiveTab('Calls')}/>
              <QuickBtn icon={<Calendar size={16}/>} label="Randevu" onClick={() => setActiveTab('Meetings')}/>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-8">
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><ChevronDown size={14} /> Kişi Bilgileri</h4>
              <button onClick={() => setIsEditing(!isEditing)} className="text-[10px] font-bold text-blue-500 uppercase">{isEditing ? 'İptal' : 'Düzenle'}</button>
            </div>
            <div className="space-y-4">
              {isEditing ? (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <EditField label="AD SOYAD" value={editedPerson.name} onChange={(v: string) => setEditedPerson({...editedPerson, name: v})} />
                  <EditField label="UNVAN" value={editedPerson.position} onChange={(v: string) => setEditedPerson({...editedPerson, position: v})} />
                  <EditField label="E-POSTA" value={editedPerson.email} onChange={(v: string) => setEditedPerson({...editedPerson, email: v})} />
                  <EditField label="TELEFON" value={editedPerson.phone} onChange={(v: string) => setEditedPerson({...editedPerson, phone: v})} />
                  <button onClick={() => {onUpdatePerson(editedPerson); setIsEditing(false);}} className="w-full py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 mt-2 hover:bg-emerald-700 transition-colors uppercase tracking-widest">
                    <Save size={14}/> Kaydet
                  </button>
                </div>
              ) : (
                <>
                  <ProfileItem label="E-POSTA" value={person.email} />
                  <ProfileItem label="TELEFON" value={person.phone} />
                  <ProfileItem label="LİNKEDİN" value={person.linkedIn || "linkedin.com/in/user"} icon={<Linkedin size={12}/>}/>
                </>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Main Activity Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="bg-[#00a3ad] text-white p-3 px-8 flex items-center justify-between shadow-lg shrink-0">
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-xs font-bold">{person.name.charAt(0)}</div>
             <div>
               <p className="text-xs font-bold uppercase opacity-80 leading-none">Aktivite Planla</p>
               <p className="text-sm font-bold">{person.name} - İletişim Kaydı</p>
             </div>
          </div>
          <div className="flex items-center gap-3">
             <button className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-bold hover:bg-emerald-600 transition-colors uppercase tracking-tight"><CheckCircle2 size={14}/> Tamamla</button>
          </div>
        </div>

        <div className="bg-white border-b border-slate-200 px-8 py-2 shrink-0 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-8">
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`py-4 text-xs font-bold uppercase tracking-widest transition-all relative whitespace-nowrap ${activeTab === tab ? 'text-blue-600' : 'text-slate-400 hover:text-slate-800'}`}>
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6 max-w-4xl mx-auto w-full no-scrollbar pb-32">
          <div className="bg-white rounded-[24px] border border-slate-200 shadow-xl p-4 flex flex-col gap-3 focus-within:ring-2 focus-within:ring-blue-500/10 transition-all">
            <textarea 
              className="w-full p-2 text-sm text-slate-700 bg-transparent border-none focus:outline-none resize-none min-h-[100px]"
              placeholder={`${activeTab.slice(0, -1)} detaylarını girin...`}
              value={noteContent} onChange={e => setNoteContent(e.target.value)}
            />
            <div className="flex items-center justify-end pt-2">
               <button onClick={handleSend} className="px-10 py-2.5 bg-orange-500 text-white text-xs font-bold rounded-xl hover:bg-orange-600 transition-all uppercase tracking-widest shadow-lg shadow-orange-500/20">KAYDET</button>
            </div>
          </div>

          <div className="space-y-4">
            {filteredActivities.length === 0 ? (
              <div className="py-20 text-center text-slate-400 text-sm italic border-2 border-dashed border-slate-100 rounded-3xl">Henüz bir kayıt bulunmuyor.</div>
            ) : (
              filteredActivities.map((activity, idx) => (
                <div key={idx} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 group hover:border-blue-200 transition-all animate-in fade-in slide-in-from-bottom-2">
                   <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-2xl ${activity.type === 'email' ? 'bg-blue-50 text-blue-600' : activity.type === 'call' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                        {activity.type === 'email' ? <Mail size={18} /> : activity.type === 'call' ? <Phone size={18} /> : <MessageSquare size={18} />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h5 className="text-sm font-bold text-slate-800 uppercase tracking-tight">{activity.title}</h5>
                          <span className="text-[10px] font-bold text-slate-400">{activity.date}</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{activity.content}</p>
                      </div>
                   </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Right Sidebar: Company Info Summary */}
      <div className="w-80 bg-white border-l border-slate-200 overflow-y-auto hidden xl:flex flex-col shrink-0 no-scrollbar">
        <div className="p-6 border-b border-slate-100 bg-slate-50/30">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Box size={14} className="text-blue-500" /> Şirket Detayı
          </h4>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">
              {company.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800 leading-tight">{company.name}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase">{company.market}</p>
            </div>
          </div>
          <button onClick={onGoToCompany} className="w-full py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-all uppercase tracking-widest">
            Şirkete Git
          </button>
        </div>

        <div className="p-6 space-y-6">
          <InfoSummary label="WEB" value={company.web || '-'} icon={<Globe size={12}/>} />
          <InfoSummary label="POTANSİYEL" value={`$${(company.potentialValue || 0).toLocaleString()}`} icon={<DollarSign size={12} className="text-emerald-500"/>} />
          <InfoSummary label="LOKASYON" value={`${company.city} / ${company.district}`} icon={<MapPin size={12}/>} />
          <InfoSummary label="DURUM" value={company.status} />
          
          <div className="pt-4 border-t border-slate-50">
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mb-3">KULLANILAN ÜRÜNLER</p>
            <div className="flex flex-wrap gap-1.5">
               {company.products?.map(p => (
                 <span key={p} className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-lg border border-blue-100">{p}</span>
               ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoSummary = ({ label, value, icon }: any) => (
  <div className="space-y-1">
    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{label}</p>
    <div className="flex items-center gap-2">
      <span className="text-xs font-bold text-slate-700 truncate">{value}</span>
      {icon && <span className="text-slate-300">{icon}</span>}
    </div>
  </div>
);

const QuickBtn = ({ icon, label, onClick }: any) => (
  <button onClick={onClick} className="group flex flex-col items-center gap-2">
    <div className="p-2.5 rounded-xl bg-slate-50 text-slate-400 border border-slate-100 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 hover:shadow-md transition-all">{icon}</div>
    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
  </button>
);

const EditField = ({ label, value, onChange }: any) => (
  <div className="space-y-1">
    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{label}</label>
    <input className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/10" value={value} onChange={e => onChange(e.target.value)} />
  </div>
);

const ProfileItem = ({ label, value, icon }: any) => (
  <div className="space-y-1">
    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{label}</p>
    <div className="flex items-center gap-2">
       <span className="text-xs font-bold text-slate-700 truncate">{value}</span>
       {icon && <span className="text-slate-300">{icon}</span>}
    </div>
  </div>
);

export default PersonDetails;
