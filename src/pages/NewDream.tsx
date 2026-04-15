import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { DreamForm } from '@/components/DreamForm'
import { useDreams } from '@/hooks/useDreams'
import type { DreamFormData } from '@/types'

export default function NewDream() {
  const { addDream } = useDreams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(data: DreamFormData) {
    setLoading(true)
    const dream = await addDream(data)
    navigate(`/sueno/${dream.id}`)
  }

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Nuevo sueño</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Captura los detalles antes de que se desvanezcan
        </p>
      </div>
      <DreamForm
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
        loading={loading}
      />
    </Layout>
  )
}
