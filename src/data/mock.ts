// Тестовые данные. На следующем этапе (урок 3) они будут приходить с сервера.
import type {
  DaySchedule,
  Group,
  Lead,
  Payment,
  Student,
  TestResult,
  TodayLesson,
  WeakTopic,
} from '../types';

export const MONTHLY_FEE = 45000;

export const students: Student[] = [
  { id: 1, name: 'Айдана Нурланова', grade: '11 класс', parentPhone: '+7 701 234 5678', group: 'Гео–Англ', subjects: 'География, Английский', lastScore: 128, attendance: 96, payStatus: 'paid' },
  { id: 2, name: 'Ерасыл Омаров', grade: '11 класс', parentPhone: '+7 702 345 6789', group: 'Мат–Физ 11А', subjects: 'Математика, Физика', lastScore: 109, attendance: 91, payStatus: 'paid' },
  { id: 3, name: 'Алихан Ержанов', grade: '11 класс', parentPhone: '+7 705 456 7890', group: 'Био–Хим 11Б', subjects: 'Биология, Химия', lastScore: 82, attendance: 74, payStatus: 'overdue' },
  { id: 4, name: 'Дильназ Сапарова', grade: 'Выпускник', parentPhone: '+7 707 567 8901', group: 'Био–Хим 11Б', subjects: 'Биология, Химия', lastScore: 114, attendance: 98, payStatus: 'paid' },
  { id: 5, name: 'Тимур Абенов', grade: '11 класс', parentPhone: '+7 708 678 9012', group: 'Мат–Инф', subjects: 'Математика, Информатика', lastScore: 92, attendance: 83, payStatus: 'pending' },
  { id: 6, name: 'Мадина Жумабекова', grade: '11 класс', parentPhone: '+7 747 789 0123', group: 'Мат–Физ 11А', subjects: 'Математика, Физика', lastScore: 79, attendance: 68, payStatus: 'overdue' },
  { id: 7, name: 'Нурсултан Бекжанов', grade: 'Выпускник', parentPhone: '+7 771 890 1234', group: 'Мат–Инф', subjects: 'Математика, Информатика', lastScore: 104, attendance: 89, payStatus: 'paid' },
  { id: 8, name: 'Аружан Касымова', grade: '11 класс', parentPhone: '+7 775 901 2345', group: 'Гео–Англ', subjects: 'География, Английский', lastScore: 95, attendance: 87, payStatus: 'pending' },
];

export const groups: Group[] = [
  { id: 1, name: 'Математика–Физика 11А', short: 'Мат–Физ 11А', days: 'Пн, Ср, Чт', time: '09:00', teacher: 'А. Сейткали', students: 14, maxStudents: 15, attendance: 91, avgScore: 98, color: 'blue' },
  { id: 2, name: 'Биология–Химия 11Б', short: 'Био–Хим 11Б', days: 'Вт, Чт, Пт', time: '11:00', teacher: 'Г. Нурланова', students: 12, maxStudents: 15, attendance: 86, avgScore: 94, color: 'green' },
  { id: 3, name: 'Математика–Информатика', short: 'Мат–Инф', days: 'Вт, Чт', time: '16:00', teacher: 'А. Сейткали', students: 9, maxStudents: 12, attendance: 88, avgScore: 97, color: 'purple' },
  { id: 4, name: 'География–Английский', short: 'Гео–Англ', days: 'Пн, Ср', time: '16:00', teacher: 'Д. Омарова', students: 11, maxStudents: 12, attendance: 90, avgScore: 101, color: 'orange' },
];

export const week: DaySchedule[] = [
  { day: 'Пн 23', isToday: false, lessons: [
    { time: '09:00', title: 'Мат–Физ 11А', room: 'Каб. 2', color: 'blue' },
    { time: '14:00', title: 'История Казахстана', room: 'Каб. 3', color: 'gray' },
    { time: '16:00', title: 'Гео–Англ', room: 'Каб. 1', color: 'orange' },
  ] },
  { day: 'Вт 24', isToday: false, lessons: [
    { time: '11:00', title: 'Био–Хим 11Б', room: 'Каб. 1', color: 'green' },
    { time: '16:00', title: 'Мат–Инф', room: 'Каб. 2', color: 'purple' },
  ] },
  { day: 'Ср 25', isToday: false, lessons: [
    { time: '09:00', title: 'Мат–Физ 11А', room: 'Каб. 2', color: 'blue' },
    { time: '14:00', title: 'История Казахстана', room: 'Каб. 3', color: 'gray' },
    { time: '16:00', title: 'Гео–Англ', room: 'Каб. 1', color: 'orange' },
  ] },
  { day: 'Чт 26', isToday: true, lessons: [
    { time: '09:00', title: 'Мат–Физ 11А', room: 'Каб. 2', color: 'blue' },
    { time: '11:00', title: 'Био–Хим 11Б', room: 'Каб. 1', color: 'green' },
    { time: '14:00', title: 'История Казахстана', room: 'Каб. 3', color: 'gray' },
    { time: '16:00', title: 'Мат–Инф', room: 'Каб. 2', color: 'purple' },
    { time: '18:00', title: 'Мат. грамотность', room: 'Каб. 1', color: 'gray' },
  ] },
  { day: 'Пт 27', isToday: false, lessons: [
    { time: '11:00', title: 'Био–Хим 11Б', room: 'Каб. 1', color: 'green' },
    { time: '14:00', title: 'История Казахстана', room: 'Каб. 3', color: 'gray' },
  ] },
  { day: 'Сб 28', isToday: false, lessons: [
    { time: '10:00', title: 'Пробный ЕНТ', room: 'Актовый зал', color: 'blue' },
  ] },
];

