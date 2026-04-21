import React from 'react'
import { motion } from 'framer-motion'
import { 
  Type, 
  Square, 
  Circle, 
  Image, 
  Video, 
  BarChart3, 
  Star,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  MoreVertical,
  Trash2
} from 'lucide-react'
import { useSlideStore } from '../../stores/slideStore'

export function ElementList() {
  const {
    currentSlideIndex,
    slides,
    selectedElements,
    selectElements,
    updateElement,
    deleteElement
  } = useSlideStore()

  const currentSlide = slides[currentSlideIndex]
  const elements = currentSlide?.elements || []

  const getElementIcon = (type) => {
    switch (type) {
      case 'text': return <Type size={14} />
      case 'shape': return <Square size={14} />
      case 'image': return <Image size={14} />
      case 'video': return <Video size={14} />
      case 'chart': return <BarChart3 size={14} />
      case 'icon': return <Star size={14} />
      default: return <Square size={14} />
    }
  }

  const getElementName = (element) => {
    switch (element.type) {
      case 'text':
        return element.content?.substring(0, 20) || 'Text'
      case 'shape':
        return `${element.shapeType || 'Shape'}`
      case 'image':
        return 'Image'
      case 'video':
        return 'Video'
      case 'chart':
        return `${element.chartType || 'Chart'}`
      case 'icon':
        return `${element.iconName || 'Icon'}`
      default:
        return 'Element'
    }
  }

  const toggleVisibility = (elementId) => {
    const element = elements.find(el => el.id === elementId)
    if (element) {
      updateElement(elementId, { visible: !element.visible })
    }
  }

  const toggleLock = (elementId) => {
    const element = elements.find(el => el.id === elementId)
    if (element) {
      updateElement(elementId, { locked: !element.locked })
    }
  }

  const handleDelete = (elementId) => {
    if (confirm('Are you sure you want to delete this element?')) {
      deleteElement(elementId)
    }
  }

  return (
    <div className="space-y-2">
      {elements.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <div className="w-12 h-12 bg-gray-100 rounded-lg mx-auto mb-3 flex items-center justify-center">
            <Square size={20} />
          </div>
          <p className="text-sm">No elements yet</p>
          <p className="text-xs">Drag elements from the toolbar</p>
        </div>
      ) : (
        <div className="space-y-1">
          {elements.map((element, index) => (
            <motion.div
              key={element.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`group flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all ${
                selectedElements.includes(element.id)
                  ? 'bg-primary-50 border border-primary-200'
                  : 'hover:bg-gray-50 border border-transparent'
              }`}
              onClick={() => selectElements([element.id])}
            >
              {/* Drag Handle */}
              <div className="w-4 h-4 flex items-center justify-center text-gray-400">
                <MoreVertical size={12} />
              </div>

              {/* Element Icon */}
              <div className="w-6 h-6 flex items-center justify-center text-gray-600">
                {getElementIcon(element.type)}
              </div>

              {/* Element Name */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {getElementName(element)}
                </p>
                <p className="text-xs text-gray-500">
                  {element.width}×{element.height}
                </p>
              </div>

              {/* Element Actions */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {/* Visibility Toggle */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleVisibility(element.id)
                  }}
                  className="p-1 hover:bg-gray-200 rounded"
                  title={element.visible !== false ? 'Hide' : 'Show'}
                >
                  {element.visible !== false ? <Eye size={12} /> : <EyeOff size={12} />}
                </button>

                {/* Lock Toggle */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleLock(element.id)
                  }}
                  className="p-1 hover:bg-gray-200 rounded"
                  title={element.locked ? 'Unlock' : 'Lock'}
                >
                  {element.locked ? <Lock size={12} /> : <Unlock size={12} />}
                </button>

                {/* Delete */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDelete(element.id)
                  }}
                  className="p-1 hover:bg-red-100 rounded text-red-600"
                  title="Delete"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
