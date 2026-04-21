import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, 
  ChevronDown, 
  ChevronRight,
  Palette,
  Move,
  Type,
  Image,
  Video,
  BarChart3,
  Zap,
  Layers
} from 'lucide-react'
import { useSlideStore } from '../../stores/slideStore'

export function PropertiesPanel() {
  const { 
    propertiesOpen,
    toggleProperties,
    slides,
    currentSlideIndex,
    selectedElements,
    updateElement,
    updateSlide
  } = useSlideStore()

  const [expandedSections, setExpandedSections] = useState({
    position: true,
    appearance: true,
    effects: false,
    animation: false
  })

  const currentSlide = slides[currentSlideIndex]
  const selectedElement = currentSlide?.elements.find(el => 
    selectedElements.includes(el.id)
  )

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  if (!propertiesOpen) {
    return (
      <button
        onClick={toggleProperties}
        className="absolute top-4 right-4 z-10 bg-white border border-gray-200 rounded-lg p-2 shadow-lg"
      >
        <Palette size={16} />
      </button>
    )
  }

  return (
    <motion.div
      className="w-80 bg-white border-l border-gray-200 flex flex-col h-full"
      initial={{ x: 320 }}
      animate={{ x: 0 }}
      exit={{ x: 320 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Panel Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Properties</h3>
        <button
          onClick={toggleProperties}
          className="toolbar-btn"
        >
          <X size={16} />
        </button>
      </div>

      {/* Panel Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {selectedElement ? (
          <ElementProperties
            element={selectedElement}
            expandedSections={expandedSections}
            toggleSection={toggleSection}
            onUpdate={(updates) => updateElement(selectedElement.id, updates)}
          />
        ) : (
          <SlideProperties
            slide={currentSlide}
            expandedSections={expandedSections}
            toggleSection={toggleSection}
            onUpdate={(updates) => updateSlide(currentSlide.id, updates)}
          />
        )}
      </div>
    </motion.div>
  )
}

function ElementProperties({ element, expandedSections, toggleSection, onUpdate }) {
  const getIcon = (type) => {
    switch (type) {
      case 'text': return <Type size={16} />
      case 'image': return <Image size={16} />
      case 'video': return <Video size={16} />
      case 'chart': return <BarChart3 size={16} />
      default: return <Layers size={16} />
    }
  }

  return (
    <div className="space-y-4">
      {/* Element Type */}
      <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
        {getIcon(element.type)}
        <span className="font-medium capitalize">{element.type}</span>
        <span className="text-sm text-gray-500">ID: {element.id.slice(0, 8)}</span>
      </div>

      {/* Position Section */}
      <PropertySection
        title="Position"
        icon={<Move size={16} />}
        expanded={expandedSections.position}
        onToggle={() => toggleSection('position')}
      >
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">X</label>
            <input
              type="number"
              value={Math.round(element.x)}
              onChange={(e) => onUpdate({ x: parseInt(e.target.value) })}
              className="input-field text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Y</label>
            <input
              type="number"
              value={Math.round(element.y)}
              onChange={(e) => onUpdate({ y: parseInt(e.target.value) })}
              className="input-field text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Width</label>
            <input
              type="number"
              value={Math.round(element.width)}
              onChange={(e) => onUpdate({ width: parseInt(e.target.value) })}
              className="input-field text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Height</label>
            <input
              type="number"
              value={Math.round(element.height)}
              onChange={(e) => onUpdate({ height: parseInt(e.target.value) })}
              className="input-field text-sm"
            />
          </div>
        </div>
        
        <div className="mt-3">
          <label className="block text-xs font-medium text-gray-700 mb-1">Rotation</label>
          <input
            type="range"
            min="0"
            max="360"
            value={element.rotation || 0}
            onChange={(e) => onUpdate({ rotation: parseInt(e.target.value) })}
            className="w-full"
          />
          <div className="text-xs text-gray-500 text-center">{Math.round(element.rotation || 0)}°</div>
        </div>
      </PropertySection>

      {/* Appearance Section */}
      <PropertySection
        title="Appearance"
        icon={<Palette size={16} />}
        expanded={expandedSections.appearance}
        onToggle={() => toggleSection('appearance')}
      >
        {element.type === 'text' && (
          <>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Font Size</label>
                <input
                  type="number"
                  value={element.fontSize || 24}
                  onChange={(e) => onUpdate({ fontSize: parseInt(e.target.value) })}
                  className="input-field text-sm"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Font Weight</label>
                <select
                  value={element.fontWeight || 'normal'}
                  onChange={(e) => onUpdate({ fontWeight: e.target.value })}
                  className="input-field text-sm"
                >
                  <option value="normal">Normal</option>
                  <option value="bold">Bold</option>
                  <option value="lighter">Light</option>
                </select>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Text Align</label>
                <select
                  value={element.textAlign || 'left'}
                  onChange={(e) => onUpdate({ textAlign: e.target.value })}
                  className="input-field text-sm"
                >
                  <option value="left">Left</option>
                  <option value="center">Center</option>
                  <option value="right">Right</option>
                </select>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Color</label>
                <input
                  type="color"
                  value={element.color || '#000000'}
                  onChange={(e) => onUpdate({ color: e.target.value })}
                  className="w-full h-8 rounded cursor-pointer"
                />
              </div>
            </div>
          </>
        )}

        {element.type === 'shape' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Fill Color</label>
              <input
                type="color"
                value={element.fill || '#3b82f6'}
                onChange={(e) => onUpdate({ fill: e.target.value })}
                className="w-full h-8 rounded cursor-pointer"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Stroke Color</label>
              <input
                type="color"
                value={element.stroke || '#1e40af'}
                onChange={(e) => onUpdate({ stroke: e.target.value })}
                className="w-full h-8 rounded cursor-pointer"
              />
            </div>
            
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Stroke Width</label>
              <input
                type="number"
                min="0"
                max="20"
                value={element.strokeWidth || 2}
                onChange={(e) => onUpdate({ strokeWidth: parseInt(e.target.value) })}
                className="input-field text-sm"
              />
            </div>
          </div>
        )}

        <div className="mt-3">
          <label className="block text-xs font-medium text-gray-700 mb-1">Opacity</label>
          <input
            type="range"
            min="0"
            max="100"
            value={(element.opacity || 1) * 100}
            onChange={(e) => onUpdate({ opacity: parseInt(e.target.value) / 100 })}
            className="w-full"
          />
          <div className="text-xs text-gray-500 text-center">{Math.round((element.opacity || 1) * 100)}%</div>
        </div>
      </PropertySection>

      {/* Effects Section */}
      <PropertySection
        title="Effects"
        icon={<Zap size={16} />}
        expanded={expandedSections.effects}
        onToggle={() => toggleSection('effects')}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-700">Shadow</label>
            <input
              type="checkbox"
              checked={element.shadow || false}
              onChange={(e) => onUpdate({ shadow: e.target.checked })}
              className="rounded"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-700">Glow</label>
            <input
              type="checkbox"
              checked={element.glow || false}
              onChange={(e) => onUpdate({ glow: e.target.checked })}
              className="rounded"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-700">Blur</label>
            <input
              type="checkbox"
              checked={element.blur || false}
              onChange={(e) => onUpdate({ blur: e.target.checked })}
              className="rounded"
            />
          </div>
        </div>
      </PropertySection>

      {/* Animation Section */}
      <PropertySection
        title="Animation"
        icon={<Zap size={16} />}
        expanded={expandedSections.animation}
        onToggle={() => toggleSection('animation')}
      >
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Entrance</label>
            <select
              value={element.animation || 'none'}
              onChange={(e) => onUpdate({ animation: e.target.value })}
              className="input-field text-sm"
            >
              <option value="none">None</option>
              <option value="fadeIn">Fade In</option>
              <option value="slideIn">Slide In</option>
              <option value="zoomIn">Zoom In</option>
              <option value="bounceIn">Bounce In</option>
            </select>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Duration (s)</label>
            <input
              type="number"
              min="0.1"
              max="5"
              step="0.1"
              value={element.animationDuration || 0.5}
              onChange={(e) => onUpdate({ animationDuration: parseFloat(e.target.value) })}
              className="input-field text-sm"
            />
          </div>
        </div>
      </PropertySection>
    </div>
  )
}

function SlideProperties({ slide, expandedSections, toggleSection, onUpdate }) {
  return (
    <div className="space-y-4">
      <PropertySection
        title="Slide Settings"
        icon={<Layers size={16} />}
        expanded={expandedSections.position}
        onToggle={() => toggleSection('position')}
      >
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Slide Name</label>
            <input
              type="text"
              value={slide.name || ''}
              onChange={(e) => onUpdate({ name: e.target.value })}
              className="input-field text-sm"
            />
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Background Color</label>
            <input
              type="color"
              value={slide.background || '#ffffff'}
              onChange={(e) => onUpdate({ background: e.target.value })}
              className="w-full h-8 rounded cursor-pointer"
            />
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Transition</label>
            <select
              value={slide.transitions?.type || 'fade'}
              onChange={(e) => onUpdate({ 
                transitions: { ...slide.transitions, type: e.target.value }
              })}
              className="input-field text-sm"
            >
              <option value="fade">Fade</option>
              <option value="slide">Slide</option>
              <option value="zoom">Zoom</option>
              <option value="flip">Flip</option>
            </select>
          </div>
        </div>
      </PropertySection>
    </div>
  )
}

function PropertySection({ title, icon, expanded, onToggle, children }) {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-medium text-sm">{title}</span>
        </div>
        {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-3 bg-white">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
