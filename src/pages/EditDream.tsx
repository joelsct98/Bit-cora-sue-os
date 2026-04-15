import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { DreamForm } from '@/components/DreamForm'
import { useDreams } from '@/hooks/useDreams'
import type { DreamFormData } from '@/types'

export default function EditDream() {
  const { id } = useParams<{ id: string }>()
  const { getDream, updateDream } = useDreams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const dream = getDream(id!)

  if (!dream) {
    return (
      <Layout>
        <p className="text-muted-foreground">Sueño no encontrado.</p>
      </Layout>
    )
  }

  async function handleSubmit(data: DreamFormData) {
    setLoading(true)
    await updateDream(id!, data)
    navigate(`/sueno/${id}`)
  }

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Editar sueño</h1>
        <p className="text-muted-foreground text-sm mt-1">{dream.title}</p>
      </div>
      <DreamForm
        initial={dream}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/sueno/${id}`)}
        loading={loading}
      />
    </Layout>
  )
}
