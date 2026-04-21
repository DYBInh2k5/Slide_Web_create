import React from 'react'
import { motion } from 'framer-motion'
import { 
  Type, 
  Square, 
  Circle, 
  Triangle, 
  Star, 
  Heart,
  Image, 
  Video, 
  BarChart3, 
  Music, 
  Download,
  Upload,
  Palette,
  MousePointer,
  Hand,
  RotateCw,
  FlipHorizontal,
  FlipVertical,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignTop,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Link2,
  Code,
  Quote
} from 'lucide-react'
import { useDrag } from 'react-dnd'
import { useSlideStore } from '../stores/slideStore'

// Draggable Element Button
function DraggableElement({ type, icon: Icon, label }) {
  const [{ isDragging }, drag] = useDrag({
    type: 'element',
    item: { type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging()
    })
  })

  return (
    <motion.div
      ref={drag}
      className={`flex flex-col items-center gap-2 p-3 rounded-lg border border-gray-200 cursor-move transition-all ${
        isDragging ? 'opacity-50 scale-95' : 'hover:border-primary-500 hover:bg-primary-50'
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="w-8 h-8 flex items-center justify-center text-primary-600">
        <Icon size={20} />
      </div>
      <span className="text-xs text-gray-700">{label}</span>
    </motion.div>
  )
}

export function Toolbar() {
  const { 
    selectedElements,
    updateElement,
    addElement,
    clearSelection 
  } = useSlideStore()

  const hasSelection = selectedElements.length > 0

  // Text formatting actions
  const handleTextFormat = (property, value) => {
    if (!hasSelection) return
    
    selectedElements.forEach(elementId => {
      updateElement(elementId, { [property]: value })
    })
  }

  // Alignment actions
  const handleAlignment = (align) => {
    if (!hasSelection) return
    
    selectedElements.forEach(elementId => {
      updateElement(elementId, { textAlign: align })
    })
  }

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="flex items-center gap-4 px-4 py-2 overflow-x-auto">
        {/* Element Tools */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Elements</span>
          <div className="flex gap-1">
            <DraggableElement type="text" icon={Type} label="Text" />
            <DraggableElement type="shape" icon={Square} label="Shape" />
            <DraggableElement type="image" icon={Image} label="Image" />
            <DraggableElement type="video" icon={Video} label="Video" />
            <DraggableElement type="chart" icon={BarChart3} label="Chart" />
            <DraggableElement type="icon" icon={Star} label="Icon" />
          </div>
        </div>

        <div className="w-px h-6 bg-gray-300" />

        {/* Shape Tools */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Shapes</span>
          <div className="flex gap-1">
            <button
              onClick={() => addElement('shape', { shapeType: 'rectangle' })}
              className="toolbar-btn"
              title="Rectangle"
            >
              <Square size={16} />
            </button>
            <button
              onClick={() => addElement('shape', { shapeType: 'circle' })}
              className="toolbar-btn"
              title="Circle"
            >
              <Circle size={16} />
            </button>
            <button
              onClick={() => addElement('shape', { shapeType: 'triangle' })}
              className="toolbar-btn"
              title="Triangle"
            >
              <Triangle size={16} />
            </button>
            <button
              onClick={() => addElement('shape', { shapeType: 'star' })}
              className="toolbar-btn"
              title="Star"
            >
              <Star size={16} />
            </button>
            <button
              onClick={() => addElement('shape', { shapeType: 'heart' })}
              className="toolbar-btn"
              title="Heart"
            >
              <Heart size={16} />
            </button>
          </div>
        </div>

        <div className="w-px h-6 bg-gray-300" />

        {/* Text Formatting */}
        <div className={`flex items-center gap-2 ${!hasSelection ? 'opacity-50 pointer-events-none' : ''}`}>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Text</span>
          <div className="flex gap-1">
            <button
              onClick={() => handleTextFormat('fontWeight', 'bold')}
              className="toolbar-btn"
              title="Bold"
            >
              <Bold size={16} />
            </button>
            <button
              onClick={() => handleTextFormat('fontStyle', 'italic')}
              className="toolbar-btn"
              title="Italic"
            >
              <Italic size={16} />
            </button>
            <button
              onClick={() => handleTextFormat('textDecoration', 'underline')}
              className="toolbar-btn"
              title="Underline"
            >
              <Underline size={16} />
            </button>
            <button
              onClick={() => handleTextFormat('textDecoration', 'line-through')}
              className="toolbar-btn"
              title="Strikethrough"
            >
              <Strikethrough size={16} />
            </button>
          </div>

          <div className="w-px h-4 bg-gray-300" />

          <div className="flex gap-1">
            <button
              onClick={() => handleAlignment('left')}
              className="toolbar-btn"
              title="Align Left"
            >
              <AlignLeft size={16} />
            </button>
            <button
              onClick={() => handleAlignment('center')}
              className="toolbar-btn"
              title="Align Center"
            >
              <AlignCenter size={16} />
            </button>
            <button
              onClick={() => handleAlignment('right')}
              className="toolbar-btn"
              title="Align Right"
            >
              <AlignRight size={16} />
            </button>
          </div>

          <div className="w-px h-4 bg-gray-300" />

          <div className="flex gap-1">
            <button
              onClick={() => handleTextFormat('listStyleType', 'disc')}
              className="toolbar-btn"
              title="Bullet List"
            >
              <List size={16} />
            </button>
            <button
              onClick={() => handleTextFormat('listStyleType', 'decimal')}
              className="toolbar-btn"
              title="Numbered List"
            >
              <ListOrdered size={16} />
            </button>
            <button
              onClick={() => handleTextFormat('textDecoration', 'underline')}
              className="toolbar-btn"
              title="Link"
            >
              <Link2 size={16} />
            </button>
            <button
              onClick={() => handleTextFormat('fontFamily', 'monospace')}
              className="toolbar-btn"
              title="Code"
            >
              <Code size={16} />
            </button>
            <button
              onClick={() => handleTextFormat('fontStyle', 'italic')}
              className="toolbar-btn"
              title="Quote"
            >
              <Quote size={16} />
            </button>
          </div>
        </div>

        <div className="w-px h-6 bg-gray-300" />

        {/* Transform Tools */}
        <div className={`flex items-center gap-2 ${!hasSelection ? 'opacity-50 pointer-events-none' : ''}`}>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Transform</span>
          <div className="flex gap-1">
            <button
              onClick={() => {
                selectedElements.forEach(elementId => {
                  updateElement(elementId, { 
                    rotation: (updateElement.rotation || 0) + 45 
                  })
                })
              }}
              className="toolbar-btn"
              title="Rotate"
            >
              <RotateCw size={16} />
            </button>
            <button
              onClick={() => {
                selectedElements.forEach(elementId => {
                  updateElement(elementId, { 
                    scaleX: (updateElement.scaleX || 1) * -1 
                  })
                })
              }}
              className="toolbar-btn"
              title="Flip Horizontal"
            >
              <FlipHorizontal size={16} />
            </button>
            <button
              onClick={() => {
                selectedElements.forEach(elementId => {
                  updateElement(elementId, { 
                    scaleY: (updateElement.scaleY || 1) * -1 
                  })
                })
              }}
              className="toolbar-btn"
              title="Flip Vertical"
            >
              <FlipVertical size={16} />
            </button>
          </div>
        </div>

        <div className="w-px h-6 bg-gray-300" />

        {/* Color Tools */}
        <div className={`flex items-center gap-2 ${!hasSelection ? 'opacity-50 pointer-events-none' : ''}`}>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Colors</span>
          <div className="flex gap-1">
            <input
              type="color"
              className="w-8 h-8 rounded border border-gray-300 cursor-pointer"
              title="Fill Color"
              onChange={(e) => {
                selectedElements.forEach(elementId => {
                  updateElement(elementId, { fill: e.target.value })
                })
              }}
            />
            <input
              type="color"
              className="w-8 h-8 rounded border border-gray-300 cursor-pointer"
              title="Stroke Color"
              onChange={(e) => {
                selectedElements.forEach(elementId => {
                  updateElement(elementId, { stroke: e.target.value })
                })
              }}
            />
            <button
              className="toolbar-btn"
              title="Color Picker"
            >
              <Palette size={16} />
            </button>
          </div>
        </div>

        <div className="w-px h-6 bg-gray-300" />

        {/* Import/Export */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Import</span>
          <div className="flex gap-1">
            <button className="toolbar-btn" title="Upload Image">
              <Upload size={16} />
            </button>
            <button className="toolbar-btn" title="Download">
              <Download size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
