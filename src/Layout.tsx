import { Link, NavLink, Outlet } from 'react-router-dom'

export function Layout() {
  return <>
    <header><div className="shell bar"><Link className="brand" to="/"><i aria-hidden="true" />Мастерская</Link>
      <nav aria-label="Основное меню">
        <NavLink to="/" end>Главная</NavLink>
        <NavLink to="/workshops">Занятия</NavLink>
        <NavLink to="/stats">Статистика</NavLink>
        <NavLink to="/import">Импорт</NavLink>
      </nav>
    </div></header>
    <main className="shell"><Outlet /></main>
  </>
}

export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return <div className="page-head"><h1>{title}</h1>{children}</div>
}

export function NotFound() {
  return <section className="page"><PageHeader title="Страница не найдена" />
    <Link to="/">На главную</Link>
  </section>
}
