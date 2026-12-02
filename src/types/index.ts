// Цвет, которым помечается группа или карточка
export type ColorKey = 'blue' | 'green' | 'purple' | 'orange' | 'pink' | 'gray';

// Статус оплаты за месяц
export type PayStatus = 'paid' | 'pending' | 'overdue';

export type PayMethod = 'Kaspi' | 'Наличные' | 'Перевод';

export interface Student {
  id: number;
  name: string;
  grade: '11 класс' | 'Выпускник';
  parentPhone: string;
  group: string; // короткое название группы, например «Мат–Физ 11А»
  subjects: string; // два профильных предмета
  lastScore: number; // балл последнего пробного ЕНТ (из 140)
  attendance: number; // посещаемость в процентах
  payStatus: PayStatus;
}

export interface Group {
  id: number;
  name: string;
  short: string;
  days: string;
  time: string;
  teacher: string;
  students: number;
  maxStudents: number;
  attendance: number;
  avgScore: number;
  color: ColorKey;
}

export interface Lesson {
  time: string;
  title: string;
  room: string;
  color: ColorKey;
}

export interface DaySchedule {
  day: string;
  isToday: boolean;
  lessons: Lesson[];
}

export interface TodayLesson {
  time: string;
  group: string;
  teacher: string;
  room: string;
  status: 'done' | 'now' | 'next';
}

export interface Payment {
  id: number;
  date: string | null; // null — ещё не оплачено
  student: string;
  group: string;
  month: string;
  amount: number;
  method: PayMethod | null;
  status: PayStatus;
}

export interface Lead {
  id: number;
  name: string;
  subjects: string;
  source: 'WhatsApp' | 'Сайт' | 'Instagram';
}

// Результат одного ученика на пробном ЕНТ. Максимум 140 баллов.
export interface TestResult {
  student: string;
  group: string;
  mathLiteracy: number; // из 10
  readingLiteracy: number; // из 10
  history: number; // история Казахстана, из 20
  profile1: number; // из 50
  profile2: number; // из 50
  previousTotal: number;
}

export interface WeakTopic {
  topic: string;
  percent: number;
}
