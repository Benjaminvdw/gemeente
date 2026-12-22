export type PageId =
  | 'home'
  | 'inwoners'
  | 'paspoort'
  | 'afspraak'
  | 'melding'
  | 'ondernemers'
  | 'bestuur'
  | 'projecten'
  | 'contact'

export type InfoDialogId =
  | 'lees-voor'
  | 'english'
  | 'toegankelijkheid'
  | 'privacy'
  | 'cookies'

export type TaskTone = 'magenta' | 'blue' | 'green'

export type TaskIconName =
  | 'id-card'
  | 'calendar'
  | 'home'
  | 'alert'
  | 'trash'
  | 'building'
  | 'driver-license'
  | 'tax'

export interface TopTask {
  id: string
  title: string
  description: string
  page: PageId
  tone: TaskTone
  icon: TaskIconName
}

export interface SearchEntry {
  title: string
  category: string
  page: PageId
}

export interface NewsArticle {
  id: string
  date: string
  category: string
  title: string
  excerpt: string
  image: string
  imageAlt: string
  page: PageId
}

export interface AgendaItem {
  id: string
  day: string
  month: string
  title: string
  meta: string
}

export interface DirectoryLink {
  label: string
  page?: PageId
}

export interface DirectoryCategory {
  id: string
  title: string
  links: DirectoryLink[]
}

export type ProjectKern = 'alle' | 'centrum' | 'kudelstaart' | 'water' | 'oosteinde'

export interface ProjectItem {
  id: string
  kern: Exclude<ProjectKern, 'alle'>
  kernLabel: string
  title: string
  description: string
  status: string
  image?: string
  imageAlt?: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface InfoDialogContent {
  title: string
  kicker: string
  paragraphs: string[]
  highlight?: string
}
