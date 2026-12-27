// Pazarları atlayarak randevu günlerini oluşturur ve tarihleri biçimlendirir.
const DAY_NAMES: string[] = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];

const MONTH_NAMES: string[] = [
  'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz',
  'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara',
];

export interface DayOption {
  label: string;
  dayNumber: string;
  month: string;
  date: string;
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

function formatDate(d: Date): string {
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
}

export function apiDateToDisplay(apiDate: string): string {
  return apiDate.split('-').reverse().join('.');
}

export function getNextDays(count: number): DayOption[] {
  const result: DayOption[] = [];
  const current = new Date();
  while (result.length < count) {
    current.setDate(current.getDate() + 1);
    if (current.getDay() !== 0) {
      result.push({
        label: DAY_NAMES[current.getDay()],
        dayNumber: pad(current.getDate()),
        month: MONTH_NAMES[current.getMonth()],
        date: formatDate(current),
      });
    }
  }
  return result;
}
