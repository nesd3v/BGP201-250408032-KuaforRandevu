// Resmî tatilleri alır ve takvimde kullanılacak şekilde düzenler.
import { useCallback, useEffect, useState } from 'react';
import { fetchHolidays } from '../services/holidayApi';
import { apiDateToDisplay } from '../utils/dateUtils';

type HolidayMap = Record<string, string>;

export function useHolidays() {
  const [holidays, setHolidays] = useState<HolidayMap>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const year = new Date().getFullYear();
      // Aralık sonunda takvim ocak ayına uzayabileceği için iki yılın tatillerini alıyoruz.
      const [thisYear, nextYear] = await Promise.all([
        fetchHolidays(year),
        fetchHolidays(year + 1),
      ]);
      const map: HolidayMap = {};
      [...thisYear, ...nextYear].forEach((h) => {
        map[apiDateToDisplay(h.date)] = h.localName;
      });
      setHolidays(map);
    } catch {
      setError('Resmi tatil günleri alınamadı. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { holidays, loading, error, refresh };
}
