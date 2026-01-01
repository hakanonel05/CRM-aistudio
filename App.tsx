
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CustomerList from './components/CustomerList';
import KanbanBoard from './components/KanbanBoard';
import CompanyModal from './components/CompanyModal';
import PersonModal from './components/PersonModal';
import FollowUpList from './components/FollowUpList';
import ContactDetails from './components/ContactDetails';
import FilterModal from './components/FilterModal';
import { ViewType, Company, LeadStatus, SavedView, FilterCondition, Activity, Contact, CallStatus } from './types';
import { INITIAL_COMPANIES, MOCK_ACTIVITIES } from './constants';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewType>('customers'); 
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [activeSavedViewId, setActiveSavedViewId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickFilters, setQuickFilters] = useState<Partial<Record<keyof Company, string>>>({});

  const [companies, setCompanies] = useState<Company[]>(INITIAL_COMPANIES);
  const [activities, setActivities] = useState<Activity[]>(MOCK_ACTIVITIES);
  const [savedViews, setSavedViews] = useState<SavedView[]>([
    { id: 'all', name: 'Tüm Müşteriler', icon: 'table', conditions: [] }
  ]);
  
  const [markets, setMarkets] = useState(['Metal', 'F&B', 'Kauçuk & Plastik', 'Baskı', 'Ağaç İşleme', 'Otomasyon']);
  const [applications, setApplications] = useState(['Hamur işleme', 'Çikolata Hatları', 'Geri dönüşüm makinaları', 'Konveyör sistemleri', 'Etiketleme Makinası']);
  const [cities, setCities] = useState(['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Kocaeli', 'Konya', 'Adana']);
  const [owners, setOwners] = useState(['Caner Özcan', 'Ali Yılmaz', 'Ayşe Demir', 'Murat Kaya']);
  const [statuses, setStatuses] = useState(Object.values(LeadStatus));
  const [callStatuses, setCallStatuses] = useState(['Yapılacak', 'Yapıldı', 'Olumlu', 'Olumsuz', 'Aranacak']);
  const [priorities, setPriorities] = useState(['Düşük', 'Orta', 'Yüksek', 'Kritik']);

  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
  const [isPersonModalOpen, setIsPersonModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const handleUpdateCompanyField = (id: string, field: keyof Company, value: any) => {
    setCompanies(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleAddNewOption = (type: string, value: string) => {
    const setters: Record<string, any> = {
      market: setMarkets, app: setApplications, city: setCities, owner: setOwners, 
      status: setStatuses, call: setCallStatuses, priority: setPriorities
    };
    if (setters[type]) {
      setters[type]((prev: string[]) => Array.from(new Set([...prev, value])));
    }
  };

  const filteredCompanies = useMemo(() => {
    let result = companies;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => c.name.toLowerCase().includes(q));
    }
    Object.entries(quickFilters).forEach(([field, value]) => {
      if (value) result = result.filter(c => String(c[field as keyof Company]) === value);
    });
    return result;
  }, [companies, searchQuery, quickFilters]);

  const activeView = useMemo(() => savedViews.find(v => v.id === (activeSavedViewId || 'all')), [savedViews, activeSavedViewId]);
  const currentCompany = useMemo(() => companies.find(c => c.id === selectedCompanyId), [companies, selectedCompanyId]);

  return (
    <div className="min-h-screen bg-white flex overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        setView={(v) => { setView(v); setSelectedCompanyId(null); setActiveSavedViewId(null); }} 
        savedViews={savedViews} 
        activeSavedViewId={activeSavedViewId} 
        onSelectSavedView={(id) => { setActiveSavedViewId(id); setView('customers'); }} 
        onAddSavedView={() => setIsFilterModalOpen(true)} 
        onDeleteSavedView={(id) => { setSavedViews(prev => prev.filter(v => v.id !== id)); setActiveSavedViewId(null); }}
      />
      <main className="flex-1 ml-64 flex flex-col h-screen overflow-hidden">
        {currentView !== 'details' && (
          <Header 
            title={activeView ? activeView.name : "Müşteri Portföyü"} 
            searchQuery={searchQuery} setSearchQuery={setSearchQuery}
            onImportClick={() => {}} onAddCompany={() => setIsCompanyModalOpen(true)}
          />
        )}
        <div className="flex-1 overflow-hidden">
          {(() => {
            switch (currentView) {
              case 'dashboard': return <Dashboard companies={companies} visits={[]} onGoToFollowUp={() => setView('followup')} />;
              case 'customers': return (
                <CustomerList 
                  companies={filteredCompanies} 
                  onSelectCompany={c => { setSelectedCompanyId(c.id); setView('details'); }} 
                  onUpdateCompanyField={handleUpdateCompanyField}
                  markets={markets} applications={applications} cities={cities} statuses={statuses} 
                  callStatuses={callStatuses} owners={owners} 
                  onAddNewOption={handleAddNewOption}
                  quickFilters={quickFilters} setQuickFilters={setQuickFilters}
                />
              );
              case 'details': return currentCompany ? (
                <ContactDetails 
                  company={currentCompany} 
                  activities={activities.filter(a => a.companyId === selectedCompanyId)} 
                  onBack={() => setView('customers')} 
                  onEdit={() => setIsCompanyModalOpen(true)} 
                  onAddActivity={() => {}} 
                  onSelectPerson={() => {}} 
                  onAddPerson={() => setIsPersonModalOpen(true)} 
                />
              ) : null;
              case 'kanban': return <KanbanBoard companies={companies} onMoveCompany={handleUpdateCompanyField} onSelectCompany={c => { setSelectedCompanyId(c.id); setView('details'); }} onEditCompany={() => {}} onDeleteCompany={() => {}} />;
              case 'followup': return <FollowUpList companies={companies} visits={[]} onSelectCompany={c => { setSelectedCompanyId(c.id); setView('details'); }} />;
              default: return null;
            }
          })()}
        </div>
      </main>
      {isCompanyModalOpen && <CompanyModal company={currentCompany} existingCompanies={companies} onClose={() => setIsCompanyModalOpen(false)} onSave={c => { setCompanies(prev => prev.some(x => x.id === c.id) ? prev.map(x => x.id === c.id ? c : x) : [c, ...prev]); setIsCompanyModalOpen(false); }} markets={markets} applications={applications} products={[]} competitors={[]} partners={[]} />}
      {isPersonModalOpen && <PersonModal onClose={() => setIsPersonModalOpen(false)} onSave={() => setIsPersonModalOpen(false)} />}
      {isFilterModalOpen && <FilterModal onClose={() => setIsFilterModalOpen(false)} onSave={(view) => { setSavedViews([...savedViews, view]); setActiveSavedViewId(view.id); setView('customers'); }} />}
    </div>
  );
};

export default App;
