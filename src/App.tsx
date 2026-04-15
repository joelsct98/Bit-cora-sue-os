import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Index from '@/pages/Index'
import NewDream from '@/pages/NewDream'
import DreamDetail from '@/pages/DreamDetail'
import EditDream from '@/pages/EditDream'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/nuevo" element={<NewDream />} />
        <Route path="/sueno/:id" element={<DreamDetail />} />
        <Route path="/sueno/:id/editar" element={<EditDream />} />
      </Routes>
    </BrowserRouter>
  )
}
