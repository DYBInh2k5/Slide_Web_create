import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Layers, 
  Palette, 
  Layout, 
  Image, 
  Type, 
  Shapes, 
  Video, 
  BarChart3, 
  Music, 
  Clock,
  Grid3x3,
  Star,
  FolderOpen,
  Search,
  ChevronDown,
  ChevronRight,
  Plus,
  Copy,
  Trash2,
  Eye,
  EyeOff,
  Lock,
  Unlock
} from 'lucide-react'
import { useSlideStore } from '../stores/slideStore'
import { ElementList } from './panels/ElementList'
import { PropertiesPanel } from './panels/PropertiesPanel'
import { TemplatesPanel } from './panels/TemplatesPanel'
import { ThemePanel } from './panels/ThemePanel'

export function Sidebar() {
  const { 
    sidebarOpen, 
    toggleSidebar,
    slides, 
    currentSlideIndex,
    setCurrentSlide,
    addSlide,
    deleteSlide,
    duplicateSlide,
    selectedElements,
    selectElements
  } = useSlideStore()

  const [expandedSections, setExpandedSections] = useState({
    slides: true,
    elements: true,
    templates: false,
    themes: false
  })

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const currentSlide = slides[currentSlideIndex]

  return (
    <>
      {/* Sidebar Toggle Button */}
      {!sidebarOpen && (
        <motion.button
          onClick={toggleSidebar}
          className="fixed left-0 top-1/2 -translate-y-1/2 z-40 bg-white border border-gray-200 rounded-r-lg p-2 shadow-lg"
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight size={16} />
        </motion.button>
      )}

      {/* Main Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            className="w-80 bg-white border-r border-gray-200 flex flex-col h-full"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Sidebar Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Workspace</h2>
                <button
                  onClick={toggleSidebar}
                  className="toolbar-btn"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Slides Section */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleSection('slides')}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Layers size={16} />
                    <span className="font-medium">Slides</span>
                    <span className="text-sm text-gray-500">({slides.length})</span>
                  </div>
                  {expandedSections.slides ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>

                <AnimatePresence>
                  {expandedSections.slides && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 space-y-2">
                        {/* Add Slide Button */}
                        <button
                          onClick={() => addSlide()}
                          className="w-full flex items-center gap-2 p-2 border border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
                        >
                          <Plus size={16} />
                          <span className="text-sm">Add Slide</span>
                        </button>

                        {/* Slide List */}
                        <div className="space-y-2">
                          {slides.map((slide, index) => (
                            <div
                              key={slide.id}
                              className={`group relative p-3 rounded-lg border cursor-pointer transition-all ${
                                index === currentSlideIndex
                                  ? 'border-primary-500 bg-primary-50'
                                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                              }`}
                              onClick={() => setCurrentSlide(index)}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-sm font-medium text-gray-900 truncate">
                                    {slide.name}
                                  </h4>
                                  <p className="text-xs text-gray-500">
                                    {slide.elements.length} elements
                                  </p>
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      duplicateSlide(slide.id)
                                    }}
                                    className="p-1 hover:bg-gray-200 rounded"
                                    title="Duplicate"
                                  >
                                    <Copy size={12} />
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      deleteSlide(slide.id)
                                    }}
                                    className="p-1 hover:bg-red-100 rounded text-red-600"
                                    title="Delete"
                                    disabled={slides.length === 1}
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Elements Section */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleSection('elements')}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Grid3x3 size={16} />
                    <span className="font-medium">Elements</span>
                    {currentSlide && (
                      <span className="text-sm text-gray-500">({currentSlide.elements.length})</span>
                    )}
                  </div>
                  {expandedSections.elements ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>

                <AnimatePresence>
                  {expandedSections.elements && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4">
                        {currentSlide && <ElementList />}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Templates Section */}
              <div className="border-b border-gray-200">
                <button
                  onClick={() => toggleSection('templates')}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Layout size={16} />
                    <span className="font-medium">Templates</span>
                  </div>
                  {expandedSections.templates ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>

                <AnimatePresence>
                  {expandedSections.templates && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4">
                        <TemplatesPanel />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Themes Section */}
              <div>
                <button
                  onClick={() => toggleSection('themes')}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Palette size={16} />
                    <span className="font-medium">Themes</span>
                  </div>
                  {expandedSections.themes ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>

                <AnimatePresence>
                  {expandedSections.themes && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4">
                        <ThemePanel />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Properties Panel */}
            <div className="border-t border-gray-200">
              <PropertiesPanel />
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
