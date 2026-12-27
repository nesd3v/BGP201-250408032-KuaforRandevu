// Kullanıcının randevularını Firestore üzerinden yönetir ve ekranlarla paylaşır.
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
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

interface AppointmentsContextValue {
  appointments: Appointment[];
  status: 'loading' | 'ready' | 'error';
  retry: () => void;
  addAppointment: (data: NewAppointment) => Promise<void>;
  cancelAppointment: (id: string) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
}

const AppointmentsContext = createContext<AppointmentsContextValue | undefined>(undefined);

const appointmentsRef = collection(db, 'appointments');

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

    const userQuery = query(appointmentsRef, where('userId', '==', uid));
    // Kullanıcı değiştiğinde veya sorgu yeniden denendiğinde React eski dinleyiciyi kapatır.
    return onSnapshot(userQuery, { includeMetadataChanges: true }, (snapshot) => {

      // Önbelleğin boş olması, sunucuda hiç randevu olmadığı anlamına gelmez.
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
    await addDoc(appointmentsRef, {
      ...data,
      userId: user.uid,
      status: 'Aktif',
      createdAt: Date.now(),
    });
  };

  function cancelAppointment(id: string) {
    return updateDoc(doc(appointmentsRef, id), { status: 'İptal' });
  }

  function deleteAppointment(id: string) {
    return deleteDoc(doc(appointmentsRef, id));
  }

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
