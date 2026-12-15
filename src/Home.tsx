import { useEffect, useState } from 'react'
import { formatDate, loadHome, type Workshop } from './workshops'

export function WorkshopCard({ item, actions }: { item: Workshop; actions?: React.ReactNode }) {
  return <article className="workshop-card">
    <div className="card-top"><span className="category">{item.category}</span><time dateTime={item.date}>{formatDate(item.date)}</time></div>
    <h3>{item.title}</h3><p>{item.description}</p>
    <div className="card-bottom"><span>{item.capacity} мест</span>{actions}</div>
  </article>
}

export function Home() {
  const [items, setItems] = useState<Workshop[] | null>(null)
  useEffect(() => {
    let active = true
    loadHome().then(value => { if (active) setItems(value) })
    return () => { active = false }
  }, [])
  const upcoming = items?.filter(item => item.status === 'Запланировано') ?? []
  return <>
    <h1>Календарь мастер-классов</h1>
    {items && <p className="summary">
      Всего занятий: {items.length}. Запланировано: {upcoming.length}. Мест: {upcoming.reduce((sum, item) => sum + item.capacity, 0)}.
    </p>}
    <section className="section" id="upcoming">
      <div className="section-head"><h2>Ближайшие занятия</h2></div>
      {items === null ? <p role="status" className="notice">Загрузка…</p> :
        upcoming.length ? <div className="card-grid">{upcoming.slice(0, 3).map(item => <WorkshopCard key={item.id} item={item} />)}</div> :
          <p className="notice">В календаре пока нет ближайших занятий.</p>}
    </section>
  </>
}
