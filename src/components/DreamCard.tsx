import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Dream } from '@/types'

const MOOD_EMOJI: Record<string, string> = {
  maravilloso: '✨',
  tranquilo: '😌',
  neutro: '😐',
  extraño: '🌀',
  aterrador: '😨',
}

interface DreamCardProps {
  dream: Dream
}

export function DreamCard({ dream }: DreamCardProps) {
  const navigate = useNavigate()

  const formattedDate = new Date(dream.date + 'T12:00:00').toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const preview =
    dream.description.length > 130 ? dream.description.slice(0, 130) + '…' : dream.description

  return (
    <Card
      className="cursor-pointer transition-all hover:border-primary/50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/5 animate-fade-in"
      onClick={() => navigate(`/sueno/${dream.id}`)}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div className="flex gap-2 flex-wrap">
            <Badge variant="default">
              {MOOD_EMOJI[dream.mood]} {dream.mood}
            </Badge>
            {dream.lucid && <Badge variant="gold">Lúcido</Badge>}
          </div>
          <time className="text-xs text-muted-foreground capitalize">{formattedDate}</time>
        </div>
        <h2 className="text-base font-semibold mt-2">{dream.title}</h2>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground leading-relaxed">{preview}</p>
        {dream.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {dream.tags.map(tag => (
              <Badge key={tag} variant="outline">
                #{tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
