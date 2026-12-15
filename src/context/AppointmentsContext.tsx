import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { Appointment, NewAppointment } from '../types';
import { db } from '../services/firebase';
import { useAuth } from './AuthContext';

// Randevu verisi Firestore'da tutulur (12. hafta). Her kullanıcı yalnızca kendi randevularını görür.

interface AppointmentsContextValue {
  appointments: Appointment[];
  addAppointment: (data: NewAppointment) => Promise<void>;
  cancelAppointment: (id: string) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
}

const AppointmentsContext = createContext<AppointmentsContextValue | undefined>(undefined);

const COLLECTION = 'appointments';

export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Kullanıcı değişince (giriş/çıkış) yalnızca onun randevuları canlı dinlenir
  useEffect(() => {
    if (!user) {
      setAppointments([]);
      return;
    }
    const q = query(collection(db, COLLECTION), where('userId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Appointment, 'id'>) }));
      // En yeni randevu en üstte
      list.sort((a, b) => b.createdAt - a.createdAt);
      setAppointments(list);
    });
    return unsubscribe;
  }, [user]);

  const addAppointment = async (data: NewAppointment) => {
    if (!user) {
      throw new Error('Randevu almak için giriş yapmalısınız.');
    }
    await addDoc(collection(db, COLLECTION), {
      ...data,
      userId: user.uid,
      status: 'Aktif',
      createdAt: Date.now(),
    });
  };

  const cancelAppointment = async (id: string) => {
    await updateDoc(doc(db, COLLECTION, id), { status: 'İptal' });
  };

  const deleteAppointment = async (id: string) => {
    await deleteDoc(doc(db, COLLECTION, id));
  };

  return (
    <AppointmentsContext.Provider
      value={{ appointments, addAppointment, cancelAppointment, deleteAppointment }}
    >
      {children}
    </AppointmentsContext.Provider>
  );
}

export function useAppointments(): AppointmentsContextValue {
  const ctx = useContext(AppointmentsContext);
  if (!ctx) {
    throw new Error('useAppointments, AppointmentsProvider içinde kullanılmalı');
  }
  return ctx;
}
