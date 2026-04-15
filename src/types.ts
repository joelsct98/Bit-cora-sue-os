export type Mood = 'maravilloso' | 'tranquilo' | 'neutro' | 'extraño' | 'aterrador'

export interface Dream {
  id: string
  title: string
  date: string
  description: string
  tags: string[]
  mood: Mood
  lucid: boolean
  createdAt: string
}

export type DreamFormData = Omit<Dream, 'id' | 'createdAt'>
