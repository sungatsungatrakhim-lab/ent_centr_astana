import { useState } from 'react';
import { Avatar, FilterChips, PageHeader, Pill, Progress } from '../components/ui';
import { Field, Modal } from '../components/Modal';
import { payStatusInfo } from '../components/colors';
import { groups, students as initialStudents } from '../data/mock';
import type { Student } from '../types';

const FILTERS = ['Все', '11 класс', 'Выпускники', 'Должники', 'Низкая посещаемость', 'Балл ниже 90'] as const;
type Filter = (typeof FILTERS)[number];

const filterFns: Record<Filter, (s: Student) => boolean> = {
  'Все': () => true,
  '11 класс': (s) => s.grade === '11 класс',
  'Выпускники': (s) => s.grade === 'Выпускник',
  'Должники': (s) => s.payStatus === 'overdue',
  'Низкая посещаемость': (s) => s.attendance < 80,
  'Балл ниже 90': (s) => s.lastScore < 90,
};

const emptyForm = { name: '', parentPhone: '', group: groups[0].short, grade: '11 класс' as Student['grade'] };

export function Students() {
  const [list, setList] = useState<Student[]>(initialStudents);
  const [filter, setFilter] = useState<Filter>('Все');
  const [query, setQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const q = query.trim().toLowerCase();
  const visible = list
    .filter(filterFns[filter])
    .filter((s) => !q || s.name.toLowerCase().includes(q) || s.group.toLowerCase().includes(q) || s.parentPhone.includes(q));

  const addStudent = () => {
    if (!form.name.trim()) return;
    const group = groups.find((g) => g.short === form.group)!;
    const subjects = group.name.replace(/ 11[АБ]$/, '').replace('–', ', ');
    setList([
      { id: Date.now(), name: form.name.trim(), parentPhone: form.parentPhone || '—', group: form.group, grade: form.grade, subjects, lastScore: 0, attendance: 100, payStatus: 'pending' },
      ...list,
    ]);
    setForm(emptyForm);
    setShowForm(false);
    setFilter('Все');
    setQuery('');
  };

  return (
    <div className="page">
      <PageHeader
        title="Ученики"
        subtitle={`${list.length} в списке · 31 выпускник прошлого года`}
        actions={
          <>
            <label className="sr-only" htmlFor="search">Поиск ученика</label>
            <input id="search" className="input search" placeholder="Имя, телефон или группа" value={query} onChange={(e) => setQuery(e.target.value)} />
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ Новый ученик</button>
          </>
        }
      />

      <FilterChips options={FILTERS} value={filter} onChange={setFilter} />

      <div className="card card-table">
        <div className="table-wrap">
          <table className="stack">
            <thead>
              <tr><th>Ученик</th><th>Телефон родителя</th><th>Группа</th><th>Профильные предметы</th><th>Последний пробный</th><th>Посещаемость</th><th>Оплата</th></tr>
            </thead>
            <tbody>
              {visible.map((s) => (
                <tr key={s.id}>
                  <td className="cell-main">
                    <div className="person">
                      <Avatar name={s.name} />
                      <div>
                        <div className="strong">{s.name}</div>
                        <div className="muted small">{s.grade}</div>
                      </div>
                    </div>
                  </td>
                  <td className="muted" data-label="Телефон родителя">{s.parentPhone}</td>
                  <td data-label="Группа">{s.group}</td>
                  <td data-label="Предметы">{s.subjects}</td>
                  <td data-label="Пробный ЕНТ">{s.lastScore ? <span><span className="score">{s.lastScore}</span><span className="muted"> / 140</span></span> : <span className="muted">ещё не сдавал</span>}</td>
                  <td data-label="Посещаемость">
                    <div className="inline">
                      <Progress value={s.attendance} width={80} />
                      <span className="small">{s.attendance}%</span>
                    </div>
                  </td>
                  <td data-label="Оплата"><Pill color={payStatusInfo[s.payStatus].color}>{payStatusInfo[s.payStatus].label}</Pill></td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr><td colSpan={7} className="empty cell-main">Никого не нашли. Попробуйте изменить поиск или фильтр.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="table-footer muted small">Показано {visible.length} из {list.length}</div>
      </div>

      {showForm && (
        <Modal title="Новый ученик" submitLabel="Добавить" onClose={() => setShowForm(false)} onSubmit={addStudent}>
          <Field label="Имя и фамилия">
            <input className="input" required autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Например, Аружан Касымова" />
          </Field>
          <Field label="Телефон родителя">
            <input className="input" type="tel" value={form.parentPhone} onChange={(e) => setForm({ ...form, parentPhone: e.target.value })} placeholder="+7 700 000 0000" />
          </Field>
          <Field label="Группа">
            <select className="input" value={form.group} onChange={(e) => setForm({ ...form, group: e.target.value })}>
              {groups.map((g) => <option key={g.id} value={g.short}>{g.name}</option>)}
            </select>
          </Field>
          <Field label="Класс">
            <select className="input" value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value as Student['grade'] })}>
              <option>11 класс</option>
              <option>Выпускник</option>
            </select>
          </Field>
        </Modal>
      )}
    </div>
  );
}
