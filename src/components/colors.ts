import type { ColorKey, PayStatus } from '../types';

// Пастельный фон + насыщенный цвет текста для каждой метки
export const palette: Record<ColorKey, { bg: string; border: string; fg: string }> = {
  blue: { bg: '#ECEEF1', border: '#DCDFE4', fg: '#2B2F36' },
  green: { bg: '#E3F6EA', border: '#C8EBD5', fg: '#146C3A' },
  purple: { bg: '#F1E9FF', border: '#E0D0FF', fg: '#6A35C9' },
  orange: { bg: '#FFF0E0', border: '#FFDDB8', fg: '#9A4A00' },
  pink: { bg: '#FDE7E7', border: '#F8CFCF', fg: '#A1261F' },
  gray: { bg: '#F1F3F7', border: '#E4E8F0', fg: '#3D4559' },
};

export const payStatusInfo: Record<PayStatus, { label: string; color: ColorKey }> = {
  paid: { label: 'Оплачено', color: 'green' },
  pending: { label: 'Ожидается', color: 'orange' },
  overdue: { label: 'Просрочено', color: 'pink' },
};

export const formatMoney = (n: number) => n.toLocaleString('ru-RU').replace(/,/g, ' ') + ' ₸';

// «1 ученик», «2 ученика», «5 учеников»
export const pluralStudents = (n: number) => {
  const a = n % 10, b = n % 100;
  const word = a === 1 && b !== 11 ? 'ученик' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'ученика' : 'учеников';
  return `${n} ${word}`;
};
