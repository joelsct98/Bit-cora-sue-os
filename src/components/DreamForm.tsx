import { useState } from 'react'
import type { Dream, Mood } from '../types'

interface DreamFormProps {
  initial?: Partial<Dream>
  onSubmit: (data: Omit<Dream, 'id' | 'createdAt'>) => void
  onCancel: () => void
}

const MOODS: { value: Mood; label: string; emoji: string }[] = [
  { value: 'maravilloso', label: 'Maravilloso', emoji: '✨' },
  { value: 'tranquilo', label: 'Tranquilo', emoji: '😌' },
  { value: 'neutro', label: 'Neutro', emoji: '😐' },
  { value: 'extraño', label: 'Extraño', emoji: '🌀' },
  { value: 'aterrador', label: 'Aterrador', emoji: '😨' },
]

export function DreamForm({ initial, onSubmit, onCancel }: DreamFormProps) {
  const today = new Date().toISOString().split('T')[0]

  const [title, setTitle] = useState(initial?.title ?? '')
  const [date, setDate] = useState(initial?.date ?? today)
  const [description, setDescription] = useState(initial?.description ?? '')
  const [mood, setMood] = useState<Mood>(initial?.mood ?? 'neutro')
  const [lucid, setLucid] = useState(initial?.lucid ?? false)
  const [tagInput, setTagInput] = useState((initial?.tags ?? []).join(', '))

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const tags = tagInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean)
    onSubmit({ title, date, description, mood, lucid, tags })
  }

  return (
    <form className="dream-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Título del sueño</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="¿Cómo llamarías este sueño?"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="date">Fecha</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Descripción</label>
        <textarea
          id="description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Describe tu sueño con todo el detalle que recuerdes..."
          rows={6}
          required
        />
      </div>

      <div className="form-group">
        <label>Estado de ánimo</label>
        <div className="mood-selector">
          {MOODS.map(m => (
            <button
              key={m.value}
              type="button"
              className={`mood-btn ${mood === m.value ? 'active' : ''}`}
              onClick={() => setMood(m.value)}
            >
              <span>{m.emoji}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="tags">Etiquetas</label>
        <input
          id="tags"
          type="text"
          value={tagInput}
          onChange={e => setTagInput(e.target.value)}
          placeholder="vuelo, agua, ciudad... (separadas por comas)"
        />
      </div>

      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            checked={lucid}
            onChange={e => setLucid(e.target.checked)}
          />
          Sueño lúcido (era consciente de que soñaba)
        </label>
      </div>

      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className="btn-primary">
          Guardar sueño
        </button>
      </div>
    </form>
  )
}
