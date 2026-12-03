import { Link } from 'react-router-dom';
import { Avatar, BarChart, Pill, StatCard } from '../components/ui';
import { formatMoney } from '../components/colors';
import { debts, leads, monthlyScores, todayLessons } from '../data/mock';
import type { TodayLesson } from '../types';

const lessonStatus: Record<TodayLesson['status'], { label: string; color: 'green' | 'blue' | 'gray' }> = {
  done: { label: 'Прошло', color: 'green' },
  now: { label: 'Идёт', color: 'blue' },
  next: { label: 'Скоро', color: 'gray' },
};

export function Dashboard() {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Добрый день!</h1>
          <p className="muted">Четверг, 26 ноября — сегодня {todayLessons.length} занятий</p>
        </div>
      </header>

      <section className="grid-stats">
        <StatCard label="Активные ученики" value="248" note="+12 за ноябрь" color="blue" noteColor="green" />
        <StatCard label="Группы" value="18" note="6 преподавателей" color="green" />
        <StatCard label="Оплаты за ноябрь" value={formatMoney(3720000)} note="82% от плана" color="orange" />
        <StatCard label="Средний балл пробного ЕНТ" value="96 / 140" note="+7 к октябрю" color="purple" noteColor="green" />
      </section>

      <section className="grid-2">
        <div className="card">
          <div className="card-head">
            <h2>Средний балл пробных ЕНТ</h2>
            <span className="muted small">из 140</span>
          </div>
          <BarChart
            data={monthlyScores.map((m) => ({ label: m.month, value: m.score }))}
            max={140}
            highlight={(i) => (i === monthlyScores.length - 1 ? '#2B2F36' : '#C9CDD4')}
          />
        </div>

        <div className="card">
          <div className="card-head">
            <h2>Занятия сегодня</h2>
            <Link to="/groups" className="small">Всё расписание</Link>
          </div>
          <div className="list">
            {todayLessons.map((l) => (
              <div className="lesson-row" key={l.time}>
                <div className="lesson-time">{l.time}</div>
                <div className="grow">
                  <div className="strong">{l.group}</div>
                  <div className="muted small">{l.teacher} · {l.room}</div>
                </div>
                <Pill color={lessonStatus[l.status].color}>{lessonStatus[l.status].label}</Pill>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid-2">
        <div className="card">
          <div className="card-head">
            <h2>Не оплатили за ноябрь</h2>
            <Link to="/payments" className="small">Все оплаты</Link>
          </div>
          <div className="table-wrap">
            <table className="stack">
              <thead>
                <tr><th>Ученик</th><th>Группа</th><th>Сумма</th><th>Просрочка</th></tr>
              </thead>
              <tbody>
                {debts.map((d) => (
                  <tr key={d.student}>
                    <td className="strong cell-main">{d.student}</td>
                    <td className="muted" data-label="Группа">{d.group}</td>
                    <td data-label="Сумма">{formatMoney(d.amount)}</td>
                    <td data-label="Просрочка"><Pill color="pink">{d.days}</Pill></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h2>Новые заявки</h2>
            <span className="muted small">с сайта и WhatsApp</span>
          </div>
          <div className="list">
            {leads.map((r) => (
              <div className="lead-row" key={r.id}>
                <Avatar name={r.name} size={40} />
                <div className="grow">
                  <div className="strong">{r.name}</div>
                  <div className="muted small">{r.subjects} · {r.source}</div>
                </div>
                <button className="btn btn-outline btn-sm">Позвонить</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
