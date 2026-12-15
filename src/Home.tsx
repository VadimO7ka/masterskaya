import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, formatDate, loadHome, type Category, type Workshop } from './workshops'

export function WorkshopCard({ item, actions }: { item: Workshop; actions?: React.ReactNode }) {
  return <article className="workshop-card">
    <div className="card-top"><span className="category">{item.category}</span><time dateTime={item.date}>{formatDate(item.date)}</time></div>
    <h3>{item.title}</h3><p>{item.description}</p>
    <div className="card-bottom"><span>{item.capacity} мест</span>{actions}</div>
  </article>
}

export function Home() {
  const [items, setItems] = useState<Workshop[] | null>(null)
  const [category, setCategory] = useState<Category | ''>('')
  useEffect(() => {
    let active = true
    loadHome().then(value => { if (active) setItems(value) })
    return () => { active = false }
  }, [])
  const upcoming = items?.filter(item => item.status === 'Запланировано') ?? []
  const visible = upcoming.filter(item => !category || item.category === category).slice(0, 3)
  return <>
    <h1>Календарь мастер-классов</h1>
    {items && <p className="summary">
      Всего занятий: {items.length}. Запланировано: {upcoming.length}. Мест: {upcoming.reduce((sum, item) => sum + item.capacity, 0)}.
    </p>}
    <section className="section" id="upcoming">
      <div className="section-head">
        <h2>Ближайшие занятия</h2>
        <label className="category-filter">
          Направление
          <select value={category} disabled={items === null}
            onChange={event => setCategory(event.target.value as Category | '')}>
            <option value="">Все направления</option>
            {categories.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
      </div>
      {items === null ? <p role="status" className="notice">Загрузка…</p> :
        visible.length ? <div className="card-grid">{visible.map(item => <WorkshopCard key={item.id} item={item}
          actions={<Link to={`/workshops/${item.id}`}>Карточка</Link>} />)}</div> :
          <p className="notice">По этому направлению пока нет ближайших занятий.</p>}
    </section>
  </>
}
