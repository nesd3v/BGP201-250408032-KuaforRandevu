// Uygulamadaki veri modelleri

export type ServiceCategory = 'Saç' | 'Bakım' | 'Makyaj' | 'Tırnak';

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  durationMin: number; // dakika
  price: number; // TL
  description: string;
}

export type AppointmentStatus = 'Aktif' | 'İptal';

export interface Appointment {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string; // 'GG.AA.YYYY' biçiminde gösterim metni
  time: string; // 'SS:DD'
  price: number;
  customerName: string; // 9. hafta: form alanları
  phone: string;
  note: string;
  status: AppointmentStatus;
}

// Randevu eklerken id ve durum otomatik atanır
export type NewAppointment = Omit<Appointment, 'id' | 'status'>;

// Nager.Date resmi tatil API'sinin döndürdüğü kayıt (kullandığımız alanlar)
export interface PublicHoliday {
  date: string; // '2026-01-01'
  localName: string;
  name: string;
}
