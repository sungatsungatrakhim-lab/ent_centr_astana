import { useState } from 'react';
import { PageHeader, Progress } from '../components/ui';
import { Field, Modal } from '../components/Modal';
import { palette } from '../components/colors';
import { groups as initialGroups, week } from '../data/mock';
import type { ColorKey, Group } from '../types';

const colorOptions: { key: ColorKey; label: string }[] = [
  { key: 'blue', label: 'Голубой' },
  { key: 'green', label: 'Зелёный' },
  { key: 'purple', label: 'Сиреневый' },
  { key: 'orange', label: 'Оранжевый' },
  { key: 'pink', label: 'Розовый' },
];

// Занятия, которые не привязаны к одной группе (общие предметы ЕНТ)
const commonSubjects = ['История Казахстана', 'Мат. грамотность', 'Грамотность чтения', 'Пробный ЕНТ'];
const rooms = ['Каб. 1', 'Каб. 2', 'Каб. 3', 'Актовый зал'];

const days = week.map((d) => d.day);
const todayIndex = week.findIndex((d) => d.isToday);

// Одно занятие в расписании
interface ScheduleItem {
  id: number;
  day: number; // индекс дня: 0 — понедельник
  time: string;
  title: string;
  room: string;
}

let nextId = 1;
const initialSchedule: ScheduleItem[] = week.flatMap((d, day) =>
  d.lessons.map((l) => ({ id: nextId++, day, time: l.time, title: l.title, room: l.room })),
);

const emptyGroup = { name: '', short: '', teacher: '', days: '', time: '09:00', maxStudents: 15, color: 'pink' as ColorKey };

