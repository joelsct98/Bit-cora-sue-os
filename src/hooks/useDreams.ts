import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { v4 as uuidv4 } from 'uuid'
import type { Dream, DreamFormData } from '@/types'
import { SEED_DREAM } from '@/seedDream'

const STORAGE_KEY = 'bitacora_suenos'

// "Storage client" — fácil de reemplazar por llamadas a Supabase
const dreamStorage = {
  getAll(): Dream[] {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : [SEED_DREAM]
  },
  save(dreams: Dream[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dreams))
  },
}

export function useDreams() {
  const queryClient = useQueryClient()

  const { data: dreams = [] } = useQuery({
    queryKey: ['dreams'],
    queryFn: dreamStorage.getAll,
    staleTime: Infinity,
  })

  const addMutation = useMutation({
    mutationFn: async (data: DreamFormData): Promise<Dream> => {
      const newDream: Dream = { ...data, id: uuidv4(), createdAt: new Date().toISOString() }
      dreamStorage.save([newDream, ...dreams])
      return newDream
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['dreams'] }),
  })

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: DreamFormData }) => {
      dreamStorage.save(dreams.map(d => (d.id === id ? { ...d, ...data } : d)))
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['dreams'] }),
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      dreamStorage.save(dreams.filter(d => d.id !== id))
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['dreams'] }),
  })

  return {
    dreams,
    getDream: (id: string) => dreams.find(d => d.id === id),
    addDream: addMutation.mutateAsync,
    updateDream: (id: string, data: DreamFormData) => updateMutation.mutateAsync({ id, data }),
    deleteDream: deleteMutation.mutateAsync,
  }
}
