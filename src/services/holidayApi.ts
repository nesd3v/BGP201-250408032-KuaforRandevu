// Türkiye’deki resmî tatilleri belirtilen yıl için Nager.Date API’sinden alır.
import { PublicHoliday } from '../types';

const API_URL = 'https://date.nager.at/api/v3/PublicHolidays';
const COUNTRY_CODE = 'TR';

export async function fetchHolidays(year: number): Promise<PublicHoliday[]> {
  const response = await fetch(`${API_URL}/${year}/${COUNTRY_CODE}`);
  if (!response.ok) {
    throw new Error(`Sunucu hatası: ${response.status}`);
  }
  return response.json();
}
