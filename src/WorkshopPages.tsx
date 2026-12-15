import { Link, useParams } from 'react-router-dom'
import { WorkshopCard } from './Home'
import { PageHeader } from './Layout'
import { formatDate, seedWorkshops } from './workshops'

export function Catalog() {
  return <section className="page"><PageHeader title="Занятия"><Link to="/workshops/new">Добавить занятие</Link></PageHeader>
    <div className="card-grid">{seedWorkshops().map(item => <WorkshopCard key={item.id} item={item}
      actions={<Link to={`/workshops/${item.id}`}>Карточка</Link>} />)}</div>
  </section>
}

export function WorkshopDetail() {
  const { id } = useParams()
  const item = seedWorkshops().find(workshop => workshop.id === id)
  return <section className="page">
    <Link to="/workshops">Назад к занятиям</Link>
    {item ? <article className="workshop-detail">
      <h1>{item.title}</h1>
      <span className="category">{item.category}</span>
      <p className="description">{item.description}</p>
      <p className="summary"><time dateTime={item.date}>{formatDate(item.date)}</time> · {item.capacity} мест</p>
      <Link to={`/workshops/${item.id}/edit`}>Редактировать занятие</Link>
    </article> : <PageHeader title="Занятие не найдено" />}
  </section>
}

export function WorkshopForm() {
  const { id } = useParams()
  return <section className="page"><PageHeader title={id ? 'Редактирование занятия' : 'Новое занятие'} />
    <p className="lead">Здесь администратор указывает название, дату, вместимость и описание.</p>
    <Link to="/workshops">К списку занятий</Link>
  </section>
}

export function Statistics() {
  return <section className="page"><PageHeader title="Статистика" />
    <p className="lead">Сводка по категориям и статусам занятий.</p>
  </section>
}

export function ImportWorkshops() {
  return <section className="page"><PageHeader title="Импорт JSON" />
    <p className="lead">Добавление в календарь нескольких занятий из файла.</p>
  </section>
}
