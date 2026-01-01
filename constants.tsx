
import { LeadStatus, Company, Activity } from './types';

export const INITIAL_COMPANIES: Company[] = [
  {
    id: '1',
    name: 'Alptekin Makine',
    market: 'F&B',
    application: 'Hamur işleme',
    city: 'İstanbul',
    district: 'Esenyurt',
    web: 'https://www.alptekingroup.com.tr/',
    phone: '0212 123 45 67',
    email: 'info@alptekin.com',
    status: LeadStatus.ILETISIMDE,
    callStatus: 'Yapıldı',
    owner: 'Caner Özcan',
    lastContact: '2024-03-20',
    potentialValue: 25000,
    tags: ['Ekmek Hattı', 'Sıcak Liste'],
    products: ['ACS380', 'Servo'],
    competitors: ['Siemens'],
    partners: ['ADS Mühendislik']
  },
  {
    id: '2',
    name: 'Alpy Makina',
    market: 'F&B',
    application: 'Çikolata Hatları',
    city: 'İstanbul',
    district: 'Esenyurt',
    web: 'https://www.alpygroup.com/',
    phone: '0212 987 65 43',
    email: 'sales@alpy.com',
    status: LeadStatus.BEKLEMEDE,
    callStatus: 'Yapılacak',
    owner: 'Ali Yılmaz',
    lastContact: '2024-03-22',
    potentialValue: 45000,
    tags: ['Gıda', 'Konveyör'],
    products: ['ACS580'],
    competitors: ['Schneider'],
    partners: ['Direkt Takip']
  },
  {
    id: '3',
    name: 'Altech Makina',
    market: 'Kauçuk & Plastik',
    application: 'Geri dönüşüm makinaları',
    city: 'İstanbul',
    district: 'Esenyurt',
    web: 'www.altechmakina.com',
    phone: '0212 555 44 33',
    email: 'info@altech.com',
    status: LeadStatus.CALISIYOR,
    callStatus: 'Yapıldı',
    owner: 'Caner Özcan',
    lastContact: '2024-03-23',
    potentialValue: 60000,
    tags: ['Geri Dönüşüm', 'Extruder'],
    products: ['ACS180', 'PLC'],
    competitors: ['Danfoss'],
    partners: ['ADS Mühendislik']
  }
];

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: 'a1',
    companyId: '3',
    type: 'email',
    title: 'Teklif gönderildi',
    content: 'Revize edilmiş fiyat teklifi müşteriye e-posta ile iletildi. Onay bekliyoruz.',
    date: '2024-03-23 14:30',
    user: 'Caner Özcan'
  },
  {
    id: 'a2',
    companyId: '2',
    type: 'call',
    title: 'Müşteri ziyareti randevusu',
    content: 'Gelecek hafta Salı günü saat 10:00 için saha ziyareti planlandı.',
    date: '2024-03-22 10:15',
    user: 'Ayşe Demir'
  },
  {
    id: 'a3',
    companyId: '1',
    type: 'note',
    title: 'İhtiyaç analizi notu',
    content: 'Müşteri yeni bir konveyör hattı planlıyor, mevcut sistemleri yetersiz kalıyor.',
    date: '2024-03-21 16:45',
    user: 'Ali Yılmaz'
  }
];
