import type { Dream } from '../types'

interface DreamDetailProps {
  dream: Dream
  onEdit: () => void
  onDelete: () => void
  onBack: () => void
}

const MOOD_EMOJI: Record<string, string> = {
  maravilloso: '✨',
  tranquilo: '😌',
  neutro: '😐',
  extraño: '🌀',
  aterrador: '😨',
}

export function DreamDetail({ dream, onEdit, onDelete, onBack }: DreamDetailProps) {
  const formattedDate = new Date(dream.date + 'T12:00:00').toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  function handleDelete() {
    if (confirm('¿Seguro que quieres eliminar este sueño?')) {
      onDelete()
    }
  }

  return (
    <div className="dream-detail">
      <button className="back-btn" onClick={onBack}>
        ← Volver
      </button>

      <div className="detail-header">
        <div className="detail-badges">
          <span className="mood-badge large">
            {MOOD_EMOJI[dream.mood]} {dream.mood}
          </span>
          {dream.lucid && <span className="lucid-badge large">Sueño lúcido</span>}
        </div>
        <time className="detail-date">{formattedDate}</time>
      </div>

      <h1 className="detail-title">{dream.title}</h1>

      <div className="detail-body">
        {dream.description.split('\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {dream.tags.length > 0 && (
        <div className="detail-tags">
          {dream.tags.map(tag => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="detail-actions">
        <button className="btn-secondary" onClick={handleDelete}>
          Eliminar
        </button>
        <button className="btn-primary" onClick={onEdit}>
          Editar
        </button>
      </div>
    </div>
  )
}
