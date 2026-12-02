import type { ReactNode } from 'react';
import type { ColorKey } from '../types';
import { palette } from './colors';

// Заголовок страницы с подзаголовком и кнопками справа
export function PageHeader({ title, subtitle, actions }: { title: string; subtitle: string; actions?: ReactNode }) {
  return (
    <header className="page-header">
      <div>
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </header>
  );
}

// Цветная карточка с ключевой цифрой
export function StatCard({ label, value, note, color, noteColor, children }: {
  label: string;
  value: string;
  note?: string;
  color: ColorKey;
  noteColor?: ColorKey;
  children?: ReactNode;
}) {
  const c = palette[color];
  return (
    <div className="card stat-card" style={{ background: c.bg, borderColor: c.border }}>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {children}
      {note && (
        <div className="stat-note" style={{ color: noteColor ? palette[noteColor].fg : '#5B6478' }}>
          {note}
        </div>
      )}
    </div>
  );
}

// Маленькая цветная метка-статус
export function Pill({ color, children }: { color: ColorKey; children: ReactNode }) {
  const c = palette[color];
  return (
    <span className="pill" style={{ background: c.bg, color: c.fg }}>
      {children}
    </span>
  );
}

// Полоска прогресса
export function Progress({ value, color = '#2F4BFF', track = '#EEF1F6', width }: {
  value: number;
  color?: string;
  track?: string;
  width?: number;
}) {
  return (
    <div className="progress" style={{ background: track, width }}>
      <div style={{ width: `${Math.min(100, value)}%`, background: color }} />
    </div>
  );
}

// Кнопки-фильтры («чипсы»)
export function FilterChips<T extends string>({ options, value, onChange }: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="chips" role="group" aria-label="Фильтры">
      {options.map((o) => (
        <button key={o} className={o === value ? 'chip active' : 'chip'} aria-pressed={o === value} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

// Простой столбчатый график
export function BarChart({ data, max, height = 190, highlight }: {
  data: { label: string; value: number }[];
  max: number;
  height?: number;
  highlight: (index: number) => string;
}) {
  return (
    <div>
      <div className="bars" style={{ height: height + 30 }}>
        {data.map((d, i) => (
          <div className="bar-col" key={d.label}>
            <span className="bar-value">{d.value}</span>
            <div className="bar" style={{ height: Math.round((d.value / max) * height), background: highlight(i) }} />
          </div>
        ))}
      </div>
      <div className="bar-labels">
        {data.map((d) => (
          <span key={d.label}>{d.label}</span>
        ))}
      </div>
    </div>
  );
}

export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  return (
    <div className="avatar" style={{ width: size, height: size }} aria-hidden="true">
      {name[0]}
    </div>
  );
}
