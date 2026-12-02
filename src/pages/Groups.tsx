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

const emptyForm = { name: '', short: '', teacher: '', days: '', time: '09:00', maxStudents: 15, color: 'pink' as ColorKey };

export function Groups() {
  const [groups, setGroups] = useState<Group[]>(initialGroups);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const addGroup = () => {
    if (!form.name.trim()) return;
    setGroups([
      ...groups,
      { id: Date.now(), name: form.name.trim(), short: form.short.trim() || form.name.trim(), teacher: form.teacher || '—', days: form.days || '—', time: form.time, students: 0, maxStudents: form.maxStudents, attendance: 0, avgScore: 0, color: form.color },
    ]);
    setForm(emptyForm);
    setShowForm(false);
  };

  return (
    <div className="page">
      <PageHeader
        title="Группы и расписание"
        subtitle={`Групп: ${groups.length} · 6 преподавателей · 3 кабинета`}
        actions={<button className="btn btn-primary" onClick={() => setShowForm(true)}>+ Новая группа</button>}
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
          <h2>Расписание на неделю</h2>
          <div className="inline">
            <button className="btn-icon" aria-label="Предыдущая неделя">‹</button>
            <span className="strong small">23 – 28 ноября</span>
            <button className="btn-icon" aria-label="Следующая неделя">›</button>
          </div>
        </div>
        <div className="table-wrap">
          <div className="week">
            {week.map((d) => (
              <div className="day" key={d.day}>
                <div className={d.isToday ? 'day-head today' : 'day-head'}>{d.isToday ? `${d.day} · сегодня` : d.day}</div>
                {d.lessons.map((l) => (
                  <div className="lesson" key={l.time + l.title} style={{ background: palette[l.color].bg }}>
                    <span className="lesson-t" style={{ color: palette[l.color].fg }}>{l.time}</span>
                    <span className="strong small">{l.title}</span>
                    <span className="muted small">{l.room}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {showForm && (
        <Modal title="Новая группа" submitLabel="Создать группу" onClose={() => setShowForm(false)} onSubmit={addGroup}>
          <Field label="Название группы">
            <input className="input" required autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Например, Всемирная история–Право" />
          </Field>
          <Field label="Короткое название">
            <input className="input" value={form.short} onChange={(e) => setForm({ ...form, short: e.target.value })} placeholder="Всем–Право" />
          </Field>
          <Field label="Преподаватель">
            <input className="input" value={form.teacher} onChange={(e) => setForm({ ...form, teacher: e.target.value })} placeholder="Б. Жаксылыков" />
          </Field>
          <div className="field-row">
            <Field label="Дни">
              <input className="input" value={form.days} onChange={(e) => setForm({ ...form, days: e.target.value })} placeholder="Вт, Пт" />
            </Field>
            <Field label="Время">
              <input className="input" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
            </Field>
          </div>
          <div className="field-row">
            <Field label="Мест в группе">
              <input className="input" type="number" min={1} max={40} value={form.maxStudents} onChange={(e) => setForm({ ...form, maxStudents: Number(e.target.value) || 1 })} />
            </Field>
            <Field label="Цвет">
              <select className="input" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value as ColorKey })}>
                {colorOptions.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
              </select>
            </Field>
          </div>
        </Modal>
      )}
    </div>
  );
}
