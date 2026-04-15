import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Layout } from '@/components/Layout'
import { DreamCard } from '@/components/DreamCard'
import { SearchBar } from '@/components/SearchBar'
import { Button } from '@/components/ui/button'
import { useDreams } from '@/hooks/useDreams'

export default function Index() {
  const { dreams } = useDreams()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filtered = dreams.filter(d => {
    const q = search.toLowerCase()
    return (
      d.title.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.tags.some(t => t.toLowerCase().includes(q))
    )
  })

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <h1 className="text-2xl font-bold">Mis sueños</h1>
        <Button onClick={() => navigate('/nuevo')}>
          <Plus className="h-4 w-4 mr-2" />
          Nuevo sueño
        </Button>
      </div>

      <div className="mb-6">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {dreams.length === 0 ? (
        <div className="text-center py-24 space-y-4">
          <p className="text-5xl">🌙</p>
          <h2 className="text-lg font-semibold">Aún no has registrado ningún sueño</h2>
          <p className="text-muted-foreground text-sm">Empieza a capturar tus aventuras nocturnas</p>
          <Button onClick={() => navigate('/nuevo')}>Registrar mi primer sueño</Button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24 space-y-3">
          <p className="text-4xl">🔍</p>
          <h2 className="text-lg font-semibold">Sin resultados para "{search}"</h2>
          <p className="text-muted-foreground text-sm">Prueba con otras palabras</p>
        </div>
      ) : (
        <>
          <p className="text-xs text-muted-foreground mb-4">
            {filtered.length} {filtered.length === 1 ? 'sueño' : 'sueños'}
            {search && ` para "${search}"`}
          </p>
          <div className="space-y-4">
            {filtered.map(dream => (
              <DreamCard key={dream.id} dream={dream} />
            ))}
          </div>
        </>
      )}
    </Layout>
  )
}
