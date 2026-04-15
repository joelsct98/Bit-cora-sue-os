import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import type { Dream, DreamFormData, Mood } from '@/types'

const MOODS: { value: Mood; label: string; emoji: string }[] = [
  { value: 'maravilloso', label: 'Maravilloso', emoji: '✨' },
  { value: 'tranquilo', label: 'Tranquilo', emoji: '😌' },
  { value: 'neutro', label: 'Neutro', emoji: '😐' },
  { value: 'extraño', label: 'Extraño', emoji: '🌀' },
  { value: 'aterrador', label: 'Aterrador', emoji: '😨' },
]

interface DreamFormProps {
  initial?: Partial<Dream>
  onSubmit: (data: DreamFormData) => void
  onCancel: () => void
  loading?: boolean
}

export function DreamForm({ initial, onSubmit, onCancel, loading }: DreamFormProps) {
  const today = new Date().toISOString().split('T')[0]

  const [title, setTitle] = useState(initial?.title ?? '')
  const [date, setDate] = useState(initial?.date ?? today)
  const [description, setDescription] = useState(initial?.description ?? '')
  const [mood, setMood] = useState<Mood>(initial?.mood ?? 'neutro')
  const [lucid, setLucid] = useState(initial?.lucid ?? false)
  const [tagInput, setTagInput] = useState((initial?.tags ?? []).join(', '))

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const tags = tagInput.split(',').map(t => t.trim()).filter(Boolean)
    onSubmit({ title, date, description, mood, lucid, tags })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Título del sueño</Label>
        <Input
          id="title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="¿Cómo llamarías este sueño?"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="date">Fecha</Label>
        <Input
          id="date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descripción</Label>
        <Textarea
          id="description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Describe tu sueño con todo el detalle que recuerdes..."
          rows={7}
          required
        />
      </div>

      <div className="space-y-2">
        <Label>Estado de ánimo</Label>
        <div className="flex flex-wrap gap-2">
          {MOODS.map(m => (
            <button
              key={m.value}
              type="button"
              onClick={() => setMood(m.value)}
              className={cn(
                'flex flex-col items-center gap-1 rounded-lg border px-3 py-2 text-xs transition-colors min-w-[68px]',
                mood === m.value
                  ? 'border-primary bg-primary/10 text-foreground'
                  : 'border-border bg-input text-muted-foreground hover:border-primary/50'
              )}
            >
              <span className="text-xl">{m.emoji}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tags">Etiquetas</Label>
        <Input
          id="tags"
          value={tagInput}
          onChange={e => setTagInput(e.target.value)}
          placeholder="vuelo, agua, ciudad... (separadas por comas)"
        />
      </div>

      <div className="flex items-center gap-3">
        <Checkbox
          id="lucid"
          checked={lucid}
          onCheckedChange={val => setLucid(val === true)}
        />
        <label
          htmlFor="lucid"
          className="text-sm cursor-pointer select-none"
        >
          Sueño lúcido — era consciente de que soñaba
        </label>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Guardando…' : 'Guardar sueño'}
        </Button>
      </div>
    </form>
  )
}
