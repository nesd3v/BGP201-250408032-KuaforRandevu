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
  status: 'loading' | 'ready' | 'error';
  retry: () => void;
  addAppointment: (data: NewAppointment) => Promise<void>;
  cancelAppointment: (id: string) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
}

const AppointmentsContext = createContext<AppointmentsContextValue | undefined>(undefined);

const COLLECTION = 'appointments';

export function AppointmentsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const [status, setStatus] = useState<AppointmentsContextValue['status']>('loading');
  const [attempt, setAttempt] = useState(0);
  const uid = user?.uid;

  useEffect(() => {
    setAppointments([]);
    setStatus('loading');
    if (!uid) return;

    const q = query(collection(db, COLLECTION), where('userId', '==', uid));
    return onSnapshot(q, { includeMetadataChanges: true }, (snapshot) => {
      // Çevrimdışı boş önbellek, kullanıcının randevusu olmadığını göstermez.
      if (snapshot.empty && snapshot.metadata.fromCache && !snapshot.metadata.hasPendingWrites) {
        setStatus('error');
        return;
      }
      const list = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as Appointment));
      setAppointments(list.sort((a, b) => b.createdAt - a.createdAt));
      setStatus('ready');
    }, () => setStatus('error'));
  }, [uid, attempt]);

  const retry = () => setAttempt(n => n + 1);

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
      value={{ appointments, status, retry, addAppointment, cancelAppointment, deleteAppointment }}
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
