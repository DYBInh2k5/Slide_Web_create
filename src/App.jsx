import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
import { SlideEditor } from './components/SlideEditor'
import { PresentationView } from './components/PresentationView'
import { TemplateGallery } from './components/TemplateGallery'
import { CollaborationRoom } from './components/CollaborationRoom'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { useSlideStore } from './stores/slideStore'

function App() {
  const { mode } = useSlideStore()

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="h-screen flex flex-col bg-gray-50">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          {mode === 'edit' && <Sidebar />}
          <main className="flex-1 overflow-hidden">
            <Routes>
              <Route path="/" element={<SlideEditor />} />
              <Route path="/presentation" element={<PresentationView />} />
              <Route path="/templates" element={<TemplateGallery />} />
              <Route path="/collaborate/:roomId" element={<CollaborationRoom />} />
            </Routes>
          </main>
        </div>
      </div>
    </DndProvider>
  )
}

export default App
