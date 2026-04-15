import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Dream } from '../types'
import { SEED_DREAM } from '../seedDream'

const STORAGE_KEY = 'bitacora_suenos'

export function useDreams() {
  const [dreams, setDreams] = useState<Dream[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : [SEED_DREAM]
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dreams))
  }, [dreams])

  function addDream(data: Omit<Dream, 'id' | 'createdAt'>) {
    const newDream: Dream = {
      ...data,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    }
    setDreams(prev => [newDream, ...prev])
    return newDream.id
  }

  function updateDream(id: string, data: Omit<Dream, 'id' | 'createdAt'>) {
    setDreams(prev =>
      prev.map(d => (d.id === id ? { ...d, ...data } : d))
    )
  }

  function deleteDream(id: string) {
    setDreams(prev => prev.filter(d => d.id !== id))
  }

  function getDream(id: string): Dream | undefined {
    return dreams.find(d => d.id === id)
  }

  return { dreams, addDream, updateDream, deleteDream, getDream }
}
