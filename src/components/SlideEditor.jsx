import React, { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Stage, Layer } from 'react-konva'
import { useDrop } from 'react-dnd'
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Grid3x3, 
  Move, 
  Square,
  Circle,
  Triangle,
  Star,
  Heart
} from 'lucide-react'
import { useSlideStore } from '../stores/slideStore'
import { Toolbar } from './Toolbar'
import { ElementRenderer } from './ElementRenderer'
import { SelectionBox } from './SelectionBox'
import { ContextMenu } from './ContextMenu'

export function SlideEditor() {
  const {
    slides,
    currentSlideIndex,
    canvas,
    selectedElements,
    updateCanvas,
    selectElements,
    clearSelection,
    addElement,
    updateElement
  } = useSlideStore()

  const stageRef = useRef(null)
  const [contextMenu, setContextMenu] = useState(null)
  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  
  const currentSlide = slides[currentSlideIndex]

  // Drop zone for new elements
  const [{ isOver }, drop] = useDrop({
    accept: ['text', 'shape', 'image', 'video', 'chart', 'icon'],
    drop: (item, monitor) => {
      const offset = monitor.getClientOffset()
      const stage = stageRef.current
      if (!stage || !offset) return

      const point = stage.getPointerPosition()
      if (!point) return

      const elementType = item.type
      addElement(elementType, {
        x: point.x,
        y: point.y
      })
    },
    collect: (monitor) => ({
      isOver: monitor.isOver()
    })
  })

  // Handle canvas zoom
  const handleZoom = (delta) => {
    const newZoom = Math.max(0.1, Math.min(3, canvas.zoom + delta))
    updateCanvas({ zoom: newZoom })
  }

  // Handle canvas pan
  const handleMouseDown = (e) => {
    if (e.evt.button === 1 || (e.evt.button === 0 && e.evt.shiftKey)) {
      setIsPanning(true)
      setPanStart({ x: e.evt.clientX, y: e.evt.clientY })
      e.evt.preventDefault()
    }
  }

  const handleMouseMove = (e) => {
    if (isPanning) {
      const dx = e.evt.clientX - panStart.x
      const dy = e.evt.clientY - panStart.y
      
      updateCanvas({
        panX: canvas.panX + dx,
        panY: canvas.panY + dy
      })
      
      setPanStart({ x: e.evt.clientX, y: e.evt.clientY })
    }
  }

  const handleMouseUp = () => {
    setIsPanning(false)
  }

  // Handle stage click
  const handleStageClick = (e) => {
    if (e.target === e.target.getStage()) {
      clearSelection()
    }
  }

  // Handle context menu
  const handleContextMenu = (e) => {
    e.evt.preventDefault()
    const stage = stageRef.current
    if (!stage) return

    const point = stage.getPointerPosition()
    if (!point) return

    setContextMenu({
      x: point.x,
      y: point.y
    })
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case '=':
          case '+':
            handleZoom(0.1)
            break
          case '-':
            handleZoom(-0.1)
            break
          case '0':
            updateCanvas({ zoom: 1, panX: 0, panY: 0 })
            break
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [canvas.zoom])

  if (!currentSlide) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">No slides found</h2>
          <p className="text-gray-600">Create your first slide to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Toolbar */}
      <Toolbar />

      {/* Canvas Controls */}
      <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-gray-200">
        <div className="flex items-center gap-2">
          {/* Zoom Controls */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => handleZoom(-0.1)}
              className="toolbar-btn"
              title="Zoom Out"
            >
              <ZoomOut size={16} />
            </button>
            <span className="text-sm font-medium px-2 min-w-[60px] text-center">
              {Math.round(canvas.zoom * 100)}%
            </span>
            <button
              onClick={() => handleZoom(0.1)}
              className="toolbar-btn"
              title="Zoom In"
            >
              <ZoomIn size={16} />
            </button>
            <button
              onClick={() => updateCanvas({ zoom: 1, panX: 0, panY: 0 })}
              className="toolbar-btn"
              title="Fit to Screen"
            >
              <Maximize2 size={16} />
            </button>
          </div>

          {/* View Options */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => updateCanvas({ showGrid: !canvas.showGrid })}
              className={`toolbar-btn ${canvas.showGrid ? 'active' : ''}`}
              title="Toggle Grid"
            >
              <Grid3x3 size={16} />
            </button>
            <button
              onClick={() => updateCanvas({ snapToGrid: !canvas.snapToGrid })}
              className={`toolbar-btn ${canvas.snapToGrid ? 'active' : ''}`}
              title="Snap to Grid"
            >
              <Move size={16} />
            </button>
          </div>
        </div>

        {/* Canvas Info */}
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>Canvas: {canvas.width} × {canvas.height}</span>
          <span>Elements: {currentSlide.elements.length}</span>
          <span>Selected: {selectedElements.length}</span>
        </div>
      </div>

      {/* Canvas Area */}
      <div 
        ref={drop}
        className={`flex-1 overflow-hidden relative ${isOver ? 'bg-primary-50' : ''}`}
        style={{ cursor: isPanning ? 'grabbing' : 'default' }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="relative"
            style={{
              transform: `scale(${canvas.zoom}) translate(${canvas.panX}px, ${canvas.panY}px)`,
              transformOrigin: 'center'
            }}
            transition={{ type: 'tween', duration: 0.2 }}
          >
            {/* Canvas */}
            <Stage
              ref={stageRef}
              width={canvas.width}
              height={canvas.height}
              className="slide-canvas"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onClick={handleStageClick}
              onContextMenu={handleContextMenu}
            >
              <Layer>
                {/* Grid Background */}
                {canvas.showGrid && (
                  <GridBackground 
                    width={canvas.width} 
                    height={canvas.height} 
                    size={canvas.gridSize} 
                  />
                )}

                {/* Render Elements */}
                {currentSlide.elements.map((element) => (
                  <ElementRenderer
                    key={element.id}
                    element={element}
                    isSelected={selectedElements.includes(element.id)}
                    onSelect={() => selectElements([element.id])}
                  />
                ))}

                {/* Selection Box */}
                {selectedElements.length > 0 && (
                  <SelectionBox
                    selectedElements={selectedElements}
                    elements={currentSlide.elements}
                  />
                )}
              </Layer>
            </Stage>
          </motion.div>
        </div>

        {/* Drop Zone Indicator */}
        {isOver && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="w-full h-full border-4 border-dashed border-primary-500 rounded-2xl bg-primary-100/20" />
          </div>
        )}
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onClose={() => setContextMenu(null)}
        />
      )}
    </div>
  )
}

// Grid Background Component
function GridBackground({ width, height, size }) {
  const lines = []
  
  // Vertical lines
  for (let x = 0; x <= width; x += size) {
    lines.push(
      <line
        key={`v-${x}`}
        x1={x}
        y1={0}
        x2={x}
        y2={height}
        stroke="#e5e7eb"
        strokeWidth={1}
      />
    )
  }
  
  // Horizontal lines
  for (let y = 0; y <= height; y += size) {
    lines.push(
      <line
        key={`h-${y}`}
        x1={0}
        y1={y}
        x2={width}
        y2={y}
        stroke="#e5e7eb"
        strokeWidth={1}
      />
    )
  }
  
  return <>{lines}</>
}