export const todayLessons: TodayLesson[] = [
  { time: '09:00', group: 'Математика–Физика 11А', teacher: 'А. Сейткали', room: 'Каб. 2', status: 'done' },
  { time: '11:00', group: 'Биология–Химия 11Б', teacher: 'Г. Нурланова', room: 'Каб. 1', status: 'done' },
  { time: '14:00', group: 'История Казахстана', teacher: 'Б. Жаксылыков', room: 'Каб. 3', status: 'now' },
  { time: '16:00', group: 'Математика–Информатика', teacher: 'А. Сейткали', room: 'Каб. 2', status: 'next' },
  { time: '18:00', group: 'Мат. грамотность', teacher: 'Д. Омарова', room: 'Каб. 1', status: 'next' },
];

export const monthlyScores = [
  { month: 'Июн', score: 78 },
  { month: 'Июл', score: 82 },
  { month: 'Авг', score: 85 },
  { month: 'Сен', score: 87 },
  { month: 'Окт', score: 89 },
  { month: 'Ноя', score: 96 },
];

export const payments: Payment[] = [
  { id: 1, date: '26.11', student: 'Айдана Нурланова', group: 'Гео–Англ', month: 'Ноябрь', amount: 45000, method: 'Kaspi', status: 'paid' },
  { id: 2, date: '25.11', student: 'Ерасыл Омаров', group: 'Мат–Физ 11А', month: 'Ноябрь', amount: 45000, method: 'Kaspi', status: 'paid' },
  { id: 3, date: '25.11', student: 'Дильназ Сапарова', group: 'Био–Хим 11Б', month: 'Ноябрь', amount: 45000, method: 'Наличные', status: 'paid' },
  { id: 4, date: null, student: 'Тимур Абенов', group: 'Мат–Инф', month: 'Ноябрь', amount: 22500, method: null, status: 'pending' },
  { id: 5, date: null, student: 'Аружан Касымова', group: 'Гео–Англ', month: 'Ноябрь', amount: 45000, method: null, status: 'pending' },
  { id: 6, date: '24.11', student: 'Нурсултан Бекжанов', group: 'Мат–Инф', month: 'Ноябрь', amount: 45000, method: 'Перевод', status: 'paid' },
  { id: 7, date: null, student: 'Алихан Ержанов', group: 'Био–Хим 11Б', month: 'Ноябрь', amount: 45000, method: null, status: 'overdue' },
  { id: 8, date: null, student: 'Мадина Жумабекова', group: 'Мат–Физ 11А', month: 'Ноябрь', amount: 45000, method: null, status: 'overdue' },
];

export const debts = [
  { student: 'Алихан Ержанов', group: 'Био–Хим 11Б', amount: 45000, days: '12 дней' },
  { student: 'Мадина Жумабекова', group: 'Мат–Физ 11А', amount: 45000, days: '8 дней' },
  { student: 'Тимур Абенов', group: 'Мат–Инф', amount: 22500, days: '5 дней' },
  { student: 'Аружан Касымова', group: 'Гео–Англ', amount: 45000, days: '3 дня' },
];

export const leads: Lead[] = [
  { id: 1, name: 'Дильназ Сапарова', subjects: 'Биология–Химия', source: 'WhatsApp' },
  { id: 2, name: 'Ерасыл Омаров', subjects: 'Математика–Физика', source: 'Сайт' },
  { id: 3, name: 'Айдана Нурланова', subjects: 'География–Английский', source: 'Instagram' },
  { id: 4, name: 'Нурсултан Бекжанов', subjects: 'Математика–Информатика', source: 'WhatsApp' },
];

export const scoreDistribution = [
  { range: 'до 50', count: 3 },
  { range: '50–69', count: 6 },
  { range: '70–89', count: 52 },
  { range: '90–99', count: 66 },
  { range: '100–119', count: 71 },
  { range: '120+', count: 16 },
];

export const weakTopics: WeakTopic[] = [
  { topic: 'Физика: электричество', percent: 41 },
  { topic: 'История КЗ: XIX век', percent: 48 },
  { topic: 'Химия: органика', percent: 55 },
  { topic: 'Математика: логарифмы', percent: 61 },
  { topic: 'Мат. грамотность: задачи на %', percent: 68 },
];

export const testResults: TestResult[] = [
  { student: 'Айдана Нурланова', group: 'Гео–Англ', mathLiteracy: 9, readingLiteracy: 10, history: 18, profile1: 45, profile2: 46, previousTotal: 117 },
  { student: 'Дильназ Сапарова', group: 'Био–Хим 11Б', mathLiteracy: 8, readingLiteracy: 9, history: 17, profile1: 41, profile2: 39, previousTotal: 108 },
  { student: 'Ерасыл Омаров', group: 'Мат–Физ 11А', mathLiteracy: 10, readingLiteracy: 8, history: 15, profile1: 40, profile2: 36, previousTotal: 98 },
  { student: 'Нурсултан Бекжанов', group: 'Мат–Инф', mathLiteracy: 9, readingLiteracy: 8, history: 14, profile1: 38, profile2: 35, previousTotal: 104 },
  { student: 'Тимур Абенов', group: 'Мат–Инф', mathLiteracy: 8, readingLiteracy: 7, history: 12, profile1: 34, profile2: 31, previousTotal: 85 },
  { student: 'Алихан Ержанов', group: 'Био–Хим 11Б', mathLiteracy: 6, readingLiteracy: 7, history: 11, profile1: 30, profile2: 28, previousTotal: 87 },
];
