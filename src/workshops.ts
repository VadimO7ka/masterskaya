export const categories = ['Керамика', 'Рисунок', 'Печать'] as const
export const statuses = ['Запланировано', 'Проведено', 'Отменено'] as const
export type Category = typeof categories[number]
export type Status = typeof statuses[number]
export interface Workshop {
  id: string
  title: string
  description: string
  category: Category
  status: Status
  capacity: number
  date: string
  featured: boolean
}

const titles = [
  'Чашка из глины', 'Городской скетч', 'Линогравюра',
  'Керамический подсвечник', 'Натюрморт углём', 'Печать открытки',
  'Рельефная плитка', 'Акварельный пейзаж', 'Монотипия',
  'Глиняная тарелка', 'Рисунок тушью', 'Тираж в два цвета',
]

const descriptions = [
  'Слепим чашку вручную, выровняем стенки и добавим ручку.',
  'Сделаем быстрый рисунок улицы и отметим свет и тени.',
  'Вырежем рисунок на линолеуме и сделаем пробный оттиск.',
  'Соберём подсвечник из пласта и нанесём узор.',
  'Разберём большие формы и сделаем рисунок углём.',
  'Соберём композицию открытки и напечатаем несколько экземпляров.',
  'Сделаем рельеф по эскизу и подготовим плитку к обжигу.',
  'Попробуем лессировки и соберём пейзаж из трёх планов.',
  'Перенесём изображение с гладкой пластины на бумагу.',
  'Сформуем тарелку и оформим край простым орнаментом.',
  'Сделаем серию зарисовок пером и кистью.',
  'Совместим две формы и напечатаем небольшой тираж.',
]

export function day(offset = 0) {
  const value = new Date()
  value.setDate(value.getDate() + offset)
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`
}

export function seedWorkshops(): Workshop[] {
  return titles.map((title, i) => ({
    id: `mk-${String(i + 1).padStart(2, '0')}`,
    title,
    description: descriptions[i],
    category: categories[i % categories.length],
    status: i < 8 ? 'Запланировано' : i < 11 ? 'Проведено' : 'Отменено',
    capacity: 6 + (i * 2) % 10,
    date: day(i < 8 ? i + 1 : 7 - i),
    featured: i === 0 || i === 2 || i === 5,
  }))
}

export function loadHome(): Promise<Workshop[]> {
  return new Promise(resolve => window.setTimeout(() => resolve(seedWorkshops()), 350))
}

const dateLabel = new Intl.DateTimeFormat('ru-RU', { month: 'long', day: 'numeric' })
export function formatDate(date: string) {
  return dateLabel.format(new Date(`${date}T12:00:00`))
}
