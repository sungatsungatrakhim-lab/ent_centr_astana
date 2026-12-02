import { useState } from 'react';
import { FilterChips, PageHeader, Progress, StatCard } from '../components/ui';
import { Field, Modal } from '../components/Modal';
import { formatMoney, palette, payStatusInfo, pluralStudents } from '../components/colors';
import { MONTHLY_FEE, payments as initialPayments, students } from '../data/mock';
import type { PayMethod, PayStatus, Payment } from '../types';

const FILTERS = ['Все', 'Оплачено', 'Ожидается', 'Просрочено'] as const;
type Filter = (typeof FILTERS)[number];
const filterStatus: Record<Filter, PayStatus | null> = { 'Все': null, 'Оплачено': 'paid', 'Ожидается': 'pending', 'Просрочено': 'overdue' };

const PLAN = 4540000;
const BASE_RECEIVED = 3720000; // уже получено от учеников, которых нет в таблице ниже

const today = () => {
  const d = new Date();
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
};

export function Payments() {
  const [list, setList] = useState<Payment[]>(initialPayments);
  const [filter, setFilter] = useState<Filter>('Все');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ student: students[0].name, amount: MONTHLY_FEE, method: 'Kaspi' as PayMethod });

  // Суммы считаются из таблицы: если отметить оплату, цифры наверху тоже изменятся
  const sum = (s: PayStatus) => list.filter((p) => p.status === s).reduce((a, p) => a + p.amount, 0);
  const count = (s: PayStatus) => list.filter((p) => p.status === s).length;
  const paidInTable = sum('paid') - initialPayments.filter((p) => p.status === 'paid').reduce((a, p) => a + p.amount, 0);
  const received = BASE_RECEIVED + paidInTable;
  const percent = Math.round((received / PLAN) * 100);

  const changeStatus = (id: number, status: PayStatus) => {
    setList(list.map((p) => (p.id !== id ? p : {
      ...p,
      status,
      date: status === 'paid' ? p.date ?? today() : null,
      method: status === 'paid' ? p.method ?? 'Kaspi' : null,
    })));
  };

  const addPayment = () => {
    const s = students.find((x) => x.name === form.student)!;
    setList([{ id: Date.now(), date: today(), student: s.name, group: s.group, month: 'Ноябрь', amount: form.amount, method: form.method, status: 'paid' }, ...list]);
    setShowForm(false);
    setFilter('Все');
  };

  const visible = list.filter((p) => !filterStatus[filter] || p.status === filterStatus[filter]);

  return (
    <div className="page">
      <PageHeader
        title="Оплаты"
        subtitle={`Ноябрь 2026 · абонемент ${formatMoney(MONTHLY_FEE)} в месяц`}
        actions={
          <>
            <button className="btn btn-secondary">Напомнить всем должникам</button>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ Добавить платёж</button>
          </>
        }
      />

      <section className="grid-stats">
        <StatCard label="Получено" value={formatMoney(received)} note={`${percent}% от плана ${formatMoney(PLAN)}`} color="green">
          <div style={{ marginTop: 12 }}><Progress value={percent} color="#1E9E55" track="#fff" /></div>
        </StatCard>
        <StatCard label="Ожидается до 30 ноября" value={formatMoney(sum('pending'))} note={pluralStudents(count('pending'))} color="orange" noteColor="orange" />
        <StatCard label="Просрочено" value={formatMoney(sum('overdue'))} note={pluralStudents(count('overdue'))} color="pink" noteColor="pink" />
      </section>

      <div className="card card-table">
        <div className="table-toolbar">
          <FilterChips options={FILTERS} value={filter} onChange={setFilter} />
        </div>
        <div className="table-wrap">
          <table className="stack">
            <thead>
              <tr><th>Дата</th><th>Ученик</th><th>Группа</th><th>За месяц</th><th>Сумма</th><th>Способ</th><th>Статус</th><th></th></tr>
            </thead>
            <tbody>
              {visible.map((p) => {
                const info = payStatusInfo[p.status];
                return (
                  <tr key={p.id}>
                    <td className="muted" data-label="Дата">{p.date ?? '—'}</td>
                    <td className="strong cell-main">{p.student}</td>
                    <td data-label="Группа">{p.group}</td>
                    <td className="hide-mobile" data-label="За месяц">{p.month}</td>
                    <td className="strong" data-label="Сумма">{formatMoney(p.amount)}</td>
                    <td className="muted" data-label="Способ">{p.method ?? '—'}</td>
                    <td data-label="Статус">
                      <label className="sr-only" htmlFor={`st-${p.id}`}>Статус оплаты: {p.student}</label>
                      <select
                        id={`st-${p.id}`}
                        className="status-select"
                        value={p.status}
                        onChange={(e) => changeStatus(p.id, e.target.value as PayStatus)}
                        style={{ background: palette[info.color].bg, color: palette[info.color].fg }}
                      >
                        <option value="paid">Оплачено</option>
                        <option value="pending">Ожидается</option>
                        <option value="overdue">Просрочено</option>
                      </select>
                    </td>
                    <td className="cell-action">
                      {p.status !== 'paid' && <button className="btn btn-whatsapp btn-sm">Напомнить в WhatsApp</button>}
                    </td>
                  </tr>
                );
              })}
              {visible.length === 0 && (
                <tr><td colSpan={8} className="empty cell-main">Здесь пока пусто</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <Modal title="Новый платёж" submitLabel="Сохранить" onClose={() => setShowForm(false)} onSubmit={addPayment}>
          <Field label="Ученик">
            <select className="input" value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })}>
              {students.map((s) => <option key={s.id}>{s.name}</option>)}
            </select>
          </Field>
          <Field label="Сумма, ₸">
            <input className="input" type="number" min={0} step={500} value={form.amount} onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })} />
          </Field>
          <Field label="Способ оплаты">
            <select className="input" value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value as PayMethod })}>
              <option>Kaspi</option>
              <option>Наличные</option>
              <option>Перевод</option>
            </select>
          </Field>
          <p className="muted small" style={{ margin: 0 }}>Статус платежа будет «Оплачено», дата — сегодня.</p>
        </Modal>
      )}
    </div>
  );
}

