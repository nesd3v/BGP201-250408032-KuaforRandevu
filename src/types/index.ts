// Hizmet, randevu ve resmî tatil bilgilerinin veri tiplerini tanımlar.
export type ServiceCategory = 'Saç' | 'Bakım' | 'Makyaj' | 'Tırnak';

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  durationMin: number;
  price: number;
  description: string;
}

export type AppointmentStatus = 'Aktif' | 'İptal';

export interface Appointment {
  id: string;
  userId: string;
  createdAt: number;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  price: number;
  customerName: string;
  phone: string;
  note: string;
  status: AppointmentStatus;
}

export type NewAppointment = Omit<Appointment, 'id' | 'status' | 'userId' | 'createdAt'>;

export interface PublicHoliday {
  date: string;
  localName: string;
  name: string;
}
