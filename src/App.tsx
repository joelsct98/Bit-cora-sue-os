import { useState } from 'react'
import { useDreams } from './hooks/useDreams'
import { DreamCard } from './components/DreamCard'
import { DreamForm } from './components/DreamForm'
import { DreamDetail } from './components/DreamDetail'
import { SearchBar } from './components/SearchBar'
import type { Dream } from './types'

type View =
  | { name: 'list' }
  | { name: 'new' }
  | { name: 'detail'; id: string }
  | { name: 'edit'; id: string }

export function App() {
  const { dreams, addDream, updateDream, deleteDream, getDream } = useDreams()
  const [view, setView] = useState<View>({ name: 'list' })
  const [search, setSearch] = useState('')

  const filtered = dreams.filter(d => {
    const q = search.toLowerCase()
    return (
      d.title.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.tags.some(t => t.toLowerCase().includes(q))
    )
  })

  function handleAdd(data: Omit<Dream, 'id' | 'createdAt'>) {
    const id = addDream(data)
    setView({ name: 'detail', id })
  }

  function handleUpdate(id: string, data: Omit<Dream, 'id' | 'createdAt'>) {
    updateDream(id, data)
    setView({ name: 'detail', id })
  }

  function handleDelete(id: string) {
    deleteDream(id)
    setView({ name: 'list' })
  }

  if (view.name === 'new') {
    return (
      <div className="app">
        <header className="app-header">
          <h1>Nuevo Sueño</h1>
        </header>
        <main className="app-main">
          <DreamForm
            onSubmit={handleAdd}
            onCancel={() => setView({ name: 'list' })}
          />
        </main>
      </div>
    )
  }

  if (view.name === 'detail') {
    const dream = getDream(view.id)
    if (!dream) {
      setView({ name: 'list' })
      return null
    }
    return (
      <div className="app">
        <header className="app-header">
          <h1>Bitácora de Sueños</h1>
        </header>
        <main className="app-main">
          <DreamDetail
            dream={dream}
            onBack={() => setView({ name: 'list' })}
            onEdit={() => setView({ name: 'edit', id: view.id })}
            onDelete={() => handleDelete(view.id)}
          />
        </main>
      </div>
    )
  }

  if (view.name === 'edit') {
    const dream = getDream(view.id)
    if (!dream) {
      setView({ name: 'list' })
      return null
    }
    return (
      <div className="app">
        <header className="app-header">
          <h1>Editar Sueño</h1>
        </header>
        <main className="app-main">
          <DreamForm
            initial={dream}
            onSubmit={data => handleUpdate(view.id, data)}
            onCancel={() => setView({ name: 'detail', id: view.id })}
          />
        </main>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-top">
          <div className="header-title">
            <span className="header-moon">🌙</span>
            <h1>Bitácora de Sueños</h1>
          </div>
          <button className="btn-primary new-btn" onClick={() => setView({ name: 'new' })}>
            + Nuevo sueño
          </button>
        </div>
        <SearchBar value={search} onChange={setSearch} />
      </header>

      <main className="app-main">
        {dreams.length === 0 ? (
          <div className="empty-state">
            <p className="empty-icon">🌙</p>
            <h2>Aún no has registrado ningún sueño</h2>
            <p>Empieza a capturar tus aventuras nocturnas</p>
            <button className="btn-primary" onClick={() => setView({ name: 'new' })}>
              Registrar mi primer sueño
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <p className="empty-icon">🔍</p>
            <h2>Sin resultados para "{search}"</h2>
            <p>Prueba con otras palabras</p>
          </div>
        ) : (
          <>
            <p className="dream-count">
              {filtered.length} {filtered.length === 1 ? 'sueño' : 'sueños'}
              {search && ` para "${search}"`}
            </p>
            <div className="dream-list">
              {filtered.map(dream => (
                <DreamCard
                  key={dream.id}
                  dream={dream}
                  onClick={() => setView({ name: 'detail', id: dream.id })}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
