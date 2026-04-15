import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react'
import { Layout } from '@/components/Layout'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useDreams } from '@/hooks/useDreams'

const MOOD_EMOJI: Record<string, string> = {
  maravilloso: '✨',
  tranquilo: '😌',
  neutro: '😐',
  extraño: '🌀',
  aterrador: '😨',
}

export default function DreamDetail() {
  const { id } = useParams<{ id: string }>()
  const { getDream, deleteDream } = useDreams()
  const navigate = useNavigate()

  const dream = getDream(id!)

  if (!dream) {
    return (
      <Layout>
        <p className="text-muted-foreground">Sueño no encontrado.</p>
        <Button variant="ghost" className="mt-4" onClick={() => navigate('/')}>
          ← Volver
        </Button>
      </Layout>
    )
  }

  const formattedDate = new Date(dream.date + 'T12:00:00').toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  async function handleDelete() {
    if (!confirm('¿Seguro que quieres eliminar este sueño?')) return
    await deleteDream(dream.id)
    navigate('/')
  }

  return (
    <Layout>
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-1.5 text-sm text-primary hover:underline mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver
      </button>

      <div className="space-y-6 animate-fade-in">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex gap-2 flex-wrap">
            <Badge>{MOOD_EMOJI[dream.mood]} {dream.mood}</Badge>
            {dream.lucid && <Badge variant="gold">Sueño lúcido</Badge>}
          </div>
          <time className="text-sm text-muted-foreground capitalize">{formattedDate}</time>
        </div>

        <h1 className="text-2xl font-bold leading-snug">{dream.title}</h1>

        <div className="text-sm leading-relaxed space-y-3 text-foreground/90">
          {dream.description.split('\n').map((para, i) =>
            para.trim() ? <p key={i}>{para}</p> : <br key={i} />
          )}
        </div>

        {dream.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {dream.tags.map(tag => (
              <Badge key={tag} variant="outline">#{tag}</Badge>
            ))}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <Button variant="outline" size="sm" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-2" />
            Eliminar
          </Button>
          <Button size="sm" onClick={() => navigate(`/sueno/${dream.id}/editar`)}>
            <Pencil className="h-4 w-4 mr-2" />
            Editar
          </Button>
        </div>
      </div>
    </Layout>
  )
}
