
export enum LeadStatus {
  BEKLEMEDE = 'Beklemede',
  ILETISIMDE = 'İletişimde',
  TEKLIF_VERILDI = 'Teklif Verildi',
  CALISIYOR = 'Çalışıyor',
  KAZANILDI = 'Kazanıldı',
  KAYBEDILDI = 'Kaybedildi',
  TAKIP_EDILIYOR = 'Takip Ediliyor',
  CALISILIYOR = 'Çalışılıyor'
}

export type CallStatus = 'Aranacak' | 'Arandı' | 'Olumlu' | 'Olumsuz' | 'Ulaşılamadı' | 'Yapılacak' | 'Yapıldı';

export type FilterOperator = 'is' | 'is not' | 'contains' | 'does not contain' | 'starts with' | 'ends with';

export interface FilterCondition {
  id: string;
  field: keyof Company;
  operator: FilterOperator;
  value: string;
}

export interface SavedView {
  id: string;
  name: string;
  icon: 'table' | 'star';
  conditions: FilterCondition[];
}

export interface Contact {
  id: string;
  name: string;
  position: string;
  email: string;
  phone: string;
  photo?: string;
  bio?: string;
  linkedIn?: string;
}

export interface Activity {
  id: string;
  companyId?: string;
  contactId?: string;
  type: 'note' | 'email' | 'call' | 'task' | 'meeting' | 'form';
  title: string;
  content: string;
  date: string;
  user: string;
}

export interface SystemLog {
  id: string;
  user: string;
  action: string;
  target: string;
  date: string;
  type: 'create' | 'update' | 'delete' | 'move';
}

export interface FollowUp {
  date: string;
  note: string;
  completed: boolean;
}

export interface Company {
  id: string;
  name: string;
  market: string;
  application: string;
  city: string;
  district: string;
  web?: string;
  phone: string;
  email: string;
  status: LeadStatus;
  callStatus?: CallStatus;
  owner: string;
  lastContact: string;
  potentialValue?: number;
  revenue?: string;
  followUp?: FollowUp;
  contacts?: Contact[];
  tags: string[];
  products: string[];
  competitors: string[];
  partners: string[];
  isHotList?: boolean;
  notes?: string;
  description?: string;
  contactName?: string;
  nextFollowUpDate?: string;
  priority?: 'Düşük' | 'Orta' | 'Yüksek' | 'Kritik';
  hasFile?: boolean;
}

export interface Visit {
  id: string;
  companyId: string;
  companyName: string;
  date: string;
  notes: string;
  visitor: string;
  followUp?: FollowUp;
  tags: string[];
}

export type ViewType = 'dashboard' | 'customers' | 'kanban' | 'visits' | 'followup' | 'details' | 'person-details' | 'activity-log';