export function Groups() {
  const [groups, setGroups] = useState<Group[]>(initialGroups);
  const [schedule, setSchedule] = useState<ScheduleItem[]>(initialSchedule);
  const [showGroupForm, setShowGroupForm] = useState(false);
  const [groupForm, setGroupForm] = useState(emptyGroup);
  // null — окно закрыто; id: null — новое занятие; id: число — редактируем существующее
  const [lessonForm, setLessonForm] = useState<(Omit<ScheduleItem, 'id'> & { id: number | null }) | null>(null);
  const [mobileDay, setMobileDay] = useState(todayIndex);

  // Цвет занятия берём из цвета группы; общие предметы — серые
  const colorOf = (title: string): ColorKey => groups.find((g) => g.short === title)?.color ?? 'gray';
  const lessonTitles = [...groups.map((g) => g.short), ...commonSubjects];

  const addGroup = () => {
    if (!groupForm.name.trim()) return;
    setGroups([
      ...groups,
      { id: Date.now(), name: groupForm.name.trim(), short: groupForm.short.trim() || groupForm.name.trim(), teacher: groupForm.teacher || '—', days: groupForm.days || '—', time: groupForm.time, students: 0, maxStudents: groupForm.maxStudents, attendance: 0, avgScore: 0, color: groupForm.color },
    ]);
    setGroupForm(emptyGroup);
    setShowGroupForm(false);
  };

  const openNewLesson = (day: number) => setLessonForm({ id: null, day, time: '09:00', title: lessonTitles[0], room: rooms[0] });
  const openLesson = (l: ScheduleItem) => setLessonForm({ ...l });

  const saveLesson = () => {
    if (!lessonForm) return;
    const { id, ...data } = lessonForm;
    setSchedule(id === null ? [...schedule, { id: nextId++, ...data }] : schedule.map((l) => (l.id === id ? { id, ...data } : l)));
    setMobileDay(data.day);
    setLessonForm(null);
  };

  const deleteLesson = () => {
    if (!lessonForm || lessonForm.id === null) return;
    setSchedule(schedule.filter((l) => l.id !== lessonForm.id));
    setLessonForm(null);
  };

  const lessonsOf = (day: number) => schedule.filter((l) => l.day === day).sort((a, b) => a.time.localeCompare(b.time));

  const LessonCard = ({ l }: { l: ScheduleItem }) => {
    const c = palette[colorOf(l.title)];
    return (
      <button className="lesson" style={{ background: c.bg }} onClick={() => openLesson(l)} aria-label={`${l.time} ${l.title}, изменить`}>
        <span className="lesson-t" style={{ color: c.fg }}>{l.time}</span>
        <span className="strong small">{l.title}</span>
        <span className="muted small">{l.room}</span>
      </button>
    );
  };

  return (
    <div className="page">
      <PageHeader
        title="Группы и расписание"
        subtitle={`Групп: ${groups.length} · 6 преподавателей · 3 кабинета`}
        actions={<button className="btn btn-primary" onClick={() => setShowGroupForm(true)}>+ Новая группа</button>}
      />

      <section className="grid-groups">
        {groups.map((g) => {
          const c = palette[g.color];
          return (
            <div className="card group-card" key={g.id} style={{ background: c.bg, borderColor: 'transparent' }}>
              <div className="group-top">
                <div>
                  <h3>{g.name}</h3>
                  <div className="muted small">{g.days} · {g.time}</div>
                </div>
                <span className="pill" style={{ background: '#fff', color: c.fg }}>{g.short}</span>
              </div>
              <div className="muted small">Преподаватель: <span className="strong dark">{g.teacher}</span></div>
              <div>
                <div className="row-between small"><span>Ученики</span><span className="strong">{g.students} / {g.maxStudents}</span></div>
                <Progress value={(g.students / g.maxStudents) * 100} color={c.fg} track="#fff" />
              </div>
              <div className="row-between muted small">
                <span>Посещаемость {g.attendance ? `${g.attendance}%` : '—'}</span>
                <span>Ср. балл {g.avgScore || '—'}</span>
              </div>
            </div>
          );
        })}
      </section>

      <section className="card">
        <div className="card-head">
          <div>
            <h2>Расписание на неделю</h2>
            <p className="muted small" style={{ margin: '4px 0 0' }}>Нажмите на занятие, чтобы изменить или удалить его</p>
          </div>
          <div className="inline">
            <span className="strong small">23 – 28 ноября</span>
            <button className="btn btn-primary btn-sm" onClick={() => openNewLesson(mobileDay)}>+ Занятие</button>
          </div>
        </div>

        {/* Компьютер: вся неделя сеткой */}
        <div className="week">
          {days.map((day, i) => (
            <div className="day" key={day}>
              <div className={i === todayIndex ? 'day-head today' : 'day-head'}>{i === todayIndex ? `${day} · сегодня` : day}</div>
              {lessonsOf(i).map((l) => <LessonCard key={l.id} l={l} />)}
              <button className="lesson-add" onClick={() => openNewLesson(i)} aria-label={`Добавить занятие: ${day}`}>+ Добавить</button>
            </div>
          ))}
        </div>

        {/* Телефон: выбираем день, видим список занятий */}
        <div className="week-mobile">
          <div className="day-tabs" role="tablist" aria-label="День недели">
            {days.map((day, i) => (
              <button key={day} role="tab" aria-selected={i === mobileDay} className={i === mobileDay ? 'day-tab active' : 'day-tab'} onClick={() => setMobileDay(i)}>
                <span>{day.split(' ')[0]}</span>
                <span className="strong">{day.split(' ')[1]}</span>
              </button>
            ))}
          </div>
          <div className="day-list">
            {lessonsOf(mobileDay).map((l) => <LessonCard key={l.id} l={l} />)}
            {lessonsOf(mobileDay).length === 0 && <p className="muted small empty">В этот день занятий нет</p>}
            <button className="lesson-add" onClick={() => openNewLesson(mobileDay)}>+ Добавить занятие</button>
          </div>
        </div>
      </section>

      {lessonForm && (
        <Modal
          title={lessonForm.id === null ? 'Новое занятие' : 'Изменить занятие'}
          submitLabel="Сохранить"
          onClose={() => setLessonForm(null)}
          onSubmit={saveLesson}
          onDelete={lessonForm.id === null ? undefined : deleteLesson}
        >
          <Field label="Группа или предмет">
            <select className="input" value={lessonForm.title} onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}>
              {lessonTitles.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <div className="field-row">
            <Field label="День">
              <select className="input" value={lessonForm.day} onChange={(e) => setLessonForm({ ...lessonForm, day: Number(e.target.value) })}>
                {days.map((d, i) => <option key={d} value={i}>{d}</option>)}
              </select>
            </Field>
            <Field label="Время">
              <input className="input" type="time" required value={lessonForm.time} onChange={(e) => setLessonForm({ ...lessonForm, time: e.target.value })} />
            </Field>
          </div>
          <Field label="Кабинет">
            <select className="input" value={lessonForm.room} onChange={(e) => setLessonForm({ ...lessonForm, room: e.target.value })}>
              {rooms.map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
        </Modal>
      )}

      {showGroupForm && (
        <Modal title="Новая группа" submitLabel="Создать группу" onClose={() => setShowGroupForm(false)} onSubmit={addGroup}>
          <Field label="Название группы">
            <input className="input" required autoFocus value={groupForm.name} onChange={(e) => setGroupForm({ ...groupForm, name: e.target.value })} placeholder="Например, Всемирная история–Право" />
          </Field>
          <Field label="Короткое название">
            <input className="input" value={groupForm.short} onChange={(e) => setGroupForm({ ...groupForm, short: e.target.value })} placeholder="Всем–Право" />
          </Field>
          <Field label="Преподаватель">
            <input className="input" value={groupForm.teacher} onChange={(e) => setGroupForm({ ...groupForm, teacher: e.target.value })} placeholder="Б. Жаксылыков" />
          </Field>
          <div className="field-row">
            <Field label="Дни">
              <input className="input" value={groupForm.days} onChange={(e) => setGroupForm({ ...groupForm, days: e.target.value })} placeholder="Вт, Пт" />
            </Field>
            <Field label="Время">
              <input className="input" type="time" value={groupForm.time} onChange={(e) => setGroupForm({ ...groupForm, time: e.target.value })} />
            </Field>
          </div>
          <div className="field-row">
            <Field label="Мест в группе">
              <input className="input" type="number" min={1} max={40} value={groupForm.maxStudents} onChange={(e) => setGroupForm({ ...groupForm, maxStudents: Number(e.target.value) || 1 })} />
            </Field>
            <Field label="Цвет">
              <select className="input" value={groupForm.color} onChange={(e) => setGroupForm({ ...groupForm, color: e.target.value as ColorKey })}>
                {colorOptions.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
              </select>
            </Field>
          </div>
        </Modal>
      )}
    </div>
  );
}
