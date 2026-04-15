import type { Dream } from '../types'

interface DreamCardProps {
  dream: Dream
  onClick: () => void
}

const MOOD_EMOJI: Record<string, string> = {
  maravilloso: '✨',
  tranquilo: '😌',
  neutro: '😐',
  extraño: '🌀',
  aterrador: '😨',
}

export function DreamCard({ dream, onClick }: DreamCardProps) {
  const formattedDate = new Date(dream.date + 'T12:00:00').toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const preview =
    dream.description.length > 120
      ? dream.description.slice(0, 120) + '...'
      : dream.description

  return (
    <article className="dream-card" onClick={onClick}>
      <div className="card-header">
        <div className="card-meta">
          <span className="mood-badge">
            {MOOD_EMOJI[dream.mood]} {dream.mood}
          </span>
          {dream.lucid && <span className="lucid-badge">Lúcido</span>}
        </div>
        <time className="card-date">{formattedDate}</time>
      </div>
      <h2 className="card-title">{dream.title}</h2>
      <p className="card-preview">{preview}</p>
      {dream.tags.length > 0 && (
        <div className="card-tags">
          {dream.tags.map(tag => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}
