import { NavLink, Outlet } from 'react-router-dom';

const icons = {
  home: <path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  users: <><circle cx="9" cy="8" r="4" /><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 8M22 21c0-3-2-5-4-5.5" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  wallet: <><rect x="2" y="6" width="20" height="14" rx="2" /><path d="M2 10h20M16 15h2" /></>,
  chart: <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />,
};

const links = [
  { to: '/', label: 'Главная', short: 'Главная', icon: icons.home },
  { to: '/students', label: 'Ученики', short: 'Ученики', icon: icons.users },
  { to: '/groups', label: 'Группы и расписание', short: 'Расписание', icon: icons.calendar },
  { to: '/payments', label: 'Оплаты', short: 'Оплаты', icon: icons.wallet },
  { to: '/tests', label: 'Пробные ЕНТ', short: 'ЕНТ', icon: icons.chart },
];

// Общий каркас: боковое меню слева, страница справа
export function Layout() {
  return (
    <div className="layout">
      <nav className="sidebar" aria-label="Меню">
        <div className="logo">
          <div className="logo-mark">Е</div>
          <span>ЕНТ Центр</span>
        </div>
        <div className="nav-links">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {l.icon}
              </svg>
              <span className="label-full">{l.label}</span>
              <span className="label-short">{l.short}</span>
            </NavLink>
          ))}
        </div>
      </nav>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
