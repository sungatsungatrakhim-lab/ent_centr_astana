import { useState } from 'react';
import { BarChart, PageHeader, Pill, Progress, StatCard } from '../components/ui';
import { scoreDistribution, testResults, weakTopics } from '../data/mock';

const total = (r: (typeof testResults)[number]) => r.mathLiteracy + r.readingLiteracy + r.history + r.profile1 + r.profile2;

const topicColor = (p: number) => (p < 50 ? '#A1261F' : p < 65 ? '#9A4A00' : '#2B2F36');

export function Tests() {
  const [test, setTest] = useState('Пробный №6 · 21 ноября');
  const rows = [...testResults].sort((a, b) => total(b) - total(a));

  return (
    <div className="page">
      <PageHeader
        title="Пробные ЕНТ"
        subtitle="Пробный №6 · 21 ноября · сдавали 214 учеников"
        actions={
          <>
            <label className="sr-only" htmlFor="test">Выбрать пробный</label>
            <select id="test" className="input" value={test} onChange={(e) => setTest(e.target.value)}>
              <option>Пробный №6 · 21 ноября</option>
              <option>Пробный №5 · 24 октября</option>
            </select>
            <button className="btn btn-primary">Загрузить результаты</button>
          </>
        }
      />

      <section className="grid-stats">
        <StatCard label="Средний балл" value="96 / 140" note="+7 к прошлому пробному" color="blue" noteColor="green" />
        <StatCard label="Лучший результат" value={String(total(rows[0]))} note={rows[0].student} color="green" />
        <StatCard label="Набрали 100+" value="87" note="41% учеников" color="purple" />
        <StatCard label="Ниже 70 баллов" value="9" note="нужна доп. работа" color="pink" noteColor="pink" />
      </section>

      <section className="grid-2">
        <div className="card">
          <h2>Распределение баллов</h2>
          <BarChart
            data={scoreDistribution.map((d) => ({ label: d.range, value: d.count }))}
            max={Math.max(...scoreDistribution.map((d) => d.count))}
            height={150}
            highlight={(i) => (i < 2 ? '#F4A3A3' : i >= 4 ? '#2B2F36' : '#C9CDD4')}
          />
        </div>
        <div className="card">
          <h2>Слабые темы</h2>
          <p className="muted small" style={{ margin: '4px 0 0' }}>Доля правильных ответов по всем группам</p>
          <div className="list" style={{ gap: 14 }}>
            {weakTopics.map((w) => (
              <div key={w.topic}>
                <div className="row-between"><span>{w.topic}</span><span className="strong" style={{ color: topicColor(w.percent) }}>{w.percent}%</span></div>
                <Progress value={w.percent} color={topicColor(w.percent)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="card card-table">
        <h2 style={{ padding: '0 12px 8px' }}>Результаты учеников</h2>
        <div className="table-wrap">
          <table className="stack">
            <thead>
              <tr><th>Ученик</th><th>Группа</th><th>Мат. грамотность /10</th><th>Чтение /10</th><th>История КЗ /20</th><th>Профиль 1 /50</th><th>Профиль 2 /50</th><th>Итого /140</th><th>К прошлому</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const t = total(r);
                const diff = t - r.previousTotal;
                return (
                  <tr key={r.student}>
                    <td className="strong cell-main">{r.student}</td>
                    <td className="muted" data-label="Группа">{r.group}</td>
                    <td data-label="Мат. грамотность /10">{r.mathLiteracy}</td>
                    <td data-label="Чтение /10">{r.readingLiteracy}</td>
                    <td data-label="История КЗ /20">{r.history}</td>
                    <td data-label="Профиль 1 /50">{r.profile1}</td>
                    <td data-label="Профиль 2 /50">{r.profile2}</td>
                    <td className="score" data-label="Итого /140">{t}</td>
                    <td data-label="К прошлому"><Pill color={diff >= 0 ? 'green' : 'pink'}>{diff >= 0 ? `+${diff}` : `−${Math.abs(diff)}`}</Pill></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
